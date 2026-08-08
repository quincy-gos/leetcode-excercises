function findRightInterval(intervals: number[][]): number[] {
    const n = intervals.length;
    const result = new Array(n).fill(-1);

    for (let i = 0; i < n; i++) {
        const end = intervals[i][1];
        let min = Infinity;

        for (let j = 0; j < n; j++) {
            const start = intervals[j][0];

            if (start >= end && start < min) {
                min = start;
                result[i] = j;
            }
        }
    }

    return result;
}