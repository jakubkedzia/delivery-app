import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Layout() {
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  const router = useRouter();
  const segments = useSegments();

  // 1) Pobierz token na starcie
  useEffect(() => {
    (async () => {
      const t = await AsyncStorage.getItem("token");
      setToken(t);
      setReady(true);
    })();
  }, []);

  // 2) Pobierz token przy zmianie ekranu (to jest fix)
  useEffect(() => {
    (async () => {
      const t = await AsyncStorage.getItem("token");
      setToken(t);
    })();
  }, [segments]);

  // 3) Ochrona dostępu
  useEffect(() => {
    if (!ready) return;

    const inAuth = segments[0] === "login" || segments[0] === "register";

    if (!token && !inAuth) router.replace("/login");
    if (token && inAuth) router.replace("/");
  }, [ready, token, segments]);

  if (!ready) return null;

  return (
    <Stack screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen name="index" options={{ title: "Panel" }} />
      <Stack.Screen name="add" options={{ title: "Dodaj" }} />
      <Stack.Screen name="login" options={{ title: "Logowanie" }} />
      <Stack.Screen name="register" options={{ title: "Rejestracja" }} />
    </Stack>
  );
}
