import { Link, useLocation } from "@tanstack/react-router";
import { LogOut, Settings2, Sprout } from "lucide-react";
import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { navigationSections } from "@/lib/church-modules";
import { initialsOf, useChurchSettings } from "@/lib/church-settings";

function Navigation() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const { setOpenMobile } = useSidebar();

  return (
    <>
      {navigationSections.map((section) => (
        <SidebarGroup key={section.title}>
          <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {section.items.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.title}
                    className="h-10 rounded-xl data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:shadow-soft"
                  >
                    <Link to={item.href} onClick={() => setOpenMobile(false)}>
                      <item.icon aria-hidden="true" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const { settings } = useChurchSettings();
  const current = navigationSections
    .flatMap((section) => section.items)
    .find((item) => item.href === pathname);
  const displayName = settings.adminName || "Church admin";

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-3">
          <Link to="/dashboard" className="flex items-center gap-3 rounded-xl p-1">
            <BrandMark className="size-9 group-data-[collapsible=icon]:size-8" />
            <span className="min-w-0 group-data-[collapsible=icon]:hidden">
              <span className="block truncate font-display text-base font-semibold text-sidebar-foreground">
                {settings.churchName}
              </span>
              <span className="block truncate text-xs text-muted-foreground">Church office</span>
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <Navigation />
        </SidebarContent>
        <SidebarFooter className="p-3 group-data-[collapsible=icon]:hidden">
          <div className="rounded-2xl border border-sidebar-border bg-card p-3 text-xs text-muted-foreground">
            <p className="flex items-center gap-2 font-medium text-foreground">
              <Sprout className="size-4 text-success" aria-hidden="true" />
              Preview workspace
            </p>
            <p className="mt-1">Records you add stay until you refresh the page.</p>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="min-w-0 bg-warm-glow">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md sm:px-6">
          <SidebarTrigger className="size-9 rounded-xl" />
          <p className="min-w-0 flex-1 truncate font-display text-lg font-semibold text-foreground">
            {current?.title ?? settings.churchName}
          </p>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="shrink-0 rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Open account menu"
            >
              <Avatar className="size-9">
                <AvatarFallback className="bg-accent text-sm font-semibold text-accent-foreground">
                  {initialsOf(settings.adminName || settings.churchName)}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl">
              <DropdownMenuLabel>
                <span className="block truncate">{displayName}</span>
                <span className="block truncate text-xs font-normal text-muted-foreground">
                  {settings.churchName}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/settings">
                  <Settings2 aria-hidden="true" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/">
                  <LogOut aria-hidden="true" />
                  Sign out
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <div className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
