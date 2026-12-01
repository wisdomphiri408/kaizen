
import {
    DarkTheme,
    DefaultTheme,
    type Theme,
} from "expo-router/react-navigation";

export const THEME = {
  light: {
    background: "hsl(50 30% 96.1%)",
    foreground: "hsl(164.6 42.2% 16.3%)",
    card: "hsl(112.5 20% 92.2%)",
    cardForeground: "hsl(164.6 42.2% 16.3%)",
    popover: "hsl(0 0% 100%)",
    popoverForeground: "hsl(164.6 42.2% 16.3%)",
    primary: "hsl(155 39% 30.2%)",
    primaryForeground: "hsl(0 0% 100%)",
    secondary: "hsl(112.5 20% 92.2%)",
    secondaryForeground: "hsl(164.6 42.2% 16.3%)",
    muted: "hsl(120 12.9% 87.8%)",
    mutedForeground: "hsl(148 6.2% 47.3%)",
    accent: "hsl(80.2 54.9% 66.1%)",
    accentForeground: "hsl(164.6 42.2% 16.3%)",
    destructive: "hsl(0 84.2% 60.2%)",
    border: "hsl(120 12.9% 87.8%)",
    input: "hsl(120 12.9% 87.8%)",
    ring: "hsl(155 39% 30.2%)",
    radius: "0.75rem",
  },

  dark: {
    background: "hsl(153.3 20.9% 8.4%)",
    foreground: "hsl(113.3 25.7% 93.1%)",
    card: "hsl(147.7 18.8% 13.5%)",
    cardForeground: "hsl(113.3 25.7% 93.1%)",
    popover: "hsl(146.2 17.8% 17.6%)",
    popoverForeground: "hsl(113.3 25.7% 93.1%)",
    primary: "hsl(135.8 32.6% 65.7%)",
    primaryForeground: "hsl(143.1 25.5% 10%)",
    secondary: "hsl(147.7 18.8% 13.5%)",
    secondaryForeground: "hsl(113.3 25.7% 93.1%)",
    muted: "hsl(144.7 14.3% 23.3%)",
    mutedForeground: "hsl(138.7 9.8% 67.8%)",
    accent: "hsl(81.3 63.4% 72.2%)",
    accentForeground: "hsl(143.1 25.5% 10%)",
    destructive: "hsl(0 62.8% 45%)",
    border: "hsl(144.7 14.3% 23.3%)",
    input: "hsl(144.7 14.3% 23.3%)",
    ring: "hsl(135.8 32.6% 65.7%)",
    radius: "0.75rem",
  },
};

export const NAV_THEME: Record<"light" | "dark", Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: THEME.light.background,
      border: THEME.light.border,
      card: THEME.light.card,
      notification: THEME.light.destructive,
      primary: THEME.light.primary,
      text: THEME.light.foreground,
    },
  },

  dark: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: THEME.dark.background,
      border: THEME.dark.border,
      card: THEME.dark.card,
      notification: THEME.dark.destructive,
      primary: THEME.dark.primary,
      text: THEME.dark.foregtheme.tsround,
    },
  },
};
