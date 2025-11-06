import { images } from "@/constants";
import clsx from "clsx";
import { Link, router, Slot, usePathname } from "expo-router";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  ImageBackground,
  Image,
  TouchableOpacity,
} from "react-native";

export default function AuthLayout() {
  const pathname = usePathname();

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
          className="w-full relative "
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
        <View className="p-5 pt-7 pb-0">
          <View className="p-1 rounded-md bg-slate-100 flex-row gap-1">
            {tabs.map((tab) => (
              <TouchableOpacity
              key={tab}
                className={clsx(
                  "rounded-md flex-1 flex-center py-3",
                  `/${tab}` === pathname ? "bg-white" : "bg-transparent"
                )}
                onPress={() => router.push(`/${tab}`)}
                activeOpacity={0.7}
              >
                <Text
                  className={clsx(
                    "capitalize text-lg",
                    `/${tab}` === pathname ? "text-primary" : "text-gray-100"
                  )}
                >
                  {tab.replace("-", " ")}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <Slot />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const tabs = ["sign-in", "sign-up"] as const;
