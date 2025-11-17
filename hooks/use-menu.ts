import { useLocalSearchParams } from "expo-router";
import useAppwrite from "./use-appwrite";
import { getMenu } from "@/lib/appwrite/api";

export default function useMenu() {
  const { query, selectedCategories } = useLocalSearchParams<{
    query: string;
    selectedCategories: string[];
  }>();

  const selected = new Set(selectedCategories);
  selected.delete("all");

  const params = {
    categories: Array.from(selected),
    query,
    limit: 6,
  };

  return useAppwrite({
    fn: getMenu,
    params,
  });
}
