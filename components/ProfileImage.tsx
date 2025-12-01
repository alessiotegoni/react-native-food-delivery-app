import { images } from "@/constants";
import { updateUserImage } from "@/lib/appwrite/api/user";
import useAuthStore from "@/lib/store/authStore";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfileImage() {
  const { user, setUser } = useAuthStore();

  const [isUploading, setIsUploading] = useState(false);

  if (!user) return null;

  async function pickImage() {
    try {
      const permsResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permsResult.granted) {
        Alert.alert(
          "Permission required",
          "Permission to access the media library is required."
        );

        return;
      }

      const libraryResult = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });
      if (libraryResult.canceled) return;

      setIsUploading(true);

      const url = await updateUserImage(libraryResult.assets[0]);
      setUser({ ...user!, imageId: url.href });
    } catch (err) {
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <View>
      <Image
        source={{ uri: user.imageId! }}
        alt={user.name}
        width={80}
        height={80}
        className="rounded-full"
      />
      <TouchableOpacity
        className="border border-white absolute -bottom-1 -right-1 flex-center size-9 bg-primary rounded-full"
        onPress={pickImage}
        disabled={isUploading}
      >
        {isUploading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Image
            source={images.pencil}
            className="size-4"
            resizeMode="contain"
          />
        )}
      </TouchableOpacity>
    </View>
  );
}
