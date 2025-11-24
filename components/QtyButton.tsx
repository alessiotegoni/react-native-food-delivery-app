import { TouchableOpacity, Image } from "react-native";
import React, { useEffect } from "react";
import { CartCustomization, CartItemType } from "@/types";
import { images } from "@/constants";
import { useCartStore } from "@/lib/store/cartStore";
import clsx from "clsx";

interface QtyButtonProps {
  type: "increase" | "decrease";
  onQtyChange?: () => number;
  itemId: string;
  itemCustomizations: CartCustomization[];
  className?: string;
}

export default function QtyButton({
  type,
  onQtyChange,
  itemId,
  itemCustomizations,
  className,
}: QtyButtonProps) {
  const { increaseQty, decreaseQty, removeItem, getTotalQuantityByItemId } =
    useCartStore();

  const quantity = getTotalQuantityByItemId(itemId);

  function handleQtyChange() {
    const quantity = onQtyChange?.();
    if (Number.isInteger(quantity) && quantity === 0) return;

    const action = type === "increase" ? increaseQty : decreaseQty;
    action(itemId, itemCustomizations);
  }

  useEffect(() => {
    if (quantity === 0) removeItem(itemId, itemCustomizations);
  }, [quantity]);

  const image = type === "increase" ? "plus" : "minus";

  return (
    <TouchableOpacity
      className={clsx(
        "bg-primary/20 border border-primary/30 rounded-full flex-center p-2",
        className
      )}
      onPress={handleQtyChange}
    >
      <Image source={images[image]} resizeMode="contain" className="size-5" />
    </TouchableOpacity>
  );
}
