
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Assignments" }} />
      <Stack.Screen name="list-performance" options={{ title: "List Performance" }} />
      <Stack.Screen name="flexbox-layout" options={{ title: "Flexbox Layout" }} />
      <Stack.Screen name="platform-styling" options={{ title: "Platform Styling" }} />
      <Stack.Screen name="design-tokens" options={{ title: "Design Tokens" }} />
    </Stack>
  );
}
