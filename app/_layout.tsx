import InitialLayout from '@/components/InitialLayout';
import { ClerkLoaded, ClerkProvider, useAuth } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { ConvexReactClient } from 'convex/react';
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!,{
//     unsavedChangesWarning: false,
// });
const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL as string);

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache}>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
      <ClerkLoaded>
      <SafeAreaProvider>
        <SafeAreaView style={{flex:1,backgroundColor:'white'}}>
        <InitialLayout/>
        </SafeAreaView>
      </SafeAreaProvider>
      </ClerkLoaded>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  )
}
