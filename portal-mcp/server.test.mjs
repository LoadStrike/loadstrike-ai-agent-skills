import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { createServer } from './tools.mjs';

const identity = { name: 'local-check', version: '1' };
const list = 'loadstrike_list_runs';
const compare = 'loadstrike_compare_runs';
const args = { runId: 'new', baselineRunId: 'old', scenario: 'cart & checkout' };
const licenseId = 'lic_enterprise_1001';
const reportToken = 'lsrt_test.only.example';

async function connect(t, handler) {
  const client = new Client(identity);
  t.after(() => client.close());
  if (handler) {
    t.mock.method(globalThis, 'fetch', handler);
    const [local, remote] = InMemoryTransport.createLinkedPair();
    const server = createServer({ LOADSTRIKE_PORTAL_LICENSE_ID: licenseId, LOADSTRIKE_PORTAL_REPORT_TOKEN: reportToken });
    await server.connect(remote);
    await client.connect(local);
  } else {
    await client.connect(new StdioClientTransport({
      command: process.execPath,
      args: [fileURLToPath(new URL('./server.mjs', import.meta.url))],
      env: { LOADSTRIKE_PORTAL_LICENSE_ID: licenseId, LOADSTRIKE_PORTAL_REPORT_TOKEN: 'wrong-token-kind' }
    }));
  }
  return client;
}

test('stdio advertises only read tools and rejects non-report credentials', async t => {
  const client = await connect(t);
  const { tools } = await client.listTools();
  const logo = readFileSync(new URL('./icon.png', import.meta.url)).toString('base64');
  const server = client.getServerVersion();
  assert.equal(server.icons[0].src, 'data:image/png;base64,' + logo);
  assert.deepEqual(server.icons[0].sizes, ['192x192']);
  for (const tool of tools) assert.deepEqual(tool.icons, server.icons);
  assert.deepEqual(tools.map(tool => tool.name).sort(), [compare, list]);
  assert.ok(tools.every(tool => tool.annotations.readOnlyHint));
  const result = await client.callTool({ name: list, arguments: {} });
  assert.ok(result.isError);
  assert.match(result.content[0].text, /report token/i);
  assert.doesNotMatch(JSON.stringify(result), /wrong-token-kind/);
});

test('list limits and scopes the GET, excludes unknown fields and rejects license changes', async t => {
  const client = await connect(t, () => Response.json({ runs: [{
    licenseId, runId: 'run', status: 'completed', startedUtc: '2026-02-02T12:00:00Z',
    scenarioNames: ['cart'], scenarioCount: 3, allRequestCount: 10, allFailCount: 2, internal: 'private data'
  }] }));
  for (const invalid of [{ limit: 10000 }, { licenseId: 'other' }, { url: 'https://example.invalid' }]) {
    assert.ok((await client.callTool({ name: list, arguments: invalid })).isError);
  }
  assert.equal(fetch.mock.callCount(), 0);
  const result = await client.callTool({ name: list, arguments: { limit: 2, scenario: 'cart' } });
  assert.equal(result.structuredContent.runs[0].allFailCount, 2);
  assert.equal(result.structuredContent.runs[0].scenarioCount, 3);
  assert.doesNotMatch(JSON.stringify(result), /private data|lsrt_|lic_enterprise/);
  const [url, init] = fetch.mock.calls[0].arguments;
  assert.equal(url.origin + url.pathname, 'https://licensing.loadstrike.com/api/v1/portal/reports/runs');
  assert.deepEqual(Object.fromEntries(url.searchParams), { licenseId, scenarioName: 'cart', limit: '2' });
  assert.equal(init.redirect, 'error');
  assert.equal(init.headers.Authorization, 'Bearer ' + reportToken);
});

function point(runId, y, minute = 1) {
  return { licenseId, runId, scenarioName: args.scenario, x: '2026-02-02T12:0' + minute + ':00Z', y };
}

function trend(points) {
  return Response.json({ metric: 'latency_ms', defaultPercentile: 'p95', series: [{ points }] });
}

test('compares latest observed p95s, regardless of response order or a zero baseline', async t => {
  let baseline = 100;
  const client = await connect(t, () => trend([point('old', baseline), point('new', 125, 3), point('new', 75)]));
  const current = async () => (await client.callTool({ name: compare, arguments: args })).structuredContent;
  const result = await current();
  assert.equal(result.deltaMs, 25);
  assert.equal(result.changePercent, 25);
  const [url] = fetch.mock.calls[0].arguments;
  assert.equal(url.pathname, '/api/v1/portal/reports/trends');
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    licenseId, baselineLicenseId: licenseId, runId: 'new', baselineRunId: 'old',
    scenarioName: args.scenario, metric: 'latency_ms', percentile: 'p95'
  });
  baseline = 0;
  assert.equal((await current()).changePercent, null);
});

test('no request for ambiguous inputs, no comparison on conflicting latest observations', async t => {
  const client = await connect(t, () => trend([point('old', 80), point('new', 100), point('new', 101)]));
  for (const bad of [{ ...args, scenario: 'a,b' }, { ...args, baselineRunId: args.runId }]) {
    assert.ok((await client.callTool({ name: compare, arguments: bad })).isError);
  }
  assert.equal(fetch.mock.callCount(), 0);
  const result = await client.callTool({ name: compare, arguments: args });
  assert.ok(result.isError);
  assert.match(result.content[0].text, /unambiguous/);
});

test('missing, mis-scoped or denied data is never a valid comparison', async t => {
  const responses = [
    () => trend([point('new', 2)]),
    () => trend([point('new', 2), { ...point('old', 1), licenseId: 'other' }]),
    () => trend([point('new', 2), { ...point('old', 1), scenarioName: 'other' }]),
    () => Response.json({ runs: [{ licenseId: 'other' }] }),
    ...[401, 403, 429, 500].map(status => () => new Response('private error', { status })),
    () => { throw new Error('private error'); }
  ];
  for (const respond of responses) {
    const client = await connect(t, respond);
    const result = await client.callTool({ name: compare, arguments: args });
    assert.ok(result.isError);
    assert.doesNotMatch(JSON.stringify(result), /private error|lsrt_/);
    t.mock.restoreAll();
  }
});
