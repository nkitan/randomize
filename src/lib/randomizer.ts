export function parseItems(raw: string): string[] {
    return raw
        .split(/\r?\n/)
        .map((item) => item.trim())
        .filter((item) => item.length > 0);
}

export type PickCountResult =
    | { ok: true; value: number }
    | { ok: false; error: string };

export function parsePickCount(raw: string, availableItemCount: number): PickCountResult {
    const trimmed = raw.trim();

    if (trimmed === '') {
        return { ok: false, error: 'Enter how many items to pick.' };
    }

    if (!/^\d+$/.test(trimmed)) {
        return { ok: false, error: 'Enter a whole number.' };
    }

    const value = Number(trimmed);

    if (!Number.isSafeInteger(value)) {
        return { ok: false, error: 'Enter a whole number.' };
    }

    if (value < 1) {
        return { ok: false, error: 'Pick at least one item.' };
    }

    if (value > availableItemCount) {
        return { ok: false, error: "You can't pick more items than you have in the list." };
    }

    return { ok: true, value };
}

/**
 * Picks `count` distinct items using an unbiased Fisher-Yates shuffle.
 * The input array is never mutated.
 */
export function pickRandomItems<T>(
    items: readonly T[],
    count: number,
    rng: () => number = Math.random
): T[] {
    if (!Number.isInteger(count) || count < 0) {
        throw new RangeError('count must be a non-negative integer');
    }

    if (count > items.length) {
        throw new RangeError('count cannot exceed the number of items');
    }

    if (count === 0) {
        return [];
    }

    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const sample = rng();
        const normalized = Number.isFinite(sample) ? Math.min(Math.max(sample, 0), 0.9999999999999999) : 0;
        const j = Math.floor(normalized * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, count);
}
