import { Text, TouchableOpacity, Image, Platform } from "react-native";
import React from "react";
import { MenuItem } from "@/types";
import { useCartStore } from "@/lib/store/cartStore";
import { Link, router } from "expo-router";

export default function MenuCard({
  $id: id,
  name,
  price,
  image_url,
}: MenuItem) {
  const { addItem } = useCartStore();

  return (
    <Link href={{ pathname: "/item/[id]", params: { id } }} asChild>
      <TouchableOpacity
        className="menu-card"
        style={
          Platform.OS === "android" && { elevation: 10, shadowColor: "#878787" }
        }
        activeOpacity={0.6}
      >
        <Image
          source={{ uri: image_url }}
          className="size-32 absolute -top-10"
          resizeMode="contain"
        />
        <Text
          className="text-center base-bold text-dark-100 mb-2"
          numberOfLines={1}
        >
          {name}
        </Text>
        <Text className="body-regular text-gray-200 mb-4">From ${price}</Text>
        <TouchableOpacity
          onPress={() => addItem({ id, name, price, image_url })}
        >
          <Text className="paragraph-bold text-primary">Add to Cart +</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </Link>
  );
}
