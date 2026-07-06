// Session 2 reference solution: Core types.

type Mood = 'upbeat' | 'chill' | 'focus';

interface Track {
    title: string;
    artist: string;
    durationSeconds: number;
    mood: Mood;
}

type Playlist = Track[];

export function addTrack(playlist: Playlist, track: Track | string): Playlist {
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

export function removeTrack(
    playlist: Playlist,
    target: string | number,
): Playlist {
    if (typeof target === 'number') {
        return playlist.filter((_track, index) => index !== target);
    }
    return playlist.filter((track) => track.title !== target);
}

export function findTracksByMood(
    playlist: Playlist,
    mood: Mood,
    limit?: number,
): Playlist {
    const matches = playlist.filter((track) => track.mood === mood);
    if (limit === undefined) {
        return matches;
    }
    return matches.slice(0, limit);
}

export function describePlaylist(name: string, playlist: Playlist): string {
    // Fixed: the starter read `track.duration` (undefined), producing NaN.
    const totalSeconds = playlist.reduce(
        (sum, track) => sum + track.durationSeconds,
        0,
    );
    const minutes = Math.round(totalSeconds / 60);
    return `${name}: ${playlist.length} tracks, about ${minutes} minutes`;
}

// Try it: compile with `npx tsc`, then run `node playlist.js`.
let playlist: Playlist = [];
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
