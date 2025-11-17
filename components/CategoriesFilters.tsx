import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import useAppwrite from "@/hooks/use-appwrite";
import { getCategories } from "@/lib/appwrite/api";
import clsx from "clsx";
import { Category } from "@/types";
import { useEffect } from "react";

export default function CategoriesFilters({
  onChange,
}: {
  onChange?: (categories: string[]) => void;
}) {
  const { selectedCategories } = useLocalSearchParams();

  const { data } = useAppwrite({ fn: getCategories });

  function handleSelectCategory(categoryId: string) {
    const newCategories = new Set(selectedCategories);
    const action = newCategories.has(categoryId) ? "delete" : "add";

    newCategories[action](categoryId);
    router.setParams({ selectedCategories: Array.from(newCategories) });

    onChange?.(Array.from(newCategories));
  }

  const allCategory = { $id: "all", name: "All" };
  const categories = [allCategory, ...(data ?? [])] as Pick<
    Category,
    "$id" | "name"
  >[];

  useEffect(() => {
    router.setParams({ selectedCategories: [allCategory.$id] });
  }, []);

  return (
    <ScrollView
      className="my-5"
      contentContainerClassName="gap-2"
      showsHorizontalScrollIndicator={false}
      horizontal
    >
      {categories.map((category) => (
        <CategoryBadge
          key={category.$id}
          category={category}
          onChange={handleSelectCategory}
          isSelected={selectedCategories?.includes(category.$id)}
        />
      ))}
    </ScrollView>
  );
}

function CategoryBadge({
  category,
  onChange,
  isSelected,
}: {
  category: Pick<Category, "$id" | "name">;
  onChange: (categoryId: string) => void;
  isSelected: boolean;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      className={clsx(
        "flex-center rounded-full min-w-[70px] border py-3.5 p-5",
        isSelected ? "bg-primary border-amber-500" : "bg-white border-slate-200"
      )}
      style={
        Platform.OS === "android" && { elevation: 5, shadowColor: "#878787" }
      }
      onPress={() => onChange(category.$id)}
    >
      <Text className={isSelected ? "text-white" : "text-gray-100"}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );
}
