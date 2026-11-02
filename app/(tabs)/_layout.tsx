/**
 * The bottom navigation: Usage, Dashboard, Reports, Profile.
 *
 * Usage is first, and is the `index` route, because expo-router opens the app on the tab
 * named index. The screens are declared below in the order they appear in the bar.
 *
 * The icons are drawn as small SVGs rather than pulled from an icon font. One dependency
 * fewer, they take the theme's colours directly, and four shapes is less code than the
 * package that would supply them.
 */
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Rect } from "react-native-svg";

import { typography, useTheme } from "../../src/theme";

// `color` arrives from expo-router as a ColorValue, which widens to include null. The
// icons below feed it straight to SVG stroke/fill props that want a plain string, so it
// is narrowed once here rather than cast at each of the twelve places it is used.
type IconProps = { color: string; focused: boolean };

function DashboardIcon({ color, focused }: IconProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="3" width="7.5" height="9" rx="2" fill={focused ? color : "none"} stroke={color} strokeWidth={2} />
      <Rect x="13.5" y="3" width="7.5" height="5.5" rx="2" fill={focused ? color : "none"} stroke={color} strokeWidth={2} />
      <Rect x="13.5" y="12" width="7.5" height="9" rx="2" fill={focused ? color : "none"} stroke={color} strokeWidth={2} />
      <Rect x="3" y="15.5" width="7.5" height="5.5" rx="2" fill={focused ? color : "none"} stroke={color} strokeWidth={2} />
    </Svg>
  );
}

function UsageIcon({ color, focused }: IconProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="12" width="4.5" height="9" rx="1.5" fill={focused ? color : "none"} stroke={color} strokeWidth={2} />
      <Rect x="9.75" y="7" width="4.5" height="14" rx="1.5" fill={focused ? color : "none"} stroke={color} strokeWidth={2} />
      <Rect x="16.5" y="3" width="4.5" height="18" rx="1.5" fill={focused ? color : "none"} stroke={color} strokeWidth={2} />
    </Svg>
  );
}

function ReportsIcon({ color, focused }: IconProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 3h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
        fill={focused ? color : "none"}
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M14 3v5h5" stroke={focused ? "#FFFFFF" : color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M8.5 13h7M8.5 17h4.5" stroke={focused ? "#FFFFFF" : color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

function ProfileIcon({ color, focused }: IconProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" fill={focused ? color : "none"} stroke={color} strokeWidth={2} />
      <Path
        d="M4.5 20.5a7.5 7.5 0 0 1 15 0"
        fill={focused ? color : "none"}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

// The bar itself, before anything the phone reserves at the bottom is added to it.
const TAB_BAR_HEIGHT = 62;
const TAB_BAR_PADDING = 6;

export default function TabsLayout() {
  const t = useTheme();
  // app.json sets edgeToEdgeEnabled, so Android draws this app UNDERNEATH the system
  // navigation bar. On a phone with the old three-button navigation - back, home, recents -
  // that bar is a real strip of screen, and a tab bar with a fixed height ends up behind
  // it: the icons are drawn, the labels are clipped, and a tap on Usage or Dashboard goes
  // to the system instead of to the app. A phone using gesture navigation reserves only a
  // few points for the home indicator, which is why this never showed up there.
  //
  // insets.bottom is however much THIS phone is holding back, so the bar grows by exactly
  // that and its contents stay above the line. It is 0 where nothing is reserved, leaving
  // the bar at the height it has always been.
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: t.primary,
        tabBarInactiveTintColor: t.textFaint,
        tabBarStyle: {
          backgroundColor: t.bgElevated,
          borderTopColor: t.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: TAB_BAR_HEIGHT + insets.bottom,
          paddingTop: TAB_BAR_PADDING,
          paddingBottom: TAB_BAR_PADDING + insets.bottom,
        },
        tabBarLabelStyle: { ...typography.label, letterSpacing: 0.2, textTransform: "none" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Usage", tabBarIcon: ({ color, focused }) => <UsageIcon color={String(color)} focused={focused} /> }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{ title: "Dashboard", tabBarIcon: ({ color, focused }) => <DashboardIcon color={String(color)} focused={focused} /> }}
      />
      <Tabs.Screen
        name="reports"
        options={{ title: "Reports", tabBarIcon: ({ color, focused }) => <ReportsIcon color={String(color)} focused={focused} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: "Profile", tabBarIcon: ({ color, focused }) => <ProfileIcon color={String(color)} focused={focused} /> }}
      />
    </Tabs>
  );
}
