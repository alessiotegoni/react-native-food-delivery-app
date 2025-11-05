import { CustomInputProps } from "@/types";
import { View, Text } from "react-native";

export default function CustomInput({
  placeholder = "Enter text",
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = "default",
}: CustomInputProps) {
  return (
    <View>
      <Text>CustomInput</Text>
    </View>
  );
}

