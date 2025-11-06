import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { RepeatMode, usePlayer } from '@/hooks/usePlayer';
import { useEffect, useState } from 'react';
import { Image, Platform, StyleSheet, TouchableOpacity, useColorScheme, View } from 'react-native';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const {
    isPlaying,
    handlePlayPause,
    sound,
    currentTrack,
    playNext,
    playPrevious,
    isShuffle,
    toggleShuffle,
    repeatMode,
    toggleRepeat,
  } = usePlayer();

  useEffect(() => {
    if (sound) {
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) {
          setDuration(status.durationMillis || 0);
          setCurrentTime(status.positionMillis || 0);
        }
      });
    }
  }, [sound]);

  function formatTime(ms: number) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">NOW PLAYING</ThemedText>
        <View style={[styles.hr, { backgroundColor: theme.text }]} />
      </ThemedView>
      <ThemedView style={styles.artContainer}>
        <Image
          style={styles.albumArt}
          source={{ uri: currentTrack?.artwork ?? 'https://picsum.photos/seed/music/300/300' }}
        />
        <ThemedText style={{ color: theme.text, fontSize: 20, fontWeight: 'bold', marginTop: 16 }}>{currentTrack?.title}</ThemedText>
        <ThemedText style={{ color: theme.secondaryText, fontSize: 16 }}>{currentTrack?.artist}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.controlsContainer}>
        <View style={[styles.progressBarContainer, { backgroundColor: theme.secondaryText }]}>
          <View style={[styles.progressBar, { width: `${progress}%`, backgroundColor: theme.text }]} />
        </View>
        <ThemedView style={styles.duration}>
          <ThemedText style={{ color: theme.secondaryText }}>{formatTime(currentTime)}</ThemedText>
          <ThemedText style={{ color: theme.secondaryText }}>{formatTime(duration)}</ThemedText>
        </ThemedView>
        <ThemedView style={styles.controls}>
          <TouchableOpacity onPress={playPrevious}>
            <IconSymbol name="backward.fill" color={theme.icon} size={40} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handlePlayPause}>
            {isPlaying ? (
              <IconSymbol name="pause.fill" color={theme.icon} size={60} />
            ) : (
              <IconSymbol name="play.fill" color={theme.icon} size={60} />
            )}
          </TouchableOpacity>
          <TouchableOpacity onPress={playNext}>
            <IconSymbol name="forward.fill" color={theme.icon} size={40} />
          </TouchableOpacity>
        </ThemedView>
        <ThemedView style={styles.buttonContainer}>
          <TouchableOpacity onPress={toggleShuffle} style={{ marginRight: 20 }}>
            <IconSymbol name="shuffle" color={isShuffle ? theme.text : theme.icon} size={30} />
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleRepeat}>
            <IconSymbol
              name={repeatMode === RepeatMode.Track ? 'repeat.1' : 'repeat'}
              color={repeatMode !== RepeatMode.Off ? theme.text : theme.icon}
              size={30} />
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
    paddingBottom: 50,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 60,
  },
  titleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  hr: {
    height: 1,
    width: '100%',
  },
  artContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  albumArt: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    maxWidth: 400,
  },
  controlsContainer: {
    width: '100%',
    gap: 10,
  },
  duration: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  progressBarContainer: {
    height: 4,
    width: '100%',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    marginTop: 10,
  }
});
