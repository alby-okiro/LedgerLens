import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { signInWithEmail, signUpWithEmail } from "../../src/lib/auth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState<"idle" | "signin" | "signup">("idle");

  async function onSignIn() {
    setLoading("signin");
    const { error } = await signInWithEmail(email.trim(), password);
    setLoading("idle");
    if (error) Alert.alert("Sign in failed", error.message);
  }

  async function onSignUp() {
    setLoading("signup");
    const { error } = await signUpWithEmail(email.trim(), password);
    setLoading("idle");
    if (error) Alert.alert("Sign up failed", error.message);
    else Alert.alert("Success", "Check your email if confirmation is enabled.");
  }

  const disabled = !email.trim() || password.length < 6 || loading !== "idle";

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 28, fontWeight: "700" }}>LedgerLens</Text>
      <Text style={{ fontSize: 14, opacity: 0.7 }}>
        Sign in to track spending and scan receipts.
      </Text>

      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 12,
          padding: 12,
        }}
      />

      <TextInput
        placeholder="Password (min 6 chars)"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 12,
          padding: 12,
        }}
      />

      <Pressable
        onPress={onSignIn}
        disabled={disabled}
        style={{
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
          opacity: disabled ? 0.5 : 1,
          borderWidth: 1,
        }}
      >
        <Text style={{ fontWeight: "600" }}>
          {loading === "signin" ? "Signing in..." : "Sign in"}
        </Text>
      </Pressable>

      <Pressable
        onPress={onSignUp}
        disabled={disabled}
        style={{
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
          opacity: disabled ? 0.5 : 1,
          borderWidth: 1,
        }}
      >
        <Text style={{ fontWeight: "600" }}>
          {loading === "signup" ? "Creating account..." : "Create account"}
        </Text>
      </Pressable>
    </View>
  );
}
