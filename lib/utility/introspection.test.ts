import assert from "node:assert";
import { test } from "node:test";
import { getFilenameOf, getTypeOf } from "./introspection";
import { data } from "../../test/empty.schema.json";
import { DeepTypeRef, Field, SchemaType } from "../interface";

test(`lib/utility/introspection#getTypeOf`, () => {
  const schema: SchemaType = data.__schema.types.find(
    t => t.name === "__Schema"
  ) as any;
  const field: Field = (schema.fields || []).find(
    f => f.name === "types"
  ) as any;

  assert.strictEqual(getTypeOf(field.type), field.type.ofType?.ofType?.ofType);
});

test(`lib/utility/introspection#getTypeOf`, () => {
  const schema: SchemaType = data.__schema.types.find(
    t => t.name === "__Schema"
  ) as any;
  const field: DeepTypeRef = (schema.fields || []).find(
    f => f.name === "types"
  ) as any;

  assert.strictEqual(getFilenameOf(field), "types.doc.html");
});
