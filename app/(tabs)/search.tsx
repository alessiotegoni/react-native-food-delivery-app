import MenuListHeader from "@/components/MenuListHeader";
import { CATEGORIES, images } from "@/constants";
import useAppwrite from "@/hooks/use-appwrite";
import { getCategories, getMenu } from "@/lib/appwrite/api";
import { Category, MenuItem } from "@/types";
import clsx from "clsx";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function SearchScreen() {
  const { query, selectedCategories } = useLocalSearchParams<{
    query: string;
    selectedCategories: string[];
  }>();

  const {
    data: menu,
    refetch,
    loading,
  } = useAppwrite({
    fn: getMenu,
    params: { categories: selectedCategories, query, limit: 6 },
  });

  const { data: categories } = useAppwrite({ fn: getCategories });

  function handleSelectCategory(categoryId: string) {
    const newCategories = new Set(selectedCategories);
    const action = newCategories.has(categoryId) ? "delete" : "add";

    newCategories[action](categoryId);
    router.setParams({ selectedCategories: Array.from(newCategories) });
  }

  function handleSetMenu() {}

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <FlatList
          ListHeaderComponent={
            <View>
              <MenuListHeader title="Search" label="Find your Favorite Food" />
              <View className="relative">
                <TextInput
                  placeholder="Search for any food"
                  placeholderTextColor="#8888"
                  className="w-full bg-white-100 rounded-full p-5 border border-slate-200"
                />
                <Image
                  source={images.search}
                  resizeMode="contain"
                  className="size-5 absolute top-1/2 -translate-y-1/2 right-5"
                />
              </View>
              <View className="px-5">
                <ScrollView
                  className="my-5"
                  contentContainerClassName="w-full flex-row gap-4"
                >
                  {categories?.map((category) => (
                    <TouchableOpacity
                      key={category.id}
                      className={clsx(
                        "flex-center rounded-full h-11 px-2",
                        selectedCategories?.includes(category.$id)
                          ? "bg-primary"
                          : "bg-white-100"
                      )}
                      onPress={() => handleSelectCategory(category.$id)}
                    >
                      <Text
                        className={
                          selectedCategories?.includes(category.$id)
                            ? "text-white"
                            : "text-gray-100"
                        }
                      >
                        {category.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>
          }
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
