import { View, TextInput, Image } from "react-native";
import React from "react";
import { images } from "@/constants";
import { router } from "expo-router";

export default function SearchBar({ onChange }: { onChange?: (query: string) => void }) {
  function handleChange(query: string) {
    router.setParams({ query });
    onChange?.(query);
  }

  return (
    <View>
      <TextInput
        placeholder="Search for any food"
        placeholderTextColor="#8888"
        className="w-full bg-white-100 rounded-full p-5 border border-slate-200"
        onChangeText={handleChange}
      />
      <Image
        source={images.search}
        resizeMode="contain"
        className="size-5 absolute top-1/2 -translate-y-1/2 right-5"
      />
    </View>
  );
}
