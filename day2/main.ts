const colors = "roygbv"

export function parseInput(input: string): string[] {
    return input
        .trim()
        .split("")
}

export function part1(input: string): number {
    const waypoints = parseInput(input)
    let counter = 1
    for (const waypoint of waypoints) {
        while (waypoint !== colors[counter % colors.length]) {
            counter++
        }
        counter++
    }
    return counter - 1
}

function evaluate(counter: number): string[] {
    const start = (counter + 1) % colors.length
    // Walk one full lap and reverse so the farthest waypoint first.
    return (colors.slice(start) + colors.slice(0, start)).split("").reverse()
}

export function part2(input: string): number {
    const waypoints = parseInput(input)
    const moves = new Map<string, number>()
    for (const waypoint of waypoints) {
        moves.set(waypoint, (moves.get(waypoint) ?? 0) + 1)
    }

    let current = "r"
    const rearranged: string[] = []
    while (true) {
        const candidates = evaluate(colors.indexOf(current))
        const next = candidates.find((color) => (moves.get(color) ?? 0) > 0)
        if (next === undefined) break

        rearranged.push(next)
        moves.set(next, (moves.get(next) ?? 0) - 1)
        current = next
    }

    return part1(rearranged.join(""))
}

if (import.meta.main) {
    const input = await Deno.readTextFile(new URL("./input.txt", import.meta.url))
    console.log(`Part 1: ${part1(input)}`)
    console.log(`Part 2: ${part2(input)}`)
}
