"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Boxes, ClipboardMinus } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    {
      label: "داشبورد",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "موجودی",
      href: "/dashboard/inventory",
      icon: Boxes,
    },
    {
        label: "گزارشات",
        href: "/dashboard/reports",
        icon: ClipboardMinus
    }
  ];

  return (
    <aside className="hidden md:block w-64 h-screen bg-slate-950 text-white p-5 border-r border-slate-800">
      
      <h1 className="text-lg font-bold mb-8 text-slate-200">
        سامانه مدیریت انبار
      </h1>

      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          const isActive =
            link.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(link.href);

          return (
            <Button
              key={link.href}
              asChild
              variant="ghost"
              className={`
                w-full justify-start gap-3
                transition
                ${
                  isActive
                    ? "bg-slate-800 text-slate-100"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                }
              `}
            >
              <Link href={link.href}>
                <Icon size={18} />
                {link.label}
              </Link>
            </Button>
          );
        })}
      </nav>
    </aside>
  );
}