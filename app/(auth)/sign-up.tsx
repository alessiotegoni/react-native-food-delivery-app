import { router } from "expo-router";
import { View, Text, Button } from "react-native";
export default function SignUpScreen() {
  return (
    <View>
      <Text>SignUpScreen</Text>
      <Button
        title="Sign In"
        onPress={() => router.push("/(auth)/sign-in")}
      />
    </View>
  );
}
