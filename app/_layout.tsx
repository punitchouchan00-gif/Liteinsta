import { ClerkProvider } from "@clerk/expo";
import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { tokenCache } from '@clerk/expo/token-cache'


const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error(process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY
    ? "Missing EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY environment variable"
    : "EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY is empty");
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: "#1f1f1b" }}
        edges={["top", "left", "right"]}
      >
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
          <Stack>
            <Stack.Screen
              name="(tabs)"
              options={{
                headerShown: false,
              }}
            />
          </Stack>
        </ClerkProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
