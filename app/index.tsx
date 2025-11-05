import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { Image, Platform, StyleSheet, useColorScheme, View } from 'react-native';

export default function HomeScreen() {

   const colorScheme = useColorScheme() ?? 'light';
   const theme = Colors[colorScheme];

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">NOW PLAYING</ThemedText>
          <View style={[styles.hr, { backgroundColor: theme.text }]} />
        </ThemedView>
        <ThemedView style={styles.artContainer}>
            <Image
                style={styles.albumArt}
                source={{ uri: 'https://picsum.photos/seed/music/300/300' }}
            />
            <ThemedText style={{color: theme.text, fontSize: 20, fontWeight: 'bold', marginTop: 16}}>Blinding Lights</ThemedText>
            <ThemedText style={{color: theme.secondaryText, fontSize: 16}}>The Weeknd</ThemedText>
        </ThemedView>
        <ThemedView style={styles.controlsContainer}>
           <View style={[styles.progressBarContainer, { backgroundColor: theme.secondaryText }]}>
              <View style={[styles.progressBar, { width: '30%', backgroundColor: theme.text }]} />
           </View>
           <ThemedView style={styles.duration}>
              <ThemedText style={{color: theme.secondaryText}}>1:12</ThemedText>
              <ThemedText style={{color: theme.secondaryText}}>3:00</ThemedText>
           </ThemedView>
           <ThemedView style={styles.controls}>
              <IconSymbol name="backward.fill" color={theme.icon} size={40} />
              <IconSymbol name="play.fill" color={theme.icon} size={60} />
              <IconSymbol name="forward.fill" color={theme.icon} size={40} />
           </ThemedView>
           <ThemedView style={styles.buttonContainer}>
              <IconSymbol name="shuffle" color={theme.icon} size={30} style={{ marginRight: 20 }} />
              <IconSymbol name="repeat" color={theme.icon} size={30} />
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
