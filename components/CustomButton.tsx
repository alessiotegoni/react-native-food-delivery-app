import { CustomButtonProps } from "@/types";
import clsx from "clsx";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

export default function CustomButton({
  title,
  style,
  textClassName,
  leftIcon,
  isLoading,
  className,
  ...restProps
}: CustomButtonProps) {
  return (
    <TouchableOpacity className={clsx("custom-btn", className)} {...restProps}>
      {leftIcon}
      <View className="flex-center flex-row">
        {isLoading ? (
          // Loading spinner
          <ActivityIndicator size="small" color="white" />
        ) : (
          <Text
            className={clsx("text-white paragraph-semibold", textClassName)}
          >
            {title}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}
