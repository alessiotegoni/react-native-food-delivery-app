import { SignInParams } from "@/types";
import { account } from "../client";


export const signIn = async ({ email, password }: SignInParams) => {
  try {
    await account.createEmailPasswordSession(email, password);
  } catch (e) {
    throw new Error(e as string);
  }
};

export const signOut = async () => {
  try {
    await account.deleteSessions();
  } catch (e) {
    throw new Error(e as string);
  }
};
