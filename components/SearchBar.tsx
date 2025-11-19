import { View, TextInput, Image } from "react-native";
import { images } from "@/constants";
import { router } from "expo-router";
import { useDebouncedCallback } from "use-debounce";

export default function SearchBar() {
  const setQuery = useDebouncedCallback(
    (query) => router.setParams({ query }),
    500
  );

  return (
    <View>
      <TextInput
        placeholder="Search for any food"
        placeholderTextColor="#8888"
        className="w-full bg-white-100 rounded-full p-5 border border-slate-200"
        onChangeText={setQuery}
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
