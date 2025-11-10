import CategoriesFilters from "@/components/CategoriesFilters";
import MenuCard from "@/components/MenuCard";
import MenuListHeader from "@/components/MenuListHeader";
import SearchBar from "@/components/SearchBar";
import { images } from "@/constants";
import useAppwrite from "@/hooks/use-appwrite";
import { getCategories, getMenu } from "@/lib/appwrite/api";
import clsx from "clsx";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { FlatList, Image, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function SearchScreen() {
  const { query, selectedCategories } = useLocalSearchParams<{
    query: string;
    selectedCategories: string[];
  }>();

  const { data: categories } = useAppwrite({ fn: getCategories });

  const {
    data: menu,
    refetch,
    loading,
  } = useAppwrite({
    fn: getMenu,
    params: {
      categories: selectedCategories ?? [
        ...(categories ? [categories[0].$id] : []),
      ],
      query,
      limit: 6,
    },
  });

  // useEffect(() => {
  //   refetch();
  // }, [query, selectedCategories]);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <FlatList
          ListHeaderComponent={
            <View>
              <MenuListHeader title="Search" label="Find your Favorite Food" />
              <SearchBar />
              <CategoriesFilters />
            </View>
          }
          data={menu}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperClassName="gap-7"
          contentContainerClassName="gap-7 px-5 pb-32"
          ListEmptyComponent={() => !loading && ""}
          renderItem={({ item, index }) => {
            const isFirstRightColItem = index % 2 === 0;
            return (
              <View
                className={clsx(
                  "flex-1",
                  !isFirstRightColItem ? "mt-10" : "mt-0"
                )}
              >
                <MenuCard {...item} />
              </View>
            );
          }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
