import { Stack } from "expo-router";
import { LogBox, StatusBar } from "react-native";
LogBox.ignoreAllLogs(true);
export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tab)/" />

        <Stack.Screen name="+not-found" options={{ headerTitle: "NotFound" }} />
      </Stack>
    </>
  );
}
