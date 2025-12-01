import { ImagePickerAsset } from "expo-image-picker";
import { ID, Query } from "react-native-appwrite";
import { account, avatars, databases, storage } from "../client";
import { appwriteConfig } from "../config";
import { deleteImage, uploadImage } from "./helpers";
import { signIn } from "./auth";
import { User } from "@/types";

export const createUser = async ({
  email,
  password,
  name,
}: {
  name: string;
  email: string;
  password: string;
}) => {
  const newAccount = await account.create(ID.unique(), email, password, name);
  if (!newAccount) throw Error;

  await signIn({ email, password });

  const avatarUrl = avatars.getInitialsURL(name);

  return await databases.createDocument(
    appwriteConfig.databaseId,
    appwriteConfig.userCollectionId,
    ID.unique(),
    { email, name, accountId: newAccount.$id, avatar: avatarUrl }
  );
};

export const getCurrentUser = async () => {
  const currentAccount = await account.get();
  if (!currentAccount) throw Error;

  const { documents } = await databases.listDocuments(
    appwriteConfig.databaseId,
    appwriteConfig.userCollectionId,
    [Query.equal("accountId", currentAccount.$id)]
  );

  const currentUser = documents[0];
  if (!currentUser) throw Error;

  return currentUser as User;
};

export const getUserImage = async ({ name, imageId }: User) => {
  const url = imageId
    ? storage.getFileViewURL(appwriteConfig.bucketId, imageId)
    : avatars.getInitialsURL(name);

  return url.href;
};

export const updateUserImage = async (asset: ImagePickerAsset) => {
  const user = await getCurrentUser();

  if (user.imageId) await deleteImage(user.imageId);

  const image = await uploadImage(undefined, {
    name: `${user.name}-avatar`,
    type: asset.mimeType ?? "image/jpeg",
    size: asset.fileSize ?? 0,
    uri: asset.uri,
  });

  await databases.updateDocument({
    databaseId: appwriteConfig.databaseId,
    collectionId: appwriteConfig.userCollectionId,
    documentId: user.$id,
    data: { imageId: image.$id },
  });

  return storage.getFileViewURL(appwriteConfig.bucketId, image.$id);
};
