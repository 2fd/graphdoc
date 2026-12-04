import assert from "node:assert";
import { describe, test } from "node:test";
import { Description, Field, InputValue, SchemaType } from "../interface";
import { HTML, split } from "./html";
import { data } from "../../test/empty.schema.json";

test("utility/html.split", () => {
  const LOREM_IPSU = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.`;
  assert.deepEqual(split("", 0), [""]);
  assert.deepEqual(split(LOREM_IPSU, 1), LOREM_IPSU.split(" "));
  assert.deepEqual(split(LOREM_IPSU, 10), [
    "Lorem Ipsum",
    "is simply dummy",
    "text of the",
    "printing and",
    "typesetting",
    "industry. Lorem",
    "Ipsum has been",
    "the industry's",
    "standard dummy",
    "text ever since",
    "the 1500s,",
    "when an unknown",
    "printer took",
    "a galley of",
    "type and scrambled",
    "it to make",
    "a type specimen",
    "book."
  ]);
  assert.deepEqual(split(LOREM_IPSU, 100), [
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's",
    "standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled",
    "it to make a type specimen book."
  ]);
});

describe("lib/utility/html#HTML", () => {
  test(".code", () => {
    const html = new HTML();
    assert.strictEqual(
      html.code("CODE"),
      '<code class="highlight"><table class="code"><tbody>CODE</tbody></table></code>'
    );
  });

  test(".highlight", () => {
    const html = new HTML();
    assert.strictEqual(html.highlight("CODE"), "<strong>CODE</strong>");
  });

  test(".sup", () => {
    const html = new HTML();
    assert.strictEqual(html.sup("CODE"), " <sup>CODE</sup>");
  });

  test(".line", () => {
    const html = new HTML();
    assert.strictEqual(html.index, 1);
    assert.strictEqual(
      html.line("CODE"),
      '<tr class="row"><td id="L1" class="td-index">1</td><td id="LC1" class="td-code">CODE</td></tr>'
    );
    assert.strictEqual(html.index, 2);
  });

  test(".tab", () => {
    const html = new HTML();
    assert.strictEqual(html.tab("CODE"), '<span class="tab">CODE</span>');
  });

  test(".keyword", () => {
    const html = new HTML();
    assert.strictEqual(
      html.keyword("CODE"),
      '<span class="keyword operator ts">CODE</span>'
    );
  });

  test(".comment", () => {
    const html = new HTML();
    assert.strictEqual(
      html.comment("CODE"),
      '<span class="comment line"># CODE</span>'
    );
  });

  test(".identifier", () => {
    const html = new HTML();
    const type = data.__schema.types.find(t => t.name === "Query");
    assert.strictEqual(
      html.identifier(type as Description),
      '<span class="identifier">Query</span>'
    );
  });

  test(".parameter", () => {
    const html = new HTML();
    const input: InputValue = data.__schema.types.find(
      t => t.name === "AddCommentInput"
    ) as any;
    assert.strictEqual(
      html.parameter(input),
      '<span class="variable parameter">AddCommentInput</span>'
    );
  });

  test(".property", () => {
    const html = new HTML();
    assert.strictEqual(
      html.property("PROPERTY"),
      '<span class="meta">PROPERTY</span>'
    );
  });

  test(".useIdentifier", () => {
    const html = new HTML();
    const schema: SchemaType = data.__schema.types.find(
      t => t.name === "__Schema"
    ) as any;
    const field: Field = (schema.fields || []).find(
      f => f.name === "types"
    ) as any;

    assert.strictEqual(
      html.useIdentifier(field.type, "HREF"),
      '[<a class="support type" href="HREF">__Type</a>!]!'
    );
  });

  test(".useIdentifierLength", () => {
    const html = new HTML();
    const schema: SchemaType = data.__schema.types.find(
      t => t.name === "__Schema"
    ) as any;
    const field: Field = (schema.fields || []).find(
      f => f.name === "types"
    ) as any;

    assert.strictEqual(html.useIdentifierLength(field.type), 10);
  });

  test(".value", () => {
    const html = new HTML();
    assert.strictEqual(
      html.value('"STRING"'),
      '<span class="string">"STRING"</span>'
    );
    assert.strictEqual(
      html.value("NUMBER"),
      '<span class="constant numeric">NUMBER</span>'
    );
  });
});
