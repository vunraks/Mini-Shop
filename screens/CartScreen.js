import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { Button } from "react-native-paper";
import ScreenContainer from "../components/ScreenContainer";
import { ShopContext } from "../context/ShopContext";

export default function CartScreen({ navigation }) {
  const { cart, removeFromCart, clearCart } = useContext(ShopContext);
  const { width } = useWindowDimensions();

  const total = cart.reduce((s, p) => s + Number(p.price || 0), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert("Корзина пустая", "Добавьте товары перед оформлением.");
      return;
    }
    Alert.alert("Спасибо!", `Покупка оформлена.\nСумма: ${total}$`);
    clearCart();
    navigation.navigate("Главная");
  };

  return (
    <ScreenContainer scrollable={false}>
      <Text style={styles.title}>🛒 Корзина</Text>

      {cart.length === 0 ? (
        <Text style={styles.emptyText}>Ваша корзина пуста 😔</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(i) => i.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.itemRow}>
                <Image
                  source={{ uri: item.thumbnail }}
                  style={[styles.thumb, { width: width * 0.18, height: width * 0.18 }]}
                />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemPrice}>{item.price}$</Text>
                </View>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => removeFromCart(item.id)}
                >
                  <Text style={styles.removeText}>✖</Text>
                </TouchableOpacity>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 100 }}
          />

          <View style={styles.footer}>
            <Text style={styles.totalText}>Итого: {total}$</Text>
            <Button
              mode="contained"
              onPress={handleCheckout}
              buttonColor="#007AFF"
              textColor="#fff"
              style={styles.checkoutBtn}
            >
              Оформить покупку
            </Button>
          </View>
        </>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
    color: "#222",
  },
  emptyText: {
    marginTop: 40,
    fontSize: 16,
    color: "#777",
    textAlign: "center",
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  thumb: {
    borderRadius: 10,
  },
  itemTitle: {
    fontWeight: "600",
    fontSize: 16,
    color: "#333",
  },
  itemPrice: {
    color: "#007AFF",
    fontWeight: "600",
    marginTop: 6,
    fontSize: 15,
  },
  removeBtn: {
    backgroundColor: "#ffe5e5",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  removeText: {
    color: "#ff3b30",
    fontWeight: "700",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 10,
  },
  totalText: {
    fontWeight: "700",
    fontSize: 18,
    marginBottom: 10,
    color: "#111",
  },
  checkoutBtn: {
    width: "90%",
    borderRadius: 12,
    paddingVertical: 4,
  },
});
