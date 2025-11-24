import SearchHeader from "@/components/SearchHeader";
import { useCartStore } from "@/lib/store/cartStore";
import { CartItemType } from "@/types";
import { View, Text, TouchableOpacity, Image, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Checkbox } from "expo-checkbox";
import { useState } from "react";
import QtyButton from "@/components/QtyButton";
import { images } from "@/constants";
import { Link } from "expo-router";

export default function CartScreen() {
  const { items, getTotalPrice } = useCartStore();

  const totalPrice = getTotalPrice();

  return (
    <SafeAreaView>
      <SearchHeader />
      <FlatList
        className="p-5"
        ListHeaderComponent={
          <View className="flex-between flex-row items-center">
            <View className="flex-start">
              <Text className="small-bold text-primary uppercase">
                Delivery location
              </Text>
              <Text className="paragraph-bold text-dark-100">Home</Text>
            </View>
            <TouchableOpacity className="border border-primary text-primary rounded-full py-3 px-4">
              <Text className="text-primary base-bold">Change Location</Text>
            </TouchableOpacity>
          </View>
        }
        ListFooterComponent={
          <View className="mt-5 mb-48">
            <View className="border border-slate-200 p-4 rounded-xl">
              <Text className="h3-bold">Payment Summary</Text>
              <View className="flex-between flex-row first:mt-4 mb-4">
                <Text className="paragraph-bold !text-lg text-gray-100">
                  Home
                </Text>
                <Text className="base-bold !text-xl text-dark-100">
                  ${totalPrice}
                </Text>
              </View>
              <View className="flex-between flex-row mb-4">
                <Text className="paragraph-bold !text-lg text-gray-100">
                  Delivery Fee
                </Text>
                <Text className="base-bold !text-xl text-dark-100">Free </Text>
              </View>
              <View className="flex-between flex-row mb-4">
                <Text className="paragraph-bold !text-lg text-gray-100">
                  Discount
                </Text>
                <Text className="base-bold !text-xl text-success">-$145</Text>
              </View>
            </View>
            <TouchableOpacity className="bg-primary rounded-full p-4 mt-5">
              <Text className="text-center text-white base-bold">
                Order Now
              </Text>
            </TouchableOpacity>
          </View>
        }
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CartItem item={item} />}
      />
    </SafeAreaView>
  );
}

function CartItem({ item }: { item: CartItemType }) {
  const { removeItem, getTotalPriceByItemId } = useCartStore();
  const totalPrice = getTotalPriceByItemId(item.id);

  const [checked, setChecked] = useState(true);

  return (
    <View className="flex justify-start items-start gap-5 p-4 flex-row rounded-2xl bg-white mt-5">
      <Checkbox
        value={checked}
        onValueChange={setChecked}
        color={checked ? "#FE8C00" : undefined}
        className="self-center"
        style={{ borderRadius: 5, width: 23, height: 23 }}
      />
      <Link href={{ pathname: "/item/[id]", params: { id: item.id } }}>
        <View className="size-20 flex-center rounded-md bg-primary/30">
          <Image
            source={{ uri: item.image_url }}
            alt={item.name}
            className="size-16"
          />
        </View>
      </Link>
      <View>
        <Text className="h3-bold">{item.name}</Text>
        <Text className="text-primary base-bold !text-xl">${totalPrice}</Text>
        <View className="flex justify-start items-center flex-row gap-4">
          <QtyButton
            type="decrease"
            itemId={item.id}
            itemCustomizations={item.customizations ?? []}
            className="size-7"
          />
          <Text className="base-bold !text-2xl">{item.quantity}</Text>
          <QtyButton
            type="increase"
            itemId={item.id}
            itemCustomizations={item.customizations ?? []}
            className="size-7"
          />
        </View>
      </View>
      <TouchableOpacity
        onPress={() => removeItem(item.id, item.customizations)}
        className="absolute bottom-4 right-4"
      >
        <Image source={images.trash} className="size-6" />
      </TouchableOpacity>
    </View>
  );
}
