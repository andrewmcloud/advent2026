import {assertEquals} from "@std/assert";
import {parseInput, part2} from "./main.ts";

Deno.test("parses a string of continuous chacters into an array of characters", () => {
    assertEquals(parseInput("abcde"), ["a", "b", "c", "d", "e"])
});

const part2Examples = [
    {input: "rybryb", expected: 32},
    {input: "vrvbvg", expected: 33},
    {input: "groovyyoyo", expected: 55},
    {input: "roygbvroygbvroygbv", expected: 103},
]

for (const {input, expected} of part2Examples) {
    Deno.test(`part 2 travels ${expected} steps for ${input}`, () => {
        assertEquals(part2(input), expected)
    });
}
