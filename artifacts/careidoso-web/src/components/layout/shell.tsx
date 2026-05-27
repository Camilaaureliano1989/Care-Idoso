import React from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Shell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Idosos", href: "/idosos", icon: Users },
    { name: "Novo Registro", href: "/idosos/novo", icon: PlusCircle },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <div className="w-full md:w-64 bg-sidebar border-b md:border-r border-sidebar-border flex-shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <Users size={24} />
          </div>
          <span className="font-bold text-xl text-sidebar-foreground tracking-tight">CareIdoso</span>
        </div>
        <nav className="px-4 pb-6 md:pb-0 space-y-1">
          {navigation.map((item) => {
            const isActive = location === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
                data-testid={`nav-${item.name.toLowerCase().replace(" ", "-")}`}
              >
                <item.icon size={18} className={cn(isActive ? "text-primary" : "text-muted-foreground")} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <main className="flex-1 p-6 md:p-8 max-w-6xl mx-auto w-full animate-in fade-in duration-500">
        {children}
      </main>
    </div>
  );
}
