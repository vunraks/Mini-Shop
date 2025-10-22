// components/ScreenContainer.js
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet } from "react-native";

/**
 * Универсальная обёртка:
 * - по умолчанию скроллируется
 * - учитывает SafeArea
 * - применяет отступы/фон, адаптированные к большим экранам
 */
export default function ScreenContainer({ children, scrollable = true, style }) {
  const Wrapper = scrollable ? ScrollView : SafeAreaView;

  return (
    <SafeAreaView style={[styles.safeArea, style]}>
      <Wrapper contentContainerStyle={scrollable ? styles.content : null} style={{ flex: 1 }}>
        {children}
      </Wrapper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f7f7f8",
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40, // запас под таб-бар
  },
});
