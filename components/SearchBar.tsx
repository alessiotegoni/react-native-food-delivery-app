import { View, TextInput, Image } from "react-native";
import React, { useEffect } from "react";
import { images } from "@/constants";
import { router, useLocalSearchParams } from "expo-router";
import { useDebounce } from "use-debounce";

export default function SearchBar({
  onChange,
}: {
  onChange?: (query: string) => void;
}) {
  const { query } = useLocalSearchParams<{ query: string }>();
  const [debouncedSearch, setDebounced] = useDebounce(query, 500);


  function handleChange(query: string) {
    router.setParams({ query });
    setDebounced(query);
  }

  useEffect(() => {
    onChange?.(debouncedSearch);
  }, [debouncedSearch]);

  return (
    <View>
      <TextInput
        placeholder="Search for any food"
        placeholderTextColor="#8888"
        className="w-full bg-white-100 rounded-full p-5 border border-slate-200"
        onChangeText={handleChange}
        // Cambia stile e testo del bottone che clicchi sulla tastiera
        // per inviare il testo
        returnKeyType="search"
      />
      <Image
        source={images.search}
        resizeMode="contain"
        className="size-5 absolute top-1/2 -translate-y-1/2 right-5"
      />
    </View>
  );
}
