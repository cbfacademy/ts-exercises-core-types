// Session 2 independent exercise starter.
// Rename this file to playlist.ts, then follow the README.

// A playlist is an array of tracks. A track looks like:
//   { title: 'Go!', artist: 'Common', durationSeconds: 210, mood: 'upbeat' }
// The moods used in this exercise are 'upbeat', 'chill', and 'focus'.

// Adds a track and returns a new playlist. The track can be a full track
// object, or just a title string. When given a string, the rest of the
// track is filled in with defaults.
export function addTrack(playlist, track) {
    if (typeof track === 'string') {
        return [
            ...playlist,
            {
                title: track,
                artist: 'Unknown',
                durationSeconds: 0,
                mood: 'chill',
            },
        ];
    }
    return [...playlist, track];
}

// Removes a track and returns a new playlist. The target can be a title
// string, or a position number (zero-based).
export function removeTrack(playlist, target) {
    if (typeof target === 'number') {
        return playlist.filter((track, index) => index !== target);
    }
    return playlist.filter((track) => track.title !== target);
}

// Returns the tracks matching the given mood. The limit is optional:
// when provided, at most that many tracks come back.
export function findTracksByMood(playlist, mood, limit) {
    const matches = playlist.filter((track) => track.mood === mood);
    if (limit === undefined) {
        return matches;
    }
    return matches.slice(0, limit);
}

// Returns a one-line summary of the playlist. Careful: this function has
// a bug that only becomes visible once the types are in place.
export function describePlaylist(name, playlist) {
    const totalSeconds = playlist.reduce(
        (sum, track) => sum + track.duration,
        0,
    );
    const minutes = Math.round(totalSeconds / 60);
    return `${name}: ${playlist.length} tracks, about ${minutes} minutes`;
}

// Try it: compile with `npx tsc`, then run `node playlist.js`.
let playlist = [];
playlist = addTrack(playlist, {
    title: 'Go!',
    artist: 'Common',
    durationSeconds: 210,
    mood: 'upbeat',
});
playlist = addTrack(playlist, {
    title: 'Weightless',
    artist: 'Marconi Union',
    durationSeconds: 480,
    mood: 'chill',
});
playlist = addTrack(playlist, 'Untitled Demo');
playlist = addTrack(playlist, {
    title: 'Says',
    artist: 'Nils Frahm',
    durationSeconds: 320,
    mood: 'focus',
});

console.log('Chill tracks:', findTracksByMood(playlist, 'chill'));
console.log('First chill track:', findTracksByMood(playlist, 'chill', 1));

playlist = removeTrack(playlist, 'Untitled Demo');
playlist = removeTrack(playlist, 0);

console.log(describePlaylist('Late Shift', playlist));
