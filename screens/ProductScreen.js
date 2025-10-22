import React, { useContext, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  FlatList,
} from "react-native";
import { ShopContext } from "../context/ShopContext";

export default function ProductScreen({ route }) {
  const { item } = route.params;
  const { addToCart, reviews, addReview } = useContext(ShopContext);
  const [text, setText] = useState("");

  const handleAdd = () => {
    addToCart(item);
    Alert.alert("✅ Добавлено", `${item.title} добавлен в корзину`);
  };

  const handleAddReview = () => {
    addReview(item.id, text);
    setText("");
  };

  const productReviews = reviews[item.id] || [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <FlatList
        data={productReviews}
        keyExtractor={(_, index) => index.toString()}
        ListHeaderComponent={
          <>
            <Image
              source={{ uri: item?.images?.[0] }}
              style={{
                width: "100%",
                height: 300,
                borderRadius: 10,
                backgroundColor: "#eee",
                marginBottom: 20,
              }}
            />
            <Text style={{ fontSize: 22, fontWeight: "bold" }}>{item.title}</Text>
            <Text style={{ fontSize: 18, color: "#4f46e5", marginVertical: 6 }}>
              {item.price}$
            </Text>
            <Text style={{ color: "#555", marginBottom: 10 }}>{item.description}</Text>

            <TouchableOpacity
              onPress={handleAdd}
              style={{
                backgroundColor: "#4f46e5",
                padding: 14,
                borderRadius: 10,
                marginBottom: 20,
              }}
            >
              <Text
                style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}
              >
                Добавить в корзину
              </Text>
            </TouchableOpacity>

            <Text
              style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}
            >
              Отзывы:
            </Text>

            {productReviews.length === 0 && (
              <Text style={{ color: "#777", marginBottom: 10 }}>
                Пока нет отзывов
              </Text>
            )}
          </>
        }
        renderItem={({ item }) => (
          <Text style={{ marginBottom: 6, color: "#333" }}>• {item}</Text>
        )}
        ListFooterComponent={
          <View style={{ marginTop: 20, paddingBottom: 20 }}>
            <TextInput
              placeholder="Написать отзыв..."
              value={text}
              onChangeText={setText}
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
              }}
            />
            <TouchableOpacity
              onPress={handleAddReview}
              style={{
                backgroundColor: "#4f46e5",
                padding: 12,
                borderRadius: 10,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: "600",
                }}
              >
                Отправить отзыв
              </Text>
            </TouchableOpacity>
          </View>
        }
        contentContainerStyle={{ padding: 16 }}
      />
    </SafeAreaView>
  );
}
