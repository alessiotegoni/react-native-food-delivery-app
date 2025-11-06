import { CustomInputProps } from "@/types";
import clsx from "clsx";
import { useState } from "react";
import { View, Text, TextInput } from "react-native";

export default function CustomInput({
  label,
  placeholder = "Enter text",
  secureTextEntry = false,
  keyboardType = "default",
  className,
  onBlur,
  ...restProps
}: CustomInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="w-full">
      <Text className="label">{label}</Text>
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        placeholder={placeholder}
        placeholderTextColor="#888"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
        className={clsx(
          "input",
          isFocused ? "border-primary" : "border-gray-300",
          className
        )}
        {...restProps}
      />
    </View>
  );
}
