import { ID } from "react-native-appwrite";
import { storage } from "../client";
import { appwriteConfig } from "../config";

export async function getFile(args: { bucketId: string; fileId: string }) {
  const file = await storage.getFile(args);
  return file;
}

export async function uploadImage(
  fileId = ID.unique(),
  image: {
    name: string;
    type: string;
    size: number;
    uri: string;
  }
) {
  const file = await storage.createFile(appwriteConfig.bucketId, fileId, image);

  return file;
}

export async function deleteImage(fileId: string) {
  const result = storage.deleteFile({
    bucketId: appwriteConfig.bucketId,
    fileId,
  });
  return result;
}
