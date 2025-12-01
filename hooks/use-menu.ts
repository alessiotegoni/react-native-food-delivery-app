import { getMenu } from "@/lib/appwrite/api/menu";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import useAppwrite from "./use-appwrite";

export default function useMenu() {
  const { query, category } = useLocalSearchParams<{
    query: string;
    category: string;
  }>();

  const menu = useAppwrite({
    fn: getMenu,
    params: {
      category,
      query,
      limit: 6,
    },
  });

  useEffect(() => {
    menu.refetch({ query, category });
  }, [query, category]);

  return menu;
}
