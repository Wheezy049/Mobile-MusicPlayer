export interface Track {
  uri: string;
  title: string;
  artist:string;
  artwork: string;
}

// Sample audio files from https://www.soundhelix.com/audio-examples
export const playlist: Track[] = [
  {
    uri: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    artwork: 'https://picsum.photos/seed/music/300/300',
  },
  {
    uri: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    title: 'Starboy',
    artist: 'Wizkid',
    artwork: 'https://picsum.photos/seed/starboy/300/300',
  },
  {
    uri: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    title: 'Save Your Tears',
    artist: 'Seyi Vibez',
    artwork: 'https://picsum.photos/seed/tears/300/300',
  },
];
