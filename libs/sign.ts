import { authClient } from "./auth-client";
import { Provider } from "@/types/types";

export const signIn = async (type: Provider) => {
  switch (type) {
    case "github":
    case "roblox":
      await authClient.signIn.social({
        provider: type,
      });
      return;
    default:
      throw new Error(`Unsupported sign-in provider: ${type}`);
  }
};