/**
 * Custom stable sort utility.
 * Native Array.prototype.sort is stable in modern environments (V8 >= 7.0),
 * but for strict deterministic requirements, we ensure stability by decorating with index.
 */
export function stableSort<T>(array: T[], comparator: (a: T, b: T) => number): T[] {
    return array
        .map((item, index) => ({ item, index }))
        .sort((a, b) => {
            const order = comparator(a.item, b.item);
            if (order !== 0) return order;
            return a.index - b.index;
        })
        .map((el) => el.item);
}
