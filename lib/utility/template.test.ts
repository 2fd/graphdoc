import assert from "node:assert";
import { describe, test } from "node:test";
import { createData, slugTemplate } from "./template";

test("lib/utility/template#slugTemplate", () => {
  const slug = slugTemplate();
  assert.strictEqual(typeof slug, "function");
  assert.strictEqual(
    slug("{{RAW TEXT}}", (value: string) => value),
    "raw-text"
  );
});

describe("lib/utility/template#createData", () => {
  // test(`default data`, async () => {
  //   const data = await createData({}, {}, [])
  //   assert.strictEqual(data.description, '')
  //   assert.strictEqual(data.documents, [])
  //   assert.strictEqual(data.graphdocPackage, {})
  //   assert.strictEqual(data.headers, '')
  //   assert.strictEqual(data.navigations, [])
  //   assert.strictEqual(data.projectPackage, {})
  //   expect(data).toHaveProperty('slug')
  //   assert.strictEqual(data.title, "Graphql schema documentation")
  //   assert.strictEqual(data.type, undefined)
  // })

  test(`prop "title"`, async () => {
    const defaultTitle = await createData({}, {}, []);

    const configTitle = await createData(
      {
        graphdoc: {
          title: "Package title"
        }
      },
      {},
      []
    );

    const typeTitle = await createData(
      {
        graphdoc: {
          title: "Package title"
        }
      },
      {},
      [],
      {
        name: "Type title",
        description: "Type description",
        kind: "SCALAR",
        ofType: null
      }
    );

    assert.strictEqual(defaultTitle.title, "Graphql schema documentation");
    assert.strictEqual(configTitle.title, "Package title");
    assert.strictEqual(typeTitle.title, "Type title");
  });

  test(`prop "description"`, async () => {
    const defaultDescription = await createData({}, {}, []);

    const configDescription = await createData(
      {
        description: "Package description",
        graphdoc: {
          title: "Package title"
        }
      },
      {},
      []
    );

    const typeDescription = await createData(
      {
        description: "Package description",
        graphdoc: {
          title: "Package title"
        }
      },
      {},
      [],
      {
        name: "Type title",
        description: "Type description",
        kind: "SCALAR",
        ofType: null
      }
    );

    assert.strictEqual(defaultDescription.description, "");
    assert.strictEqual(
      configDescription.description,
      "<p>Package description</p>\n"
    );
    assert.strictEqual(
      typeDescription.description,
      "<p>Type description</p>\n"
    );
  });
});
