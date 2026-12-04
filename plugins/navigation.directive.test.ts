import assert from "node:assert";
import { describe, test } from "node:test";
import NavigationDirectives from "./navigation.directive";
import projectPackage from "../test/empty.package.json";
import schema from "../test/empty.schema.json";

describe("pĺugins/navigation.directive#NavigationDirectives", () => {
  test("plugin return empty", () => {
    const plugin = new NavigationDirectives(
      {
        ...schema.data.__schema,
        directives: []
      },
      projectPackage,
      {}
    );

    assert.deepEqual(plugin.getNavigations("Query"), []);
  });

  test("plugin return navigation", () => {
    const plugin = new NavigationDirectives(
      schema.data.__schema,
      projectPackage,
      {}
    );

    assert.deepEqual(plugin.getNavigations("Query"), [
      {
        title: "Directives",
        items: [
          { text: "deprecated", href: "/deprecated.doc.html", isActive: false },
          { text: "include", href: "/include.doc.html", isActive: false },
          { text: "skip", href: "/skip.doc.html", isActive: false }
        ]
      }
    ]);
  });
});
