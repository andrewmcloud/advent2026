import { assertEquals } from "@std/assert";
import { parseInput } from "./main.ts";

Deno.test("parses a string of newline-separated numbers into an array of numbers", () => {
  assertEquals(parseInput("1\n2\n3"), [1, 2, 3]);
});
