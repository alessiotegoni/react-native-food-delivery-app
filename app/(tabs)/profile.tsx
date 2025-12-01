import ProfileImage from "@/components/ProfileImage";
import SearchHeader from "@/components/SearchHeader";
import { images, profileInfo } from "@/constants";
import useAuthStore from "@/lib/store/authStore";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { logout } = useAuthStore();

  return (
    <SafeAreaView>
      <SearchHeader title="Profile" />
      <View className="flex-center my-4">
        <ProfileImage />
      </View>
      <View className="m-5 p-5 rounded-2xl bg-white-100 gap-4">
        {profileInfo.map((pi) => (
          <View
            key={pi.label}
            className="flex justify-start items-center gap-4 flex-row"
          >
            <View className="bg-primary/20 size-16 rounded-full flex-center">
              <Image
                source={pi.image}
                width={6}
                height={6}
                resizeMode="contain"
                tintColor="#FE8C00"
                className="size-7"
              />
            </View>
            <View>
              <Text className="text-gray-100">{pi.title}</Text>
              <Text className="base-bold">{pi.label}</Text>
            </View>
          </View>
        ))}
      </View>
      <View className="m-5 gap-4">
        <TouchableOpacity className="bg-primary/20 border border-primary p-4 rounded-full">
          <Text className="base-bold text-primary text-center">
            Edit Profile
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="bg-red-400/20 border border-red-500 p-4 rounded-full flex-center flex-row gap-3"
          onPress={logout}
        >
          <Image
            source={images.logout}
            resizeMode="contain"
            className="size-7"
          />
          <Text className="base-bold text-red-500 text-center">Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
