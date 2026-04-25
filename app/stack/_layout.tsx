import { Stack } from "expo-router";

export default function StackScreenLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1ef4d0",
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Stack's Home" }} />
    </Stack>
  );
}
