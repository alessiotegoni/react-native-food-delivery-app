import { images } from "@/constants";
import { useCartStore } from "@/lib/store/cartStore";
import clsx from "clsx";
import { View, Text, TouchableOpacity, Image } from "react-native";

export default function CartItemsCount({ className }: { className?: string }) {
  const { getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  if (!totalItems) return null;

  return (
    <View
      className={clsx(
        "justify-center items-center bg-primary rounded-full size-6 absolute -top-2 -right-2",
        className
      )}
    >
      <Text className="text-white text-sm">{totalItems}</Text>
    </View>
  );
}
