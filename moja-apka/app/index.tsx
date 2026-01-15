import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const e = await AsyncStorage.getItem("userEmail");
      setEmail(e);
    })();
  }, []);

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("userEmail");
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Panel użytkownika</Text>
      <Text style={styles.sub}>Zalogowany jako: {email ?? "—"}</Text>

      <Pressable style={styles.btn} onPress={() => router.push("/add")}>
        <Text style={styles.btnText}>Dodaj dane</Text>
      </Pressable>

      <Pressable style={[styles.btn, styles.btnGhost]} onPress={logout}>
        <Text style={[styles.btnText, styles.btnGhostText]}>Wyloguj</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
  },
  sub: {
    marginBottom: 10,
  },
  btn: {
    backgroundColor: "#111",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    minWidth: 220,
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "700",
  },
  btnGhost: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#111",
  },
  btnGhostText: {
    color: "#111",
  },
});
