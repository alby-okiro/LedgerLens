import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { supabase } from "../src/lib/supabase";

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSignedIn(!!data.session);
      setReady(true);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session);
      setReady(true);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  if (!ready) {
    // Keep it simple for now; we’ll add a nicer splash later
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* If signed in, show tabs. If not, show auth. */}
      <Stack.Screen name="(tabs)" redirect={!signedIn} />
      <Stack.Screen name="(auth)" redirect={signedIn} />
    </Stack>
  );
}
