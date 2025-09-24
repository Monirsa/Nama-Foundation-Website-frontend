// app/admin/_components/sidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Terminal, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Events", href: "/admin/events", icon: Calendar },
  { name: "Volunteers", href: "/admin/volunteers", icon: Users },
  { name: "Commands", href: "/admin/commands", icon: Terminal },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col bg-card border-r border-border">
      <img src="/img/logo-2.png" className="" />
      {/* <div className="flex h-16 items-center px-6 border-b border-border"> */}

      {/* <h1 className="text-xl font-semibold text-foreground">NAMA CMS</h1> */}
      {/* </div> */}

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const active =
            pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
              )}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
