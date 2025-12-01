import {
  CartCustomization,
  Category,
  GetMenuParams,
  MenuItem,
} from "@/types";
import { Query } from "react-native-appwrite";
import { databases } from "../client";
import { appwriteConfig } from "../config";

export const getMenu = async ({ category, query }: GetMenuParams) => {
  try {
    const queries: string[] = [];

    if (category) queries.push(Query.equal("category", category));
    if (query) queries.push(Query.search("name", query));

    const menus = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.menuCollectionId,
      queries
    );

    return menus.documents as MenuItem[];
  } catch (e) {
    throw new Error(e as string);
  }
};

export const getMenuItem = async ({ id }: { id: string }) => {
  try {
    const item = await databases.getDocument(
      appwriteConfig.databaseId,
      appwriteConfig.menuCollectionId,
      id
    );

    return item as MenuItem;
  } catch (e) {
    throw new Error(e as string);
  }
};

export const getCategories = async () => {
  try {
    const categories = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.categoriesCollectionId
    );

    return categories.documents as Category[];
  } catch (e) {
    throw new Error(e as string);
  }
};

export const getCustomizations = async () => {
  try {
    const customizations = await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.customizationsCollectionId
    );

    return customizations.documents as CartCustomization[];
  } catch (e) {
    throw new Error(e as string);
  }
};
