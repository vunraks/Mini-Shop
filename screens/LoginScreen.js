// screens/LoginScreen.js
import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import ScreenContainer from "../components/ScreenContainer";
import { ShopContext } from "../context/ShopContext";

export default function LoginScreen({ navigation }) {
  const [name, setName] = useState("");
  const { setUser } = useContext(ShopContext);

  const handleLogin = () => {
    if (!name.trim()) {
      Alert.alert("Ошибка", "Введите имя");
      return;
    }
    setUser({ name: name.trim() });
    Alert.alert("Успешно", `Вход выполнен как ${name.trim()}`);
    navigation.navigate("Профиль"); // переключимся на вкладку профиль
  };

  return (
    <ScreenContainer scrollable={false}>
      <Text style={styles.title}>🔑 Вход</Text>
      <TextInput
        placeholder="Введите имя"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <Button title="Войти" onPress={handleLogin} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
});
