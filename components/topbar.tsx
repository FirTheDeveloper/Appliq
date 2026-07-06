"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, LogOut, ChevronDown, BriefcaseBusiness, Shield, CircleUserRound, Crown } from "lucide-react";
import Image from "next/image";
import { authClient } from "../libs/auth-client";
import toast from "react-hot-toast";
import { resolveOAuthClient } from "@/libs/resolveOAuth";
import { LoginModal } from "@/components/loginModal";
import { getRoleLabel, getRoleSummary } from "@/libs/permissions";
import { Provider } from "@/types/types";

const navLinks = [
  { name: "Roadmap", href: "/" },
  { name: "Feedback", href: "/feedback" },
  { name: "Support Cases", href: "/support" },
  { name: "Bug Reports", href: "/bugs" },
  { name: "Changelogs", href: "/changelogs" }
];

type SessionUser = {
  name: string;
  email: string;
  image?: string | null;
  role: string;
};

type SessionState = Awaited<ReturnType<typeof authClient.getSession>>;

function getRoleIcon(role: string) {
  if (role === "owner") {
    return <Crown className="h-3.5 w-3.5" />;
  }

  if (role === "admin" || role === "administrator") {
    return <Shield className="h-3.5 w-3.5" />;
  }

  if (role === "staff" || role === "developer") {
    return <BriefcaseBusiness className="h-3.5 w-3.5" />;
  }

  return <CircleUserRound className="h-3.5 w-3.5" />;
}

function UserAvatar({ user, size = 28 }: { user: SessionUser; size?: number }) {
  if (user.image) {
    return (
      <Image
        src={user.image}
        alt={user.name}
        width={size}
        height={size}
        className="rounded-full"
      />
    );
  }

  return (
    <div
      className="flex items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white"
      style={{ width: size, height: size }}
    >
      {user.name.slice(0, 1).toUpperCase()}
    </div>
  );
}

function UserDropdown({ user, authenticated }: { user: SessionUser; authenticated: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleSignOut() {
    await authClient.signOut();
    setOpen(false);
    window.location.reload();
  }

  const roleLabel = getRoleLabel(user.role, authenticated);
  const roleSummary = getRoleSummary(user.role, authenticated);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors"
      >
        <UserAvatar user={user} />
        <span className="text-sm font-medium">{user.name}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 top-full mt-2 w-52 bg-black/90 backdrop-blur-xl border border-border/50 rounded-xl shadow-lg overflow-hidden z-50"
          >
            <div className="px-4 py-3 border-b border-border/50">
              <p className="flex items-center gap-2 text-sm font-medium truncate">
                <span className="truncate">{user.name}</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-white/80">
                  {getRoleIcon(user.role)}
                  {roleLabel}
                </span>
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user.email}
              </p>
              <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                {roleSummary}
              </p>
            </div>
            <div className="p-1">
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [session, setSession] = useState<SessionState | null>(null);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    authClient.getSession().then((s) => setSession(s));
    resolveOAuthClient().then((p) => {
      setProviders(p ?? []);
      setLoadingProviders(false);
    });
  }, []);

  const handleOpenLogin = () => {
    if (!loadingProviders && providers.length === 0) {
      toast.error("No applicant sign-in providers are configured.");
      return;
    }

    setLoginOpen(true);
  };

  const user = session?.data?.user;
  const authenticated = Boolean(session?.data?.session && user);
  const roleLabel = user ? getRoleLabel(user.role, authenticated) : "Guest";
  const roleSummary = user ? getRoleSummary(user.role, authenticated) : "Can only view open applications.";

  return (
    <>
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} providers={providers} />
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-xl"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              width={48}
              height={8}
              alt="Logo"
            />
          </Link>

          <div className="hidden md:flex md:items-center md:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex md:items-center md:gap-3">
            {user ? (
              <UserDropdown user={user} authenticated={authenticated} />
            ) : (
              <div className="flex items-center gap-3">
                <div className="hidden lg:block text-right">
                  <p className="text-sm font-medium text-white">{roleLabel}</p>
                  <p className="text-xs text-muted-foreground">{roleSummary}</p>
                </div>
                <button
                  className="bg-white/5 hover:bg-white/15 px-4 py-1 rounded-lg transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={handleOpenLogin}
                  disabled={loadingProviders}
                >
                  {loadingProviders ? "Loading..." : "Sign in to apply"}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="md:hidden text-muted-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden border-t border-border/50"
            >
              <div className="px-6 py-4 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="block text-sm font-medium text-muted-foreground transition-colors hover:text-primary py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-3 border-t border-border/50">
                  {user ? (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <UserAvatar user={user} />
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium">{user.name}</p>
                            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-white/80">
                              {getRoleIcon(user.role)}
                              {roleLabel}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {user.email}
                          </p>
                          <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                            {roleSummary}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() =>
                            authClient
                              .signOut()
                              .then(() => window.location.reload())
                          }
                          className="flex items-center gap-2 text-sm text-red-400 px-3 py-2 rounded-lg hover:bg-red-500/10 transition-colors"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          Sign out
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={handleOpenLogin}
                      disabled={loadingProviders}
                      className="w-full bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loadingProviders ? "Loading..." : "Sign in to apply"}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}