"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { authClient } from "../libs/auth-client";
import { Provider } from "@/types/types";
import type { ReactNode } from "react";

const providerConfig: Record<
  "github" | "roblox",
  {
    label: string;
    icon: ReactNode;
    bg: string;
    text: string;
    border: string;
  }
> = {
  github: {
    label: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    bg: "bg-zinc-900 hover:bg-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-600",
    text: "text-white",
    border: "border-zinc-700",
  },
  roblox: {
    label: "Roblox",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M4.597 1.143L.302 16.656l14.372 4.094 4.295-15.513L4.597 1.143zm7.64 11.974l-4.209-1.2 1.2-4.208 4.209 1.2-1.2 4.208z" />
      </svg>
    ),
    bg: "bg-[#E53E3E] hover:bg-[#c53030]",
    text: "text-white",
    border: "border-[#c53030]",
  },
};

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  providers: Provider[];
}

export function LoginModal({ open, onClose, providers }: LoginModalProps) {
  const availableProviders = providers.filter(
    (provider): provider is "github" | "roblox" =>
      provider === "github" || provider === "roblox",
  );

  const handleSignIn = (providerId: "github" | "roblox") => {
    authClient.signIn.social({
      provider: providerId,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none px-4"
          >
            <div className="pointer-events-auto w-full max-w-sm bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    Sign in to apply
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    GitHub and Roblox applicants can submit open applications.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Providers */}
              <div className="px-6 pb-6 flex flex-col gap-2.5">
                {availableProviders.map((provider, i) => {
                  const config = providerConfig[provider];

                  return (
                  <motion.button
                    key={provider}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.2 }}
                    onClick={() => handleSignIn(provider)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all ${config.bg} ${config.text} ${config.border}`}
                  >
                    {config.icon}
                    <span>Continue with {config.label}</span>
                  </motion.button>
                  );
                })}
                {availableProviders.length === 0 && (
                  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-3 text-sm text-zinc-500">
                    No applicant sign-in providers are configured.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}