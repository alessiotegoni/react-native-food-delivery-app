import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { images } from "@/constants";
import CartButton from "./CartButton";

interface MenuListHeaderProps {
  title: string;
  label: string;
}

export default function MenuListHeader({ title, label }: MenuListHeaderProps) {
  return (
    <View className="flex-between flex-row w-full my-5 px-5">
      <View className="flex-start">
        <Text className="small-bold text-primary uppercase">{title}</Text>
        <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
          <Text className="paragraph-bold text-dark-100">{label}</Text>
          <Image
            source={images.arrowDown}
            className="size-3"
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <CartButton />
    </View>
  );
}
