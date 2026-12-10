
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";

import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { useRouter } from "expo-router";

const categories = [
  "All",
  "Starters",
  "Burgers",
  "Mains",
  "Desserts",
  "Beverages",
];

const popularMeals = [
  {
    id: 1,
    name: "Classic Beef Burger",
    description: "Juicy beef patty with fresh vegetables",
    price: 85,
    category: "Burgers",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
  {
    id: 2,
    name: "Chicken Pizza",
    description: "Delicious chicken pizza with cheese",
    price: 120,
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    id: 3,
    name: "Chocolate Dessert",
    description: "Rich chocolate dessert",
    price: 55,
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
  },
];

export default function Home() {
  const router = useRouter();

  const user = useSelector((state: RootState) => state.auth.user);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredMeals = popularMeals.filter((meal) => {
    const matchesCategory =
      selectedCategory === "All" ||
      meal.category === selectedCategory;

    const matchesSearch = meal.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>Foodie.</Text>
          <Text style={styles.tagline}>Delicious food, made easy.</Text>
        </View>

        {/* <TouchableOpacity
          style={styles.cartButton}
          onPress={() => router.push("/cart")}
        >
          <Text style={styles.cartIcon}>🛒</Text>
        </TouchableOpacity> */}
      </View>

      {/* Welcome */}
      <View style={styles.welcomeSection}>
        <Text style={styles.greeting}>
          Hello, {user?.name || "Food Lover"}!
        </Text>

        <Text style={styles.welcomeText}>
          What would you like to eat today?
        </Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search for delicious food..."
          placeholderTextColor="#A18D86"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.activeCategory,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    styles.activeCategoryText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Popular Meals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Meals</Text>

        {filteredMeals.map((meal) => (
          <TouchableOpacity
            key={meal.id}
            style={styles.mealCard}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: meal.image }}
              style={styles.mealImage}
            />

            <View style={styles.mealDetails}>
              <Text style={styles.mealName}>{meal.name}</Text>

              <Text style={styles.mealDescription}>
                {meal.description}
              </Text>

              <Text style={styles.mealPrice}>
                R {meal.price.toFixed(2)}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {filteredMeals.length === 0 && (
          <Text style={styles.emptyText}>
            No meals found.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 60,
  },
  logo: {
    fontSize: 27,
    fontWeight: "800",
    color: "#472D2D",
  },
  tagline: {
    fontSize: 12,
    color: "#88736D",
    marginTop: 3,
  },
  cartButton: {
    width: 48,
    height: 48,
    backgroundColor: "#F8E5DC",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  cartIcon: {
    fontSize: 22,
  },
  welcomeSection: {
    paddingHorizontal: 22,
    marginTop: 35,
  },
  greeting: {
    fontSize: 25,
    fontWeight: "800",
    color: "#472D2D",
  },
  welcomeText: {
    fontSize: 15,
    color: "#88736D",
    marginTop: 8,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 22,
    marginTop: 25,
    height: 54,
    borderRadius: 15,
    paddingHorizontal: 15,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#472D2D",
  },
  section: {
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#472D2D",
    paddingHorizontal: 22,
    marginBottom: 16,
  },
  categoryList: {
    paddingHorizontal: 22,
    gap: 10,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: "#F8E5DC",
  },
  activeCategory: {
    backgroundColor: "#D96C55",
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#765D55",
  },
  activeCategoryText: {
    color: "#FFFFFF",
  },
  mealCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 22,
    marginBottom: 15,
    borderRadius: 18,
    padding: 12,
    alignItems: "center",
  },
  mealImage: {
    width: 105,
    height: 105,
    borderRadius: 14,
  },
  mealDetails: {
    flex: 1,
    marginLeft: 14,
  },
  mealName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#472D2D",
  },
  mealDescription: {
    fontSize: 12,
    color: "#88736D",
    marginTop: 6,
    lineHeight: 18,
  },
  mealPrice: {
    fontSize: 15,
    fontWeight: "800",
    color: "#D96C55",
    marginTop: 9,
  },
  emptyText: {
    textAlign: "center",
    color: "#88736D",
    padding: 25,
  },
});
