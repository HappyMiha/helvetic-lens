"use client";

import { createContext, useContext, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useResource } from "@/lib/api";
import { resources } from "@/lib/resource-keys";
import { afterLogin, todayLogin } from "@/lib/today-navigation";
import { useI18n } from "@/lib/i18n";

export type AuthSession = {
  authenticated: boolean;
  anonymous_development?: boolean;
  authentication_required?: boolean;
  onboarding_required?: boolean;
  user?: {
    id: string;
    email: string;
    name: string;
    email_verified?: boolean;
    locale?: string;
  };
  organization?: { id: string; name: string };
  role?: string;
  platform_admin?: boolean;
  organizations?: Array<{
    id: string;
    name: string;
    role: string;
    current: boolean;
  }>;
};

const AuthContext = createContext<AuthSession | null>(null);

export function useAuth() {
  const session = useContext(AuthContext);
  const developmentWorkspace = session?.anonymous_development === true;
  return {
    session,
    canManage:
      developmentWorkspace ||
      (session?.authenticated === true && session.role === "organization_admin"),
    isPlatformAdmin:
      developmentWorkspace ||
      (session?.authenticated === true && session.platform_admin === true),
  };
}

export function AdminOnly({ children }: { children: React.ReactNode }) {
  return useAuth().canManage ? <>{children}</> : null;
}

export function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data, loading, error } = useResource(
    resources.authSession<AuthSession>(),
  );
  const { syncUserLocale, t } = useI18n();
  const authenticationPage = pathname === "/login";
  const publicPage = authenticationPage || pathname === "/unsubscribe" || pathname === "/company" || pathname === "/";

  useEffect(() => {
    syncUserLocale(data?.authenticated ? data.user?.locale : undefined);
  }, [data?.authenticated, data?.user?.locale, syncUserLocale]);

  useEffect(() => {
    if (!data) return;
    if (data.authentication_required && !publicPage) {
      router.replace(pathname === "/today"
        ? todayLogin(window.location.search, window.location.hash)
        : `/login?next=${encodeURIComponent(pathname)}`);
    } else if (data.authenticated && authenticationPage) {
      const parameters = new URLSearchParams(window.location.search);
      const invitation = parameters.get("invite");
      if (parameters.get("verify") || parameters.get("reset")) return;
      router.replace(
        invitation
          ? `/organization?invite=${encodeURIComponent(invitation)}`
          : data.onboarding_required
            ? "/onboarding"
            : afterLogin(window.location.hash),
      );
    }
  }, [authenticationPage, data, pathname, publicPage, router]);

  if (loading && !publicPage) {
    return (
      <main className="min-h-screen grid place-items-center bg-background">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Loader2 className="animate-spin" size={18} /> {t("auth.opening")}
        </div>
      </main>
    );
  }
  if (error && !publicPage) return <>{children}</>;
  if (data?.authentication_required && !publicPage) return null;
  return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
}
