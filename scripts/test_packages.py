"""Build and check the local and hosted release archives without calling the service."""
import json
import os
from pathlib import Path
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
PUBLIC = "https://licensing.loadstrike.com/mcp"
LOCAL_VERSION = json.loads((ROOT / "plugins/loadstrike/plugin.json").read_bytes())["version"]
HOSTED_VERSION = json.loads((ROOT / "openai-hosted/.codex-plugin/plugin.json").read_bytes())["version"]
LOCAL = DIST / f"loadstrike-openai-{LOCAL_VERSION}.zip"
HOSTED = DIST / f"loadstrike-openai-hosted-{HOSTED_VERSION}.zip"


class PackageTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        subprocess.run([sys.executable, ROOT / "scripts/build-plugin.py"], check=True)

    def test_local_packages(self):
        for label in ("marketplace", "openai", "claude"):
            with self.subTest(label=label), ZipFile(DIST / f"loadstrike-{label}-{LOCAL_VERSION}.zip") as bundle:
                self.assertIsNone(bundle.testzip())
                self.assertFalse(any(p.endswith("mcp.json") or "/plan/" in p for p in bundle.namelist()))
                self.assertEqual(sum(p.endswith("/SKILL.md") for p in bundle.namelist()), 4)
        connector = ROOT / "portal-mcp"
        version = json.loads((connector / "package.json").read_bytes())["version"]
        with ZipFile(DIST / f"loadstrike-portal-mcp-{version}.zip") as bundle:
            self.assertIn("server.mjs", bundle.namelist())
            for path in bundle.namelist():
                self.assertEqual(bundle.read(path), (connector / path).read_bytes())

    def test_hosted_contents(self):
        with ZipFile(HOSTED) as hosted, ZipFile(LOCAL) as local:
            shared = set(local.namelist()) - {"plugin.json", "README.md"}
            expected = shared | {".codex-plugin/plugin.json", ".mcp.json", "README.md", "skills/plan/SKILL.md"}
            self.assertCountEqual(hosted.namelist(), expected)
            for path in shared:
                self.assertEqual(hosted.read(path), local.read(path))
            for path in hosted.namelist():
                self.assertNotIn(b"/mcp/reports", hosted.read(path))
            self.assertEqual(json.loads(hosted.read(".mcp.json")), {
                "mcpServers": {"loadstrike": {
                    "url": PUBLIC, "extensions": {"com.openai": {"auth": {"type": "none"}}}
                }}
            })

    def test_hosted_listing_and_review(self):
        with ZipFile(HOSTED) as hosted:
            manifest = json.loads(hosted.read(".codex-plugin/plugin.json"))
            self.assertEqual(manifest["mcpServers"], "./.mcp.json")
            self.assertEqual(manifest["skills"], "./skills/")
            listing = manifest["interface"]
            for key, limit in (("displayName", 30), ("shortDescription", 30), ("longDescription", 4000),
                               ("developerName", 80)):
                self.assertTrue(0 < len(listing[key]) <= limit)
            for key in ("websiteURL", "supportURL", "termsOfServiceURL", "privacyPolicyURL"):
                self.assertTrue(listing[key].startswith("https://loadstrike.com/"))
            prompts = listing["defaultPrompt"]
            self.assertEqual(len(set(prompts)), len(prompts))
            self.assertTrue(len(prompts) <= 3 and all(0 < len(p) <= 128 for p in prompts))
            for key in ("logo", "composerIcon"):
                self.assertEqual(listing[key], "./assets/icon.png")
            logo = hosted.read("assets/icon.png")
            width, height = struct.unpack(">II", logo[16:24])
            self.assertTrue(48 <= width == height <= 4096 and len(logo) <= 5 * 1024**2)
            review = manifest["extensions"]["com.openai"]["review"]
            self.assertTrue(review["demo_recording_url"].startswith("https://"))
            cases = review["test_cases"]
            self.assertEqual(len(cases["positive"]), 5)
            self.assertEqual(len(cases["negative"]), 3)
            for case in cases["positive"] + cases["negative"]:
                self.assertTrue(case["prompt"] and case["description"])
            for case in cases["positive"]:
                self.assertIn(case["tools_triggered"], {"loadstrike_get_guide", "loadstrike_plan_http_test"})
                self.assertTrue(case["expected_behavior"])

    @unittest.skipUnless(shutil.which("codex"), "Codex CLI unavailable")
    def test_isolated_codex_installs(self):
        for package, version in ((LOCAL, LOCAL_VERSION), (HOSTED, HOSTED_VERSION)):
            with self.subTest(package=package.name), tempfile.TemporaryDirectory(dir=DIST) as folder:
                home = Path(folder) / "home"
                home.mkdir()
                market = Path(folder) / "market"
                with ZipFile(DIST / f"loadstrike-marketplace-{LOCAL_VERSION}.zip") as bundle:
                    bundle.extract(".agents/plugins/marketplace.json", market)
                with ZipFile(package) as bundle:
                    bundle.extractall(market / "plugins/loadstrike")

                def codex(*args):
                    return subprocess.check_output(
                        ["codex", *args], cwd=folder, env=dict(os.environ, CODEX_HOME=str(home)), timeout=30)

                codex("plugin", "marketplace", "add", str(market))
                codex("plugin", "add", "loadstrike@loadstrike-tools")
                listing = json.loads(codex("plugin", "list", "--marketplace", "loadstrike-tools", "--json"))
                self.assertEqual(listing["installed"][0]["version"], version)
                servers = json.loads(codex("mcp", "list", "--json"))
                self.assertEqual([s["transport"]["url"] for s in servers], [PUBLIC] if package == HOSTED else [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
