import { describe, expect, it } from 'vitest';

// Autograding for Session 2: Core types.
// The student adds union/literal/optional types. describePlaylist carries a
// deliberate runtime bug (it reads `track.duration` instead of
// `track.durationSeconds`), so the minutes calculation comes out NaN until
// the student fixes it. The other functions are runtime-correct in the
// starter and these tests pin their behaviour.
import {
    addTrack,
    describePlaylist,
    findTracksByMood,
    removeTrack,
} from '../exercise/playlist';

const upbeat = {
    title: 'Go!',
    artist: 'Common',
    durationSeconds: 120,
    mood: 'upbeat',
};
const chill = {
    title: 'Weightless',
    artist: 'Marconi Union',
    durationSeconds: 180,
    mood: 'chill',
};
const focus = {
    title: 'Says',
    artist: 'Nils Frahm',
    durationSeconds: 300,
    mood: 'focus',
};

describe('session 2: playlist', () => {
    it('addTrack appends a full track object', () => {
        const result = addTrack([upbeat], chill);
        expect(result).toHaveLength(2);
        expect(result[1]).toEqual(chill);
    });

    it('addTrack fills in defaults when given a title string', () => {
        const [track] = addTrack([], 'Untitled Demo');
        expect(track.title).toBe('Untitled Demo');
        expect(track.artist).toBe('Unknown');
        expect(track.durationSeconds).toBe(0);
        expect(track.mood).toBe('chill');
    });

    it('removeTrack removes by title', () => {
        const result = removeTrack([upbeat, chill], 'Go!');
        expect(result).toHaveLength(1);
        expect(result[0].title).toBe('Weightless');
    });

    it('removeTrack removes by zero-based index', () => {
        const result = removeTrack([upbeat, chill], 0);
        expect(result).toHaveLength(1);
        expect(result[0].title).toBe('Weightless');
    });

    it('findTracksByMood filters by mood', () => {
        const result = findTracksByMood([upbeat, chill, focus], 'chill');
        expect(result).toHaveLength(1);
        expect(result[0].title).toBe('Weightless');
    });

    it('findTracksByMood honours the optional limit', () => {
        const result = findTracksByMood([chill, chill, chill], 'chill', 2);
        expect(result).toHaveLength(2);
    });

    it('describePlaylist reports real minutes, not NaN', () => {
        // 120 + 180 + 300 = 600 seconds = 10 minutes.
        const summary = describePlaylist('Late Shift', [upbeat, chill, focus]);
        expect(summary).not.toContain('NaN');
        expect(summary).toContain('3 tracks');
        expect(summary).toContain('10 minutes');
    });
});
