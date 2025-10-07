import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
    <Stack.Screen
      name="settings"
      options={{
        headerShown: false,
      }}
    />
    <Stack.Screen
      name="play"
      options={{
        headerShown: false,
      }}
    />
    <Stack.Screen
      name="customList"
      options={{
        headerShown: false,
      }}
    />
    </Stack>;
}
