import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { images } from "@/constants";
import { Link, router } from "expo-router";

export default function SearchHeader({ title }: { title?: string }) {
  return (
    <View className="flex-between flex-row w-full my-5 px-5">
      <TouchableOpacity onPress={() => router.back()}>
        <Image
          source={images.arrowBack}
          className="size-6"
          resizeMode="contain"
        />
      </TouchableOpacity>
      {title && <Text className="paragraph-bold text-dark-100">{title}</Text>}

      <Link href="/(tabs)/search" asChild>
        <TouchableOpacity>
          <Image
            source={images.search}
            className="size-6"
            resizeMode="contain"
            tintColor="#000"
          />
        </TouchableOpacity>
      </Link>
    </View>
  );
}
