"use client";

import Link from "next/link";
import { Menu, LayoutDashboard, Boxes, ClipboardMinus } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

export default function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon">
          <Menu />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-64 [&>button]:left-4 [&>button]:right-auto bg-slate-950 text-white"
      >
        <div className="space-y-6 p-6">
          <h2 className="font-bold text-lg ">سامانه مدیریت انبار</h2>

          <nav className="flex flex-col gap-2">
            <SheetClose asChild>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-muted"
              >
                <LayoutDashboard size={18} />
                داشبورد
              </Link>
            </SheetClose>

            <SheetClose asChild>
              <Link
                href="/dashboard/inventory"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-muted"
              >
                <Boxes size={18} />
                موجودی
              </Link>
            </SheetClose>

            <SheetClose asChild>
              <Link
                href="/dashboard/reports"
                className="flex items-center gap-2 p-2 rounded-md hover:bg-muted"
              >
                <ClipboardMinus size={18} />
                گزارشات
              </Link>
            </SheetClose>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}
