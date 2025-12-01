import { ComponentProps } from "react";
import { TextInput, TouchableOpacity } from "react-native";
import { Models } from "react-native-appwrite";

export interface MenuItem extends Models.DefaultDocument {
  name: string;
  price: number;
  image_url: string;
  description: string;
  calories: number;
  proteins: number;
  rating: number;
  type: string;
}

export interface Category extends Models.DefaultDocument {
  name: string;
  description: string;
}

export interface User extends Models.DefaultDocument {
  name: string;
  email: string;
  imageId: string | null;
}

export interface CartCustomization extends Models.DefaultDocument {
  name: string;
  price: number;
  type: string;
}

export interface CartItemType {
  id: string; // menu item id
  name: string;
  price: number;
  image_url: string;
  quantity: number;
  customizations?: CartCustomization[];
}

export interface CartStore {
  items: CartItemType[];
  addItem: (item: Omit<CartItemType, "quantity">) => void;
  removeItem: (id: string, customizations?: CartCustomization[]) => void;
  increaseQty: (id: string, customizations?: CartCustomization[]) => void;
  decreaseQty: (id: string, customizations?: CartCustomization[]) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: (items?: CartItemType[]) => number;
  getTotalPriceByItemId: (id: string) => number;
  getTotalQuantityByItemId: (id: string) => number;
}

interface TabBarIconProps {
  focused: boolean;
  icon: ImageSourcePropType;
  title: string;
}

interface PaymentInfoStripeProps {
  label: string;
  value: string;
  labelStyle?: string;
  valueStyle?: string;
}

interface CustomButtonProps extends ComponentProps<typeof TouchableOpacity> {
  title?: string;
  leftIcon?: React.ReactNode;
  textClassName?: string;
  isLoading?: boolean;
}

interface CustomHeaderProps {
  title?: string;
}

interface CustomInputProps extends ComponentProps<typeof TextInput> {
  label: string;
}

interface ProfileFieldProps {
  label: string;
  value: string;
  icon: ImageSourcePropType;
}

interface CreateUserPrams {
  email: string;
  password: string;
  name: string;
}

interface SignInParams {
  email: string;
  password: string;
}

interface GetMenuParams {
  category?: string;
  query: string;
}
