import { Pressable, Text, View } from "react-native";
import { signOut } from "../../src/lib/auth";
import { supabase } from "../../src/lib/supabase";

export default function HomeScreen() {
  const userEmail = supabase.auth.getUser
    ? undefined
    : undefined; 

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "700" }}>Home</Text>
      <Text style={{ opacity: 0.7 }}>
        You’re signed in. Next: add “Transactions” + “Scan Receipt”.
      </Text>

      <Pressable
        onPress={signOut}
        style={{
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
          borderWidth: 1,
        }}
      >
        <Text style={{ fontWeight: "600" }}>Sign out</Text>
      </Pressable>
    </View>
  );
}
