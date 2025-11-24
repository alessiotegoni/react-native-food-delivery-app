import { images } from "@/constants";
import { useCartStore } from "@/lib/store/cartStore";
import { CartCustomization, MenuItem } from "@/types";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface AddToCartButtonProps {
  item: MenuItem;
  itemCustomizations: CartCustomization[];
}

export default function AddToCartButton({
  item,
  itemCustomizations,
}: AddToCartButtonProps) {
  const { items, getTotalQuantityByItemId, getTotalPriceByItemId, addItem } =
    useCartStore();

    console.log(items);
    

  const totalQuantity = getTotalQuantityByItemId(item.id);
  const totalPrice = getTotalPriceByItemId(item.id);

  function handleAddItem() {
    addItem({
      id: item.$id,
      ...item,
      customizations: itemCustomizations,
    });
  }

  return (
    <View className="p-5 my-10">
      <View className="flex-row flex-between gap-2 p-4 rounded-3xl bg-white">
        <View className="flex-row flex-center gap-5">
          <TouchableOpacity className="bg-primary/20 border border-primary/30 rounded-full flex-center p-2">
            <Image
              source={images.minus}
              resizeMode="contain"
              className="size-5"
            />
          </TouchableOpacity>
          <Text className="base-bold text-3xl">{totalQuantity}</Text>
          <TouchableOpacity className="bg-primary/20 border border-primary/30 rounded-full flex-center p-2">
            <Image
              source={images.plus}
              resizeMode="contain"
              className="size-5"
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          className="py-4 px-7 bg-primary rounded-full flex-row flex-center gap-3"
          onPress={handleAddItem}
        >
          <Image source={images.bag} className="size-5" />
          <Text className="text-white base-bold">
            Add to cart (${totalPrice})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
