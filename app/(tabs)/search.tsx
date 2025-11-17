import CategoriesFilters from "@/components/CategoriesFilters";
import MenuCard from "@/components/MenuCard";
import MenuListHeader from "@/components/MenuListHeader";
import SearchBar from "@/components/SearchBar";
import useMenu from "@/hooks/use-menu";
import clsx from "clsx";
import { FlatList, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function SearchScreen() {
  const { data: menu, refetch, loading } = useMenu();

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <FlatList
          ListHeaderComponent={
            <View>
              <MenuListHeader title="Search" label="Find your Favorite Food" />
              <SearchBar onChange={(query) => refetch({ query })} />
              <CategoriesFilters
                onChange={(categories) => refetch({ categories })}
              />
            </View>
          }
          data={menu}
          keyExtractor={(item) => item.$id}
          numColumns={2}
          columnWrapperClassName="gap-7"
          contentContainerClassName="gap-7 px-5 pb-32"
          ListEmptyComponent={() => !loading && ""}
          keyboardDismissMode="on-drag"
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
