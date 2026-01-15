import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Add() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const router = useRouter();

  const save = () => {
    if (!title.trim()) {
      Alert.alert("Błąd", "Tytuł jest wymagany");
      return;
    }
    Alert.alert("Zapisano", `Tytuł: ${title.trim()}`);
    router.back();
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>Formularz</Text>

      <TextInput style={s.input} placeholder="Tytuł" value={title} onChangeText={setTitle} />
      <TextInput
        style={[s.input, { height: 110 }]}
        placeholder="Opis (opcjonalnie)"
        value={desc}
        onChangeText={setDesc}
        multiline
      />

      <Pressable style={s.btn} onPress={save}>
        <Text style={s.btnText}>Zapisz</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12 },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 12, padding: 12 },
  btn: { backgroundColor: "#111", padding: 14, borderRadius: 12, alignItems: "center" },
  btnText: { color: "white", fontWeight: "700" },
});
