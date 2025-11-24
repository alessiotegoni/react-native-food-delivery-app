import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import React from "react";
import { CartCustomization } from "@/types";
import { images } from "@/constants";

interface CustomizationsListProps {
  title: string;
  data: CartCustomization[];
  itemCustomizations: CartCustomization[];
  onCustomizationChange: (customizations: CartCustomization[]) => void;
}

export default function CustomizationsList({
  title,
  data,
  ...props
}: CustomizationsListProps) {
  return (
    <View className="pt-5 pl-5 pb-0">
      <Text className="h3-bold capitalize mb-3">{title}</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.$id}
        contentContainerClassName="gap-5"
        renderItem={({ item }) => (
          <CustomizationCard key={item.$id} customization={item} {...props} />
        )}
        showsHorizontalScrollIndicator={false}
        horizontal
      />
    </View>
  );
}

function CustomizationCard({
  customization,
  itemCustomizations,
  onCustomizationChange,
}: {
  customization: CartCustomization;
} & Pick<
  CustomizationsListProps,
  "itemCustomizations" | "onCustomizationChange"
>) {
  const isSelected = itemCustomizations.some(
    (ic) => ic.$id === customization.$id
  );

  function handleRemoveCustomization() {
    const newCustomizations = itemCustomizations.filter(
      (ic) => ic.$id !== customization.$id
    );
    onCustomizationChange(newCustomizations);
  }

  function handleAddCustomization() {
    const newCustomization = {
      ...customization,
      price: customization.price / 100,
    };
    const newCustomizations = [...itemCustomizations, newCustomization];
    onCustomizationChange(newCustomizations);
  }

  return (
    <View className="bg-[##3C2F2F] rounded-3xl w-36 h-44">
      <View className="bg-white flex-center rounded-3xl h-20">
        <Image
          source={
            images?.[customization.name.toLowerCase() as keyof typeof images] ??
            images.tomatoes
          }
          className="size-14"
        />
      </View>
      <View className="p-2 flex flex-1 justify-between gap-1">
        <Text className="text-center base-bold text-white" numberOfLines={1}>
          {customization.name}
        </Text>
        {isSelected ? (
          <TouchableOpacity
            className="bg-green-600 py-1.5 rounded-full gap-2 flex-row flex-center"
            activeOpacity={0.7}
            onPress={handleRemoveCustomization}
          >
            <Image
              source={images.minus}
              className="size-4"
              resizeMode="contain"
              tintColor="white"
            />
            <Text className="text-white base-bold">Rimuovi</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            className="bg-red-600 py-1.5 rounded-full gap-2 flex-row flex-center"
            activeOpacity={0.7}
            onPress={handleAddCustomization}
          >
            <Image
              source={images.plus}
              className="size-4"
              resizeMode="contain"
              tintColor="white"
            />
            <Text className="text-white base-bold">Aggiungi</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
