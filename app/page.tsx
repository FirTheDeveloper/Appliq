"use client";
import {
  MessageSquarePlus
} from "lucide-react";
import { useEffect, useState } from "react";
import { authClient } from "@/libs/auth-client";
import axios from "axios";
import { AuthSession, Suggestion } from "@/types/types";
import { LoginModal } from "@/components/loginModal";
import toast from "react-hot-toast";

export default function Home() {

  return (
    <div className="flex flex-col items-center justify-center flex-1 gap-2 py-10 text-center">
      <p className="text-pretty text-zinc-400">Nothing here yet...</p>
    </div>
  );
}