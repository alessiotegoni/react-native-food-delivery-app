import CartItemsCount from "@/components/CartItemsCount";
import { images } from "@/constants";
import useAuthStore from "@/lib/store/authStore";
import { TabBarIconProps } from "@/types";
import clsx from "clsx";
import { Redirect, Tabs } from "expo-router";
import { useEffect } from "react";
import { View, ActivityIndicator, Image, Text } from "react-native";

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

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          borderRadius: 50,
          marginHorizontal: 20,
          height: 80,
          position: "absolute",
          bottom: 40,
          backgroundColor: "white",
          shadowColor: "#a1a1a1a",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: (props) => (
            <TabBarIcon {...props} title="Home" icon={images.home} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: (props) => (
            <TabBarIcon {...props} title="Search" icon={images.search} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: (props) => (
            <TabBarIcon {...props} title="Cart" icon={images.bag} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: (props) => (
            <TabBarIcon {...props} title="Profile" icon={images.user} />
          ),
        }}
      />
    </Tabs>
  );
}

function TabBarIcon({ focused, icon, title }: TabBarIconProps) {
  return (
    <View className="tab-icon">
      {title === "Cart" && <CartItemsCount className="right-2 -top-6" />}
      <Image
        source={icon}
        className="size-7"
        resizeMode="contain"
        tintColor={focused ? "#FE8C00" : "#5D5F6D"}
      />
      <Text
        className={clsx(
          "text-sm font-bold",
          focused ? "text-primary" : "text-gray-200"
        )}
      >
        {title}
      </Text>
    </View>
  );
}
