import { Audio, AVPlaybackStatus } from 'expo-av';
import { useEffect, useState } from 'react';
import { playlist, Track } from '../constants/playlist';

export enum RepeatMode {
  Off,
  Track,
  Playlist,
}

export const usePlayer = () => {
  const [sound, setSound] = useState<Audio.Sound>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(null);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>(RepeatMode.Off);

  const currentTrack = currentTrackIndex !== null ? playlist[currentTrackIndex] : null;

  async function loadSound(track: Track, shouldPlay: boolean) {
    if (sound) {
      await sound.unloadAsync();
    }
    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri: track.uri },
      { shouldPlay }
    );
    setSound(newSound);
  }

  useEffect(() => {
    if (currentTrackIndex === null) {
      setCurrentTrackIndex(0);
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    if (currentTrack) {
      loadSound(currentTrack, isPlaying);
    }
  }, [currentTrack?.uri]); 

  useEffect(() => {
    return sound
      ? () => {
          console.log('Unloading Sound');
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (!status.isLoaded) return;

    setIsPlaying(status.isPlaying);

    if (status.didJustFinish) {
      playNext();
    }
  };

  useEffect(() => {
    sound?.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate);
  }, [sound, isShuffle, repeatMode]);

  const handlePlayPause = async () => {
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
    } else {
      await sound.playAsync();
    }
  };

  const playNext = () => {
    if (currentTrackIndex === null) return;

    if (repeatMode === RepeatMode.Track) {
      sound?.replayAsync();
      return;
    }

    if (isShuffle) {
      const nextIndex = Math.floor(Math.random() * playlist.length);
      setCurrentTrackIndex(nextIndex);
      return;
    }

    const nextIndex = currentTrackIndex + 1;
    if (nextIndex < playlist.length) {
      setCurrentTrackIndex(nextIndex);
    } else if (repeatMode === RepeatMode.Playlist) {
      setCurrentTrackIndex(0); 
    }
  };

  const playPrevious = () => {
    if (currentTrackIndex === null || currentTrackIndex === 0) return;
    setCurrentTrackIndex(currentTrackIndex - 1);
  };

  const toggleShuffle = () => setIsShuffle((s) => !s);
  const toggleRepeat = () => setRepeatMode((r) => (r + 1) % 3);

  return {
    isPlaying,
    handlePlayPause,
    sound,
    currentTrack,
    playNext,
    playPrevious,
    toggleShuffle,
    isShuffle,
    toggleRepeat,
    repeatMode,
  };
};

