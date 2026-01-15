import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const onLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Błąd", "Podaj email i hasło");
      return;
    }

    // DEMO AUTH (na zaliczenie wystarczy)
    await AsyncStorage.setItem("token", "demo-token");
    await AsyncStorage.setItem("userEmail", email.trim());

    router.replace("/");
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>Logowanie</Text>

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

      <Pressable style={s.btn} onPress={onLogin}>
        <Text style={s.btnText}>Zaloguj</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/register")}>
        <Text style={s.link}>Nie masz konta? Rejestracja</Text>
      </Pressable>
    </View>
  );
}

const t = await AsyncStorage.getItem("token");
console.log("TOKEN:", t);


const s = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, gap: 12 },
  title: { fontSize: 26, fontWeight: "700", textAlign: "center", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 12, padding: 12 },
  btn: { backgroundColor: "#111", padding: 14, borderRadius: 12, alignItems: "center" },
  btnText: { color: "white", fontWeight: "700" },
  link: { textAlign: "center", marginTop: 6, textDecorationLine: "underline" },
});
