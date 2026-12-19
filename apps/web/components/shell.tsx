"use client";

import { useContext, useEffect, useId, useRef, useState } from "react";
import { EmbeddedMonitoring } from "./embedded-monitoring";
import { monitoringSettingsCopy } from "@/lib/monitoring-settings-copy";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BellRing,
  Car,
  Gavel,
  TrainFront,
  Wind,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  FileSearch,
  FileText,
  Flower2,
  Waves,
  Globe2,
  GitFork,
  History,
  Inbox,
  Landmark,
  LayoutGrid,
  Layers3,
  Loader2,
  Mail,
  MoreHorizontal,
  PackageOpen,
  Radar,
  RefreshCw,
  Rocket,
  ScrollText,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { api, errorText, resetResourceScope, useResource } from "@/lib/api";
import { resources } from "@/lib/resource-keys";
import { legalProfilesCopy } from "@/lib/legal-profiles-copy";
import { type AuthSession, useAuth } from "./auth-gate";
import type { Health } from "@/lib/types";
import { ErrorNote } from "./common";
import { BrandLockup } from "./brand";
import { ProductDestinations } from "./product-destinations";
import { productNavigationCopy } from "@/lib/product-navigation";
import { LanguageSelector, useI18n } from "@/lib/i18n";
import { ThemeControl } from "./theme-provider";
import { MarvinCompanion } from "./marvin-companion";
import { NotificationCentre } from "./notification-centre";
import { SectionHelp } from "./section-help";
import { marvinHistoryCopy } from "@/lib/marvin-history-copy";
import { centreCopy } from "@/lib/monitoring-centre-copy";
import { monitoringNavigation } from "@/lib/monitoring-navigation";
import { relatedCopy } from "@/lib/related-copy";
import { influenceCopy } from "@/lib/influence-copy";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

type NavigationItemProps = {
  active: boolean;
  children: React.ReactNode;
  href: string;
};

function NavigationItem({ active, children, href }: NavigationItemProps) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={`nav-item ${active ? "active" : ""}`}
      href={href}
    >
      {children}
    </Link>
  );
}

type WorkspaceOption = NonNullable<AuthSession["organizations"]>[number];

const monitoringIcons = {
  pollen: Flower2,
  river: Waves,
  air: Wind,
  warnings: BellRing,
  commute: TrainFront,
  traffic: Car,
  tenders: FileSearch,
  ip: ShieldCheck,
  auctions: Gavel,
};

function MonitoringNavigation({ pathname }: { pathname: string }) {
  const { locale, t } = useI18n();
  const copy = centreCopy[locale];
  return (
    <section className="nav-section" data-monitoring-navigation>
      <span className="nav-heading">{t("shell.monitoring")}</span>
      <NavigationItem active={pathname === "/monitoring"} href="/monitoring">
        <LayoutGrid size={17} />
        {copy.title}
      </NavigationItem>
      <NavigationItem
        active={pathname === "/monitoring/settings"}
        href="/monitoring/settings"
      >
        <Settings2 size={17} />
        {monitoringSettingsCopy[locale].title}
      </NavigationItem>
      {monitoringNavigation.map(({ id, href }) => {
        const Icon = monitoringIcons[id];
        return (
          <NavigationItem key={id} active={pathname === href} href={href}>
            <Icon size={17} />
            {id === "pollen"
              ? t("nav.pollenWatch")
              : id === "river"
                ? t("nav.riverWatch")
                : id === "air"
                  ? t("nav.airWatch")
                  : copy.templates[id][0]}
          </NavigationItem>
        );
      })}
      <NavigationItem
        active={pathname === "/related-developments"}
        href="/related-developments"
      >
        <Layers3 size={17} />
        {relatedCopy[locale].title}
      </NavigationItem>
    </section>
  );
}

