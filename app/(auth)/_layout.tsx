import CustomInput from "@/components/CustomInput";
import { images } from "@/constants";
import { Slot } from "expo-router";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  ImageBackground,
  Image,
} from "react-native";

export default function AuthLayout() {
  return (
    <KeyboardAvoidingView // Aggiusta automaticamnente la sua altezza/padding (behavior)
      // in base all'altezza della tastiera quando e' mostrata
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        className="bg-white h-full"
        keyboardShouldPersistTaps="handled"
      >
        <View
          className="w-full relative"
          style={{ height: Dimensions.get("screen").height / 2.25 }}
        >
          <ImageBackground
            source={images.loginGraphic}
            className="size-full rounded-b-lg"
          />
          <Image
            source={images.logo}
            className="self-center size-48 absolute -bottom-16 z-10"
          />
        </View>
        <CustomInput
          label="Email"
          placeholder="Enter your email"
          value=""
          keyboardType="email-address"
        />
      </ScrollView>
      <Slot />
    </KeyboardAvoidingView>
  );
}
