"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/libs/auth-client";
import { AuthSession } from "@/types/types";

export function BanCheck() {
  const router = useRouter();

  useEffect(() => {
    authClient.getSession().then((s) => {
      const session = s as AuthSession;
      if (session?.data?.user?.banned) {
        //make it display like a minecraft EULA enforcement message from bedrock, or just red text
      }
    });
  }, [router]);

  return null;
}