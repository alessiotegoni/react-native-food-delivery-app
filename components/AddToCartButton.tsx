import { images } from "@/constants";
import { useCartStore } from "@/lib/store/cartStore";
import { CartCustomization, MenuItem } from "@/types";
import { Image, Text, TouchableOpacity, View } from "react-native";
import QtyButton from "./QtyButton";

interface AddToCartButtonProps {
  item: MenuItem;
  itemCustomizations: CartCustomization[];
}

export default function AddToCartButton({
  item,
  itemCustomizations,
}: AddToCartButtonProps) {
  const {
    items,
    getTotalQuantityByItemId,
    getTotalPriceByItemId,
    addItem,
    increaseQty,
    decreaseQty,
  } = useCartStore();

  const totalQuantity = getTotalQuantityByItemId(item.$id);
  const totalPrice = getTotalPriceByItemId(item.$id);

  function handleAddItem() {
    addItem({
      id: item.$id,
      ...item,
      customizations: itemCustomizations,
    });
  }

  function handleIncreaseQty() {
    if (totalQuantity === 0) {
      handleAddItem();
      return;
    }

    increaseQty(item.$id, itemCustomizations);
  }

  return (
    <View className="p-5 my-10">
      <View className="flex-row flex-between gap-2 p-4 rounded-3xl bg-white">
        <View className="flex-row flex-center gap-5">
          <QtyButton
            type="decrease"
            itemId={item.$id}
            itemCustomizations={itemCustomizations}
          />
          <Text className="base-bold !text-2xl">{totalQuantity}</Text>
          <QtyButton
            type="increase"
            itemId={item.$id}
            itemCustomizations={itemCustomizations}
            onQtyChange={() => {
              if (totalQuantity === 0) {
                handleAddItem();
              }

              return totalQuantity;
            }}
          />
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          className="py-3.5 px-5 bg-primary rounded-full flex-row flex-center gap-3"
          onPress={handleAddItem}
        >
          <Image source={images.bag} className="size-5" />
          <Text className="text-white base-bold">
            Add to cart (${totalPrice.toFixed(2)})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
