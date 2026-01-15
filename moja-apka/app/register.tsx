import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const router = useRouter();

  const onRegister = () => {
    if (!email.trim() || !password || !confirm) {
      Alert.alert("Błąd", "Uzupełnij wszystkie pola");
      return;
    }
    if (password !== confirm) {
      Alert.alert("Błąd", "Hasła nie są takie same");
      return;
    }

    Alert.alert("OK", "Konto utworzone");
    router.replace("/login");
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>Rejestracja</Text>

      <TextInput
        style={s.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={s.input}
        placeholder="Hasło"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={s.input}
        placeholder="Powtórz hasło"
        secureTextEntry
        value={confirm}
        onChangeText={setConfirm}
      />

      <Pressable style={s.btn} onPress={onRegister}>
        <Text style={s.btnText}>Zarejestruj</Text>
      </Pressable>

      <Pressable onPress={() => router.back()}>
        <Text style={s.link}>Powrót</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, gap: 12 },
  title: { fontSize: 26, fontWeight: "700", textAlign: "center", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 12, padding: 12 },
  btn: { backgroundColor: "#111", padding: 14, borderRadius: 12, alignItems: "center" },
  btnText: { color: "white", fontWeight: "700" },
  link: { textAlign: "center", marginTop: 6, textDecorationLine: "underline" },
});
