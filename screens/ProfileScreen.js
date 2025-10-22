import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ShopContext } from "../context/ShopContext";

const { width } = Dimensions.get("window");

export default function ProfileScreen() {
  const { user, setUser } = useContext(ShopContext);

  const handleLogin = () => {
    // создаём фейкового пользователя
    const fakeUser = {
      name: "Иван Петров",
      email: "ivan@example.com",
      avatar: "https://cdn-icons-png.flaticon.com/512/147/147144.png",
    };
    setUser(fakeUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={{
          uri: user?.avatar || "https://cdn-icons-png.flaticon.com/512/147/147142.png",
        }}
        style={styles.avatar}
      />

      {user ? (
        <>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Выйти</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.name}>Гость MiniShop</Text>
          <Text style={styles.email}>Вы не вошли в систему</Text>

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginText}>Войти в систему</Text>
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
  },
  avatar: {
    width: width * 0.35,
    height: width * 0.35,
    borderRadius: 100,
    marginBottom: 20,
  },
  name: {
    fontSize: width * 0.06,
    fontWeight: "600",
    color: "#111",
  },
  email: {
    fontSize: width * 0.045,
    color: "#666",
    marginTop: 5,
  },
  loginBtn: {
    backgroundColor: "#2E7D32",
    marginTop: 30,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  loginText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  logoutBtn: {
    backgroundColor: "#E53935",
    marginTop: 30,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