function WorkspaceSwitcher({
  busy,
  canSwitch,
  currentName,
  error,
  mobile = false,
  onSwitch,
  organizations,
}: {
  busy: string;
  canSwitch: boolean;
  currentName: string;
  error: string;
  mobile?: boolean;
  onSwitch: (organizationId: string) => Promise<void>;
  organizations: WorkspaceOption[];
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionsId = useId();

  useEffect(() => {
    if (!open) return;
    function closeOnOutsideClick(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div
      className={`workspace-switcher ${mobile ? "mobile-workspace-switcher" : ""}`}
      ref={containerRef}
    >
      {canSwitch ? (
        <button
          aria-controls={optionsId}
          aria-expanded={open}
          className="workspace text-left"
          onClick={() => setOpen((value) => !value)}
          ref={triggerRef}
          type="button"
        >
          <span className="eyebrow">{t("shell.workspace")}</span>
          <span className="flex items-center justify-between mt-2 font-semibold gap-2">
            <span>{currentName}</span>
            <ChevronDown className={open ? "rotate-180" : ""} size={14} />
          </span>
        </button>
      ) : (
        <div className="workspace">
          <span className="eyebrow">{t("shell.workspace")}</span>
          <span className="block mt-2 font-semibold">{currentName}</span>
        </div>
      )}
      {open && (
        <ul
          aria-label={t("shell.switchWorkspace")}
          className="workspace-menu"
          id={optionsId}
        >
          {organizations.map((organization) => (
            <li key={organization.id}>
              <button
                className="workspace-option"
                disabled={organization.current || !!busy}
                onClick={() => void onSwitch(organization.id)}
                type="button"
              >
                <span>
                  <strong>{organization.name}</strong>
                  <small>
                    {organization.role === "viewer"
                      ? t("org.viewer")
                      : t("org.admin")}
                  </small>
                </span>
                {busy === organization.id ? (
                  <Loader2 className="animate-spin" size={14} />
                ) : organization.current ? (
                  <Check size={14} />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p className="workspace-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function Shell(props: {
  children: React.ReactNode;
  section?: string;
  wide?: boolean;
  showContextHelp?: boolean;
}) {
  const embedded = useContext(EmbeddedMonitoring);
  return embedded ? <>{props.children}</> : <ShellContent {...props} />;
}

function ShellContent({
  children,
  section = "Overview",
  wide = false,
  showContextHelp = true,
}: {
  children: React.ReactNode;
  section?: string;
  wide?: boolean;
  showContextHelp?: boolean;
}) {
  const pathname = usePathname();
  const { data: health, error } = useResource(resources.health());
  const { session, canManage, isPlatformAdmin } = useAuth();
  const { t, locale } = useI18n();
  const [workspaceBusy, setWorkspaceBusy] = useState("");
  const [workspaceError, setWorkspaceError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const historyCopy = marvinHistoryCopy[locale];
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const organizations = session?.organizations || [];
  const canSwitchWorkspace = session?.authenticated && organizations.length > 1;
  const monitoringActive =
    pathname === "/registry" ||
    pathname.startsWith("/laws") ||
    pathname.startsWith("/native-comparison/") ||
    pathname.startsWith("/compare");
  const administrationActive =
    pathname === "/logs" ||
    pathname === "/prompts" ||
    pathname === "/settings" ||
    pathname === "/admin" ||
    pathname === "/deployments" ||
    pathname === "/connectors" ||
    pathname === "/models";
  const [administrationOpen, setAdministrationOpen] =
    useState(administrationActive);

  useEffect(() => {
    if (administrationActive) setAdministrationOpen(true);
  }, [administrationActive]);

  useEffect(() => setMobileMenuOpen(false), [pathname]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 900px)");
    const closeOnDesktop = () => {
      if (!query.matches) setMobileMenuOpen(false);
    };
    query.addEventListener("change", closeOnDesktop);
    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  function continueAfterProfileGuard(continueNavigation: () => void) {
    const event = new CustomEvent("helvetic:navigation-committed", {
      cancelable: true,
      detail: { continueNavigation },
    });
    if (window.dispatchEvent(event)) continueNavigation();
  }

  async function switchWorkspace(organizationId: string) {
    const proceed = window.dispatchEvent(
      new CustomEvent("helvetic:before-navigation", { cancelable: true }),
    );
    if (!proceed) return;
    setWorkspaceBusy(organizationId);
    setWorkspaceError("");
    try {
      await api("/auth/session/organization", {
        method: "POST",
        body: JSON.stringify({ organization_id: organizationId }),
      });
      resetResourceScope("organization");
      resetResourceScope("session");
      continueAfterProfileGuard(() => window.location.reload());
    } catch (cause) {
      setWorkspaceError(errorText(cause));
      setWorkspaceBusy("");
    }
  }

  async function signOut() {
    const proceed = window.dispatchEvent(
      new CustomEvent("helvetic:before-navigation", { cancelable: true }),
    );
    if (!proceed) return;
    setWorkspaceError("");
    try {
      await api("/auth/logout", { method: "POST" });
      resetResourceScope("all");
      continueAfterProfileGuard(() => window.location.assign("/login"));
    } catch (cause) {
      setWorkspaceError(errorText(cause));
    }
  }

  const workspaceItems = (
    <>
      <NavigationItem active={pathname === "/onboarding"} href="/onboarding">
        <CircleHelp size={17} />
        {t("gettingStarted.title")}
      </NavigationItem>
      <NavigationItem active={pathname === "/matrix"} href="/matrix">
        <LayoutGrid size={17} />
        {t("nav.matrix")}
      </NavigationItem>
      {(session?.authenticated || session?.anonymous_development) && (
        <NavigationItem active={pathname === "/digests"} href="/digests">
          <Mail size={17} />
          {t("nav.digests")}
        </NavigationItem>
      )}
      <NavigationItem active={pathname === "/activity"} href="/activity">
        <History size={17} />
        {t("nav.activity")}
      </NavigationItem>
      <NavigationItem
        active={pathname === "/organization"}
        href="/organization"
      >
        <Users size={17} />
        {t("nav.profile")}
      </NavigationItem>
      <NavigationItem
        active={pathname === "/assistant-history"}
        href="/assistant-history"
      >
        <History size={17} />
        {historyCopy.title}
      </NavigationItem>
    </>
  );

  const administrationItems = (
    <>
      {canManage && (
        <>
          <NavigationItem active={pathname === "/settings"} href="/settings">
            <Settings2 size={17} />
            {t("nav.settings")}
          </NavigationItem>
          <NavigationItem active={pathname === "/prompts"} href="/prompts">
            <FileText size={17} />
            {t("nav.prompts")}
          </NavigationItem>
          <NavigationItem active={pathname === "/logs"} href="/logs">
            <ScrollText size={17} />
            {t("nav.logs")}
          </NavigationItem>
        </>
      )}
      {isPlatformAdmin && (
        <>
          <span className="nav-subheading">{t("shell.platform")}</span>
          <NavigationItem active={pathname === "/admin"} href="/admin">
            <SlidersHorizontal size={17} />
            {t("nav.admin")}
          </NavigationItem>
          <NavigationItem
            active={pathname === "/deployments"}
            href="/deployments"
          >
            <Rocket size={17} />
            {t("nav.deployments")}
          </NavigationItem>
          <NavigationItem
            active={pathname === "/connectors"}
            href="/connectors"
          >
            <RefreshCw size={17} />
            {t("nav.sync")}
          </NavigationItem>
          <NavigationItem active={pathname === "/models"} href="/models">
            <PackageOpen size={17} />
            {t("nav.models")}
          </NavigationItem>
        </>
      )}
    </>
  );

  const mobileOverflowRoute = [
    [pathname === "/onboarding", "gettingStarted.title"],
    [pathname === "/topics", "nav.topics"],
    [pathname === "/sources", "nav.sources"],
    [pathname === "/matrix", "nav.matrix"],
    [pathname === "/digests", "nav.digests"],
    [pathname === "/activity", "nav.activity"],
    [pathname === "/organization", "nav.profile"],
    [pathname === "/settings", "nav.settings"],
    [pathname === "/prompts", "nav.prompts"],
    [pathname === "/logs", "nav.logs"],
    [pathname === "/admin", "nav.admin"],
    [pathname === "/deployments", "nav.deployments"],
    [pathname === "/connectors", "nav.sync"],
    [pathname === "/models", "nav.models"],
  ].find(([active]) => active);
  const monitoringRoute = monitoringNavigation.find(
    ({ href }) => href === pathname,
  );
  const monitoringLabel = pathname.startsWith("/monitoring-profiles")
    ? legalProfilesCopy[locale].shortTitle
    : pathname === "/influence"
      ? influenceCopy[locale].title
      : pathname === "/related-developments"
        ? relatedCopy[locale].title
        : pathname === "/monitoring"
          ? centreCopy[locale].title
          : monitoringRoute
            ? monitoringRoute.id === "pollen"
              ? t("nav.pollenWatch")
              : monitoringRoute.id === "river"
                ? t("nav.riverWatch")
                : monitoringRoute.id === "air"
                  ? t("nav.airWatch")
                  : centreCopy[locale].templates[monitoringRoute.id][0]
            : null;
  const mobileOverflowActive =
    Boolean(mobileOverflowRoute || monitoringLabel) ||
    pathname === "/assistant-history";
  const mobileOverflowLabel =
    monitoringLabel ??
    (pathname === "/assistant-history"
      ? historyCopy.title
      : mobileOverflowRoute
        ? t(mobileOverflowRoute[1] as string)
        : t("nav.more"));

  return (
    <div
      className={`shell ${assistantOpen && pathname !== "/assistant-history" ? "assistant-open" : ""}`}
      data-navigation-modal={mobileMenuOpen ? "true" : undefined}
    >
      <a className="skip-link" href="#main-content">
        {t("shell.skipToContent")}
      </a>
      <aside className="sidebar">
        <Link href="/" className="brand">
          <span>
            <BrandLockup />
            <small>{t("brand.tagline")}</small>
          </span>
        </Link>
        <WorkspaceSwitcher
          busy={workspaceBusy}
          canSwitch={Boolean(canSwitchWorkspace)}
          currentName={
            session?.organization?.name || t("shell.defaultWorkspace")
          }
          error={workspaceError}
          onSwitch={switchWorkspace}
          organizations={organizations}
        />
        <nav aria-label={t("shell.primaryNavigation")} className="nav-group">
          <section className="nav-section">
            <span className="nav-heading">{t("shell.dailyWork")}</span>
            <NavigationItem active={pathname === "/" || pathname === "/today"} href="/today">
              <Activity size={17} />
              {t("nav.today")}
            </NavigationItem>
            <NavigationItem active={monitoringActive} href="/registry">
              <Landmark size={17} />
              {t("nav.monitoring")}
            </NavigationItem>
            <NavigationItem
              active={pathname.startsWith("/monitoring-profiles")}
              href="/monitoring-profiles"
            >
              <Radar size={17} />
              {legalProfilesCopy[locale].title}
            </NavigationItem>
            <NavigationItem active={pathname === "/topics"} href="/topics">
              <Radar size={17} />
              {t("nav.topics")}
            </NavigationItem>
            <NavigationItem active={pathname === "/impact"} href="/impact">
              <Inbox size={17} />
              {t("nav.impact")}
            </NavigationItem>
            <NavigationItem active={pathname === "/discover"} href="/discover">
              <FileSearch size={17} />
              {t("nav.discover")}
            </NavigationItem>
            <NavigationItem
              active={pathname === "/influence"}
              href="/influence"
            >
              <GitFork size={17} />
              {influenceCopy[locale].title}
            </NavigationItem>
            <NavigationItem active={pathname === "/sources"} href="/sources">
              <Globe2 size={17} />
              {t("nav.sources")}
            </NavigationItem>
          </section>
          <MonitoringNavigation pathname={pathname} />
          <ProductDestinations
            current="platform"
            copy={productNavigationCopy[locale]}
          />
          <section className="nav-section">
            <span className="nav-heading">{t("shell.workspaceSettings")}</span>
            {workspaceItems}
          </section>
          {(canManage || isPlatformAdmin) && (
            <details
              className="nav-admin"
              onToggle={(event) =>
                setAdministrationOpen(event.currentTarget.open)
              }
              open={administrationOpen}
            >
              <summary>
                <ShieldCheck size={15} />
                {t("shell.administration")}
                <ChevronDown size={13} />
              </summary>
              <div className="nav-section nav-admin-items">
                {administrationItems}
              </div>
            </details>
          )}
        </nav>
        <div className="sidebar-bottom">
          <div className="model-card" role="status">
            <span className={`status-dot ${error ? "!hl-tone-danger0" : ""}`} />
            <div>
              <strong>
                {error ? t("shell.apiUnavailable") : t("shell.systemStatus")}
              </strong>
              <span>
                {health?.apertus.configured
                  ? t("shell.localAiReady")
                  : t("shell.localAiUnavailable")}
              </span>
            </div>
          </div>
          <p className="text-xs muted leading-relaxed">
            {t("shell.evidencePromise")}
          </p>
          <a
            href="https://github.com/HappyMiha/helvetic-lens"
            target="_blank"
            rel="noreferrer"
            className="text-xs flex items-center gap-2 muted mt-4"
          >
            <CircleHelp size={14} />
            {t("shell.documentation")}
            <ArrowUpRight size={12} />
          </a>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <span className="text-xs muted">
            {t("shell.workspace")} <span className="mx-3">/</span>
            <span className="text-foreground">{section}</span>
          </span>
          <div className="flex items-center gap-2 sm:gap-5">
            <NotificationCentre />
            <ThemeControl locale={locale} className="native-theme-control" />
            <LanguageSelector compact />
            <span id="marvin-resume-slot" />
            <span className="hidden sm:inline text-xs">
              <span
                className={`status-dot ${error ? "!hl-tone-danger0" : ""}`}
              />
              {error
                ? t("shell.apiUnavailable")
                : health
                  ? t("shell.connected", { database: health.database })
                  : t("shell.connecting")}
            </span>
            {session?.authenticated ? (
              <button
                className="avatar"
                title={t("shell.signOut", { name: session.user?.name || "" })}
                onClick={() => void signOut()}
                type="button"
              >
                {(session.user?.name || "HL")
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </button>
            ) : (
              <span className="avatar">HL</span>
            )}
          </div>
        </header>
        <nav aria-label={t("shell.mobileNavigation")} className="mobile-nav">
          <NavigationItem active={pathname === "/" || pathname === "/today"} href="/today">
            <Activity size={15} />
            <span>{t("mobileNav.today")}</span>
          </NavigationItem>
          <NavigationItem active={monitoringActive} href="/registry">
            <Landmark size={15} />
            <span>{t("mobileNav.monitoring")}</span>
          </NavigationItem>
          <NavigationItem active={pathname === "/impact"} href="/impact">
            <Inbox size={15} />
            <span>{t("mobileNav.impact")}</span>
          </NavigationItem>
          <NavigationItem active={pathname === "/discover"} href="/discover">
            <FileSearch size={15} />
            <span>{t("mobileNav.discover")}</span>
          </NavigationItem>
          <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-current={mobileOverflowActive ? "page" : undefined}
                aria-label={t("shell.mobileMenuLabel", {
                  destination: mobileOverflowLabel,
                })}
                className={`mobile-nav-more ${mobileOverflowActive ? "active" : ""}`}
              >
                <MoreHorizontal size={16} />
                <span className="mobile-nav-more-label">
                  {mobileOverflowActive
                    ? pathname === "/assistant-history"
                      ? t("companion.name")
                      : mobileOverflowLabel
                    : t("mobileNav.more")}
                </span>
              </button>
            </DialogTrigger>
            <DialogContent
              className="mobile-nav-menu translate-x-0 translate-y-0"
              ref={mobileMenuRef}
              aria-describedby={undefined}
              onEscapeKeyDown={(event) => {
                // Escape closes the nested workspace selector first, not both layers.
                const trigger =
                  mobileMenuRef.current?.querySelector<HTMLButtonElement>(
                    '.workspace-switcher button[aria-expanded="true"]',
                  );
                if (trigger) {
                  event.preventDefault();
                  trigger.click();
                  trigger.focus();
                }
              }}
              onCloseAutoFocus={(event) => {
                if (!window.matchMedia("(max-width: 900px)").matches) {
                  event.preventDefault();
                  document
                    .getElementById("main-content")
                    ?.focus({ preventScroll: true });
                }
              }}
            >
              <DialogTitle className="pr-12 text-left">
                {t("shell.mobileNavigation")}
              </DialogTitle>
              <span className="nav-heading">{t("shell.dailyWork")}</span>
              <NavigationItem
                active={pathname === "/influence"}
                href="/influence"
              >
                <GitFork size={15} />
                {influenceCopy[locale].title}
              </NavigationItem>
              <NavigationItem active={pathname === "/sources"} href="/sources">
                <Globe2 size={15} />
                {t("nav.sources")}
              </NavigationItem>
              <NavigationItem
                active={pathname.startsWith("/monitoring-profiles")}
                href="/monitoring-profiles"
              >
                <Radar size={17} />
                {legalProfilesCopy[locale].title}
              </NavigationItem>
              <NavigationItem active={pathname === "/topics"} href="/topics">
                <Radar size={15} />
                {t("nav.topics")}
              </NavigationItem>
              <MonitoringNavigation pathname={pathname} />
              <ProductDestinations
                current="platform"
                copy={productNavigationCopy[locale]}
              />
              <span className="nav-heading">
                {t("shell.workspaceSettings")}
              </span>
              <WorkspaceSwitcher
                busy={workspaceBusy}
                canSwitch={Boolean(canSwitchWorkspace)}
                currentName={
                  session?.organization?.name || t("shell.defaultWorkspace")
                }
                error={workspaceError}
                mobile
                onSwitch={switchWorkspace}
                organizations={organizations}
              />
              {workspaceItems}
              {(canManage || isPlatformAdmin) && (
                <>
                  <span className="nav-heading">
                    {t("shell.administration")}
                  </span>
                  {administrationItems}
                </>
              )}
            </DialogContent>
          </Dialog>
        </nav>
        <div
          id="main-content"
          tabIndex={-1}
          className={`content ${wide ? "content-wide" : ""}`}
        >
          {error && <ErrorNote message={t("shell.apiError")} />}
          {session?.authenticated && session.role === "viewer" && (
            <div className="mb-5 rounded-xl border hl-tone-success px-4 py-3 text-sm">
              <strong>{t("shell.readOnlyTitle")}</strong>{" "}
              {t("shell.readOnlyBody")}
            </div>
          )}
          {showContextHelp && <SectionHelp />}
          {children}
          <footer className="workspace-footer">
            <ShieldCheck size={13} />
            {t("shell.footer")}
          </footer>
        </div>
      </main>
      {showContextHelp && (
        <>
          {pathname !== "/assistant-history" &&
            (session?.authenticated || session?.anonymous_development) && (
              <MarvinCompanion
                key={`${session?.organization?.id || "local-development"}:${session?.user?.id || "local-development"}`}
                localAiReady={Boolean(health?.apertus.configured)}
                onOpenChange={setAssistantOpen}
                open={assistantOpen}
              />
            )}
        </>
      )}
    </div>
  );
}
