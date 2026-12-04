import assert from "node:assert";
import { createServer, IncomingMessage } from "node:http";
import { AddressInfo } from "node:net";
import { after, before, describe, test } from "node:test";
import { httpSchemaLoader } from "./http";

describe("lib/schema-loader/http#httpSchemaLoader", () => {
  const schema = { types: [], directives: [] };
  let request: IncomingMessage;
  let body = "";
  let status = 200;

  const server = createServer((req, res) => {
    request = req;
    body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ data: { __schema: schema } }));
    });
  });

  const load = () =>
    httpSchemaLoader({
      endpoint: `http://127.0.0.1:${
        (server.address() as AddressInfo).port
      }/graphql`,
      headers: ["X-Token: abc"],
      queries: ["key=a b"]
    });

  before(() => new Promise<void>(done => server.listen(0, "127.0.0.1", done)));
  after(() => server.close());

  test("sends the introspection query with headers and query string", async () => {
    assert.deepEqual(await load(), schema);
    assert.strictEqual(request.method, "POST");
    assert.strictEqual(request.url, "/graphql?key=a%20b");
    assert.strictEqual(request.headers["x-token"], "abc");
    assert.match(JSON.parse(body).query, /__schema/);
  });

  test("rejects on HTTP errors", async () => {
    status = 500;
    await assert.rejects(load(), /Unexpected HTTP Status Code 500/);
  });
});
