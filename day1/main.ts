type Frequency = {
    value: number;
    count: number;
}

export function parseInput(input: string): number[] {
    return input.split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line !== "")
        .map(Number);
}

function findThree(input: string, largest: boolean): number {
    const ids = parseInput(input);
    const counts = new Map<number, number>();
    const top3: Frequency[] = [];

    for (const id of ids) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
    }

    for (const [id, count] of counts) {
        if (largest && (top3.length < 3 || count > (top3[2]?.count ?? 0))) {
            top3.push({value: id, count});
            top3.sort((a, b) => b.count - a.count);
            } else if (!largest && (top3.length < 3 || count < (top3[2]?.count ?? 0))) {
            top3.push({value: id, count});
            top3.sort((a, b) => a.count - b.count);
        }
        if (top3.length > 3) top3.pop();
    }
    return top3.reduce((total, freq) => total * freq.value, 1);
}


if (import.meta.main) {
    const input = await Deno.readTextFile(
        new URL("./input.txt", import.meta.url),
    );
    console.log(`Part 1: ${findThree(input, true)}`);
    console.log(`Part 2: ${findThree(input, false)}`);
}