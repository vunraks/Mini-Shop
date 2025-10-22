import { View, Text, FlatList, Image, TouchableOpacity, SafeAreaView } from "react-native";
import { useEffect, useState } from "react";

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.error("API Error:", err));
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f8f8" }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>🛍️ MiniShop</Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Product", { item })}
            style={{
              flexDirection: "row",
              backgroundColor: "#fff",
              marginBottom: 10,
              borderRadius: 10,
              padding: 10,
              elevation: 2,
            }}
          >
            <Image
              source={{ uri: item.thumbnail }}
              style={{
                width: 70,
                height: 70,
                borderRadius: 8,
                marginRight: 10,
                backgroundColor: "#eee",
              }}
            />
            <View style={{ flex: 1 }}>
              <Text numberOfLines={1} style={{ fontWeight: "bold", fontSize: 16 }}>
                {item.title}
              </Text>
              <Text style={{ color: "#555", marginTop: 4 }}>{item.price}$</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
