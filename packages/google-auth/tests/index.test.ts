import { expect, test } from "vite-plus/test";
import { app, analytics, auth } from "../src/index.ts";

test("exports app, analytics, auth", () => {
  expect({ app, analytics, auth }).toBe({ app, analytics, auth });
});
