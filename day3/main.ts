class Matrix<T> {
    constructor(private data: T[][]) {}

    static fromStrings (rows: string[]): Matrix<string> {
        return new Matrix(rows.map(row => row.split('')));
    }

    get rows() { return this.data.length }
    get cols() { return this.data[0]?.length ?? 0 }

    inBounds(row: number, col: number): boolean {
        return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
    }

    get(row: number, col: number): T | undefined {
        return this.inBounds(row, col) ? this.data[row]?.[col] : undefined;
    }

    set(row: number, col: number, value: T): void {
        if (this.inBounds(row, col)) this.data[row]![col] = value;
    }

    toStrings(): string[] {
        return this.data.map(row => row.join(""));
    }
}

function parseInput(input: string): string[] {
    return input.trim().split("\n");
}

function part1(input: string): number {
    const m = Matrix.fromStrings(parseInput(input));
    let squares = 0;
    for (let r = 0; r < m.rows; r++) {
        for (let c = 0; c < m.cols; c++) {
            if (m.get(r, c) === "#") {
                for (let k = c + 1; k < m.cols; k++) {
                    if (
                        m.get(r, k) === "#" &&           // top-right
                        m.get(r + (k - c), c) === "#" && // bottom-left
                        m.get(r + (k - c), k) === "#"    // bottom-right
                    ) {
                        squares++;
                    }
            }
            }
        }
    }
    return squares;
}

function part2(input: string): number {
    const m = Matrix.fromStrings(parseInput(input));
    let squares = 0;
    for (let r=0; r < m.rows; r++) {
        for (let c=0; c < m.cols; c++) {
            if (m.get(r, c) === "#") {
                for (let c2 = c; c2 < m.cols; c2++) {
                    const searchRow = c2 === c ? r + 1 : 0;
                    for (let r2 = searchRow; r2 < m.rows; r2++) {
                        if (m.get(r2, c2) !== "#") continue;
                        const dr = r2 - r;
                        const dc = c2 - c;
                        if (m.get(r + dc, c - dr) === "#" && m.get(r2 + dc, c2 - dr) === "#") {
                            squares++;
                        }
                    }
                }
            }
        }
    }
    return squares / 2;
}

if (import.meta.main) {
    const input = await Deno.readTextFile(new URL("./input.txt", import.meta.url));
    console.log(`Part 1: ${part1(input)}`);
    console.log(`Part 2: ${part2(input)}`);
}

