import { useLocalSearchParams } from "expo-router";
import useAppwrite from "./use-appwrite";
import { getMenu } from "@/lib/appwrite/api";
import { useEffect } from "react";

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
    menu.refetch({ query, category })
  }, [query, category]);

  return menu
}
