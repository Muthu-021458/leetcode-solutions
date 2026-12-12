
/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function (grid) {
    let yaxis = grid.length;
    let xaxis = grid[0].length;

    let queue = [];

    // Add all initially rotten oranges
    for (let y = 0; y < yaxis; y++) {
        for (let x = 0; x < xaxis; x++) {
            if (grid[y][x] === 2) {
                queue.push([x, y, 0]);
            }
        }
    }

    let minutes = 0;

    while (queue.length) {
        let [x, y, lvl] = queue.shift();

        minutes = Math.max(minutes, lvl);

        // Right (X + 1)
        if (x < xaxis - 1 && grid[y][x + 1] === 1) {
            grid[y][x + 1] = 2;
            queue.push([x + 1, y, lvl + 1]);
        }

        // Left (X - 1)
        if (x > 0 && grid[y][x - 1] === 1) {
            grid[y][x - 1] = 2;
            queue.push([x - 1, y, lvl + 1]);
        }

        // Down (Y + 1)
        if (y < yaxis - 1 && grid[y + 1][x] === 1) {
            grid[y + 1][x] = 2;
            queue.push([x, y + 1, lvl + 1]);
        }

        // Up (Y - 1)
        if (y > 0 && grid[y - 1][x] === 1) {
            grid[y - 1][x] = 2;
            queue.push([x, y - 1, lvl + 1]);
        }
    }

    // Check if fresh oranges remain
    for (let y = 0; y < yaxis; y++) {
        for (let x = 0; x < xaxis; x++) {
            if (grid[y][x] === 1) {
                return -1;
            }
        }
    }

    return minutes;
};
