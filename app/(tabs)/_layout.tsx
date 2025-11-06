import useAuthStore from "@/lib/store/auth.store";
import { Redirect, Tabs } from "expo-router";
import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";

export default function TabsLayout() {
  const { user, isLoading, fetchAuthenticatedUser } = useAuthStore();

  useEffect(() => {
    fetchAuthenticatedUser();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/sign-in" />;
  }

  return <Tabs screenOptions={{ headerShown: false }} />;
}
