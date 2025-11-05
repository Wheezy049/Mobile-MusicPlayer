/**
 * Colors tailored specifically for the Music Player (Now Playing) screen.
 * Removed tab-specific colors for simplicity.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4'; // Primary accent color for Light Mode (e.g., Progress Bar, Play Button)
const tintColorDark = '#fff';      // Primary accent color for Dark Mode (e.g., Progress Bar, Play Button)

export const Colors = {
  light: {
    // General
    background: '#fff',          // Screen background
    tint: tintColorLight,        // Accent color

    // Text & Icons
    text: '#11181C',             // Main text (Track Title)
    secondaryText: '#687076',    // Secondary text (Artist Name, time stamps)
    icon: '#687076',             // Default/Unselected icons (Shuffle/Loop)
  },
  dark: {
    // General
    background: '#151718',       // Screen background
    tint: tintColorDark,         // Accent color

    // Text & Icons
    text: '#ECEDEE',             // Main text (Track Title)
    secondaryText: '#9BA1A6',    // Secondary text (Artist Name, time stamps)
    icon: '#9BA1A6',             // Default/Unselected icons (Shuffle/Loop)
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});