import AddToCartButton from "@/components/AddToCartButton";
import CustomizationsList from "@/components/CustomizationsList";
import SearchHeader from "@/components/SearchHeader";
import { images } from "@/constants";
import useAppwrite from "@/hooks/use-appwrite";
import { getCustomizations, getMenuItem } from "@/lib/appwrite/api";
import { CartCustomization } from "@/types";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ItemDetailsScreen() {
  const { id } = useLocalSearchParams();

  const [itemCustomizations, setItemCustomizations] = useState<
    CartCustomization[]
  >([]);

  const { data: item } = useAppwrite({
    fn: getMenuItem,
    params: { id: id as string },
  });

  const { data: customizations } = useAppwrite({
    fn: getCustomizations,
  });

  const groupedCustomizations = groupCustomizationsByType(customizations ?? []);

  return (
    <SafeAreaView>
      <SearchHeader />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row my-5 pl-5">
          <View>
            <Text className="h1-bold" numberOfLines={1}>
              {item?.name}
            </Text>
            <Text className="h3-bold text-dark-100/40">Burger</Text>
            <View className="flex-row my-5 items-center">
              {Array.from({ length: 5 }, (_, i) => (
                <View key={i}>
                  <Image source={images.star} className="size-7" />
                </View>
              ))}
              <Text className="text-dark-100/40 text-xl ml-2">
                {item?.rating}/5
              </Text>
            </View>
            <View className="flex-row items-center">
              <Image
                source={images.dollar}
                resizeMode="contain"
                className="size-10"
              />
              <Text className="h3-bold text-2xl">{item?.price}</Text>
            </View>
            <View className="mt-3">
              <View className="flex-row gap-12">
                <View>
                  <Text className="paragraph-medium text-dark-100/60">
                    Calories
                  </Text>
                  <Text className="base-bold">{item?.calories} Cal</Text>
                </View>
                <View>
                  <Text className="paragraph-medium text-dark-100/60">
                    Proteins
                  </Text>
                  <Text className="base-bold">{item?.proteins}g</Text>
                </View>
              </View>
              <View className="mt-6">
                <Text className="paragraph-medium text-dark-100/60">
                  Bun Type
                </Text>
                <Text className="base-bold">{item?.type ?? "Whole Wheat"}</Text>
              </View>
            </View>
          </View>
          <Image
            source={{ uri: item?.image_url }}
            resizeMode="contain"
            className="size-64 -ml-12"
          />
        </View>
        <View className="p-5">
          <View className="flex-row flex-between bg-primary/10 border border-primary/20 gap-5 rounded-full p-3 pr-4">
            <View className="flex-row flex-center">
              <Image
                source={images.dollar}
                resizeMode="contain"
                className="size-8"
              />
              <Text className="base-bold text-2xl">Free Delivery</Text>
            </View>
            <View className="flex-row flex-center gap-2">
              <Image
                source={images.clock}
                resizeMode="contain"
                className="size-5"
              />
              <Text className="base-bold text-2xl">20 - 30 mins</Text>
            </View>
            <View className="flex-row flex-center gap-1">
              <Image
                source={images.star}
                resizeMode="contain"
                className="size-7"
              />
              <Text className="base-bold text-2xl">4.5</Text>
            </View>
          </View>
        </View>
        <Text className="p-5 pt-3 base-semibold text-dark-100/60">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae
          possimus laboriosam reprehenderit molestiae maxime placeat accusamus,
          eum dolores nihil quos deserunt corrupti commodi ducimus voluptate
          laudantium quia! Et, ratione sunt.
        </Text>
        <View>
          {Object.entries(groupedCustomizations).map(
            ([type, customizations]) => (
              <CustomizationsList
                key={type}
                title={type}
                data={customizations ?? []}
                itemCustomizations={itemCustomizations}
                onCustomizationChange={setItemCustomizations}
              />
            )
          )}
        </View>
        {item && (
          <AddToCartButton
            item={item}
            itemCustomizations={itemCustomizations}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function groupCustomizationsByType(
  customizations: CartCustomization[]
): Record<string, CartCustomization[]> {
  return customizations.reduce(
    (acc: Record<string, CartCustomization[]>, item: CartCustomization) => {
      if (!acc[item.type]) {
        acc[item.type] = [];
      }
      acc[item.type].push(item);
      return acc;
    },
    {}
  );
}
