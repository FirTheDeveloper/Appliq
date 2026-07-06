import { Provider } from "@/types/types";
import axios from 'axios';
import toast from "react-hot-toast";

export function resolveOAuthServer(): Provider[] {
  const providers = {
    roblox: !!(process.env.ROBLOX_CLIENT_ID && process.env.ROBLOX_CLIENT_SECRET),
    github: !!(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET),
  };
  
  const configured = Object.entries(providers).filter(([, enabled]) => enabled);
  
  if (configured.length === 0) {
    throw new Error("No OAuth providers configured");
  }

  return configured.map(([name]) => name as Provider);
}

export async function resolveOAuthClient(): Promise<Provider[] | null> {
  try {
    const response = await axios.get('/api/auth/providers');
    const providers = response.data;
    
    const configured = Object.entries(providers).filter(([, enabled]) => enabled);
    
    if (configured.length === 0) {
      toast.error("No OAuth providers configured. Please contact the administrator.");
      return null;
    }

    return configured.map(([name]) => name as Provider);
  } catch (error) {
    toast.error("Failed to load OAuth configuration");
    console.error(error);
    return null;
  }
}