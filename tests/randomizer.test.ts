import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { parseItems, parsePickCount, pickRandomItems } from '../src/lib/randomizer.ts';

describe('parseItems', () => {
    it('trims entries and ignores blank lines', () => {
        assert.deepEqual(parseItems('  Pizza \n\n Movie night\r\n\tDestinations  \n   '), [
            'Pizza',
            'Movie night',
            'Destinations',
        ]);
    });

    it('returns an empty list for empty or whitespace-only input', () => {
        assert.deepEqual(parseItems(''), []);
        assert.deepEqual(parseItems(' \n\t\r\n '), []);
    });

    it('preserves duplicates and order', () => {
        assert.deepEqual(parseItems('b\na\nb'), ['b', 'a', 'b']);
    });
});

describe('parsePickCount', () => {
    it('accepts positive integers within the available item count', () => {
        assert.deepEqual(parsePickCount('1', 3), { ok: true, value: 1 });
        assert.deepEqual(parsePickCount(' 3 ', 3), { ok: true, value: 3 });
    });

    it('rejects empty, non-integer, zero, negative, and oversized values', () => {
        assert.equal(parsePickCount('', 3).ok, false);
        assert.equal(parsePickCount('1.5', 3).ok, false);
        assert.equal(parsePickCount('abc', 3).ok, false);
        assert.equal(parsePickCount('0', 3).ok, false);
        assert.equal(parsePickCount('-2', 3).ok, false);
        assert.equal(parsePickCount('4', 3).ok, false);
        assert.equal(parsePickCount('999999999999999999999', 3).ok, false);
    });
});

describe('pickRandomItems', () => {
    it('returns distinct picks without mutating the input', () => {
        const items = ['a', 'b', 'c', 'd'];
        const picks = pickRandomItems(items, 2);

        assert.equal(picks.length, 2);
        assert.equal(new Set(picks).size, 2);
        assert.deepEqual(items, ['a', 'b', 'c', 'd']);
    });

    it('is deterministic for a supplied rng', () => {
        const rng = () => 0.5;
        const picks = pickRandomItems(['a', 'b', 'c', 'd'], 3, rng);

        assert.deepEqual(picks, ['a', 'd', 'b']);
    });

    it('handles zero picks and requests for all items', () => {
        assert.deepEqual(pickRandomItems([], 0), []);
        assert.deepEqual(pickRandomItems(['a', 'b'], 0), []);
        assert.deepEqual(pickRandomItems(['a'], 1, () => 0), ['a']);
    });

    it('throws for invalid counts', () => {
        assert.throws(() => pickRandomItems(['a'], -1), RangeError);
        assert.throws(() => pickRandomItems(['a'], 1.5), RangeError);
        assert.throws(() => pickRandomItems(['a'], 2), RangeError);
    });
});
