export type Role = "guest" | "contributor" | "staff" | "admin" | "developer" | "owner"

export type Provider = "github" | "google" | "roblox" | "discord";

export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string;
  createdAt: Date;
  updatedAt: Date;
  role: Role;
  banned: boolean;
  banReason?: string | null;
  banExpires?: Date | null;
}

export interface Session {
  token: string;
  ipAddress: string;
  userAgent: string;
}

export interface AuthSession {
  data: {
    session: Session;
    user: User;
  } | null;
  error: null | Error;
}

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: Role;
  banned: boolean;
  bannedReason: string | null;
  createdAt: string;
  _count: {
    suggestions: number;
    comments: number;
    votes: number;
  };
}