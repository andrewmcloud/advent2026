function parseInput(input: string): string[] {
  return input
    .trim()
    .split("\n");
}

function parseInput2(input: string): string[] {
  return [input.trim().split("\n").join("")];
}

function rePrint(barcodes: string[]): number {
  const instructions: number[] = [];

  for (const barcode of barcodes) {
    let instructionLength = barcode.length;

    for (let step = 1; step <= barcode.length; step++) {
      const slots = new Map<number, string>();
      let allMatch = true;

      for (let i = 0; i < barcode.length; i++) {
        const color = barcode.charAt(i);
        if (color === "?") continue;

        const slot = i % step;
        const previous = slots.get(slot);

        if (previous !== undefined && previous !== color) {
          allMatch = false;
          break;
        }

        slots.set(slot, color);
      }

      if (allMatch) {
        instructionLength = step;
        break;
      }
    }

    instructions.push(instructionLength);
  }
  return instructions.reduce((total, length) => total + length, 0);
}

if (import.meta.main) {
  const input = await Deno.readTextFile(
    new URL("./input.txt", import.meta.url),
  );
  console.log(`Part 1: ${rePrint(parseInput(input))}`);
  console.log(`Part 2: ${rePrint(parseInput2(input))}`);
}
