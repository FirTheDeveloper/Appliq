import { AuthSession } from "@/types/types";
import { createAccessControl } from "better-auth/plugins";
import { adminAc } from "better-auth/plugins/admin/access";

const perms = {
  application: ["view", "apply", "review", "post"],
  management: ["suspend", "ban", ...adminAc.statements.user],
  session: [...adminAc.statements.session],
} as const;

const ac = createAccessControl(perms);

const guest = ac.newRole({
  application: ["view"],
});

const contributor = ac.newRole({
  application: ["view", "apply"],
});

const staff = ac.newRole({
  application: ["view", "apply", "review"],
});

const developer = ac.newRole({
  application: ["view", "apply", "review"],
});

const admin = ac.newRole({
  application: ["view", "apply", "review", "post"],
  management: ["suspend", "ban", ...adminAc.statements.user],
  session: [...adminAc.statements.session],
});

const owner = ac.newRole({
  application: ["view", "apply", "review", "post"],
  management: ["suspend", "ban", ...adminAc.statements.user],
  session: [...adminAc.statements.session],
});

export const ALLOWED_ROLES: Record<string, boolean> = {
  owner: true,
  admin: true,
  staff: true,
  developer: true,
  contributor: true,
  guest: true,
  administrator: true,
};

export const ROLE_LABELS: Record<string, string> = {
  owner: "Owner",
  admin: "Administrator",
  administrator: "Administrator",
  staff: "Staff",
  developer: "Staff",
  contributor: "Applicant",
  guest: "Guest",
};

export function getRoleLabel(role?: string, authenticated = false) {
  if (!role || role === "guest") {
    return authenticated ? "Applicant" : "Guest";
  }

  return ROLE_LABELS[role] ?? (authenticated ? "Applicant" : "Guest");
}

export function getRoleSummary(role?: string, authenticated = false) {
  if (!role || role === "guest") {
    return authenticated
      ? "Can apply to open applications with GitHub or Roblox."
      : "Can only view open applications.";
  }

  if (role === "staff" || role === "developer") {
    return "Can review applications.";
  }

  if (role === "admin" || role === "administrator") {
    return "Can suspend user accounts, post applications, and review applications.";
  }

  if (role === "owner") {
    return "Can do everything.";
  }

  return authenticated
    ? "Can apply to open applications with GitHub or Roblox."
    : "Can only view open applications.";
}

function hasManagementAccess(session: AuthSession) {
  if (session && session.data && session.data.user) {
    return session.data.user.role == "admin" || session.data.user.role == "owner"
  }

  return false;
}

export { perms, guest, staff, contributor, developer, admin, owner, hasManagementAccess };