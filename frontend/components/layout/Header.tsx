"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { UserMenu } from "@/components/ui/UserMenu";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const isAuthPage = pathname?.startsWith("/auth");

  if (isAuthPage) return null;

  return (
    <header
      className="
        sticky top-0 z-50 w-full
        bg-zinc-50/95 dark:bg-zinc-900/95
        backdrop-blur-lg
        border-b border-amber-200 dark:border-amber-800
        shadow-md
        transition-all
      "
    >
      <div className="section-horizontal py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="flex items-center gap-3 transition hover:opacity-90"
            >
              <div
                className="
                  h-10 w-10 flex items-center justify-center
                  rounded-xl
                  bg-amber-500
                  text-zinc-900
                  shadow
                "
              >
                <CheckCircle2 className="w-5 h-5" />
              </div>

              {/* TEXT COLOR CHANGE */}
              <h1 className="
                text-2xl font-extrabold tracking-wide
                text-zinc-800 dark:text-zinc-100
              ">
                FlowTasks
              </h1>
            </Link>

            {/* NAV */}
            <nav className="hidden md:flex items-center gap-3">
              <Link
                href="/"
                className={cn(
                  "px-3 py-2 text-sm font-semibold rounded-lg transition",
                  pathname === "/"
                    ? "text-amber-600 border-b-2 border-amber-500"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                )}
              >
                Overview
              </Link>

              <Link
                href="/dashboard"
                className={cn(
                  "px-3 py-2 text-sm font-semibold rounded-lg transition",
                  pathname === "/dashboard"
                    ? "text-amber-600 border-b-2 border-amber-500"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                )}
              >
                Board
              </Link>
            </nav>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <div
              className="
                flex items-center gap-2
                p-1.5 rounded-xl
                bg-stone-100 dark:bg-stone-800
                border border-stone-300 dark:border-stone-700
              "
            >
              <ThemeToggle position="header" />
              <UserMenu />
            </div>

            {!pathname?.includes("/dashboard") && (
              <Link href="/dashboard" className="hidden sm:block">
                {/* BUTTON COLOR CHANGE */}
                <button
                  className="
                    px-5 py-2
                    text-sm font-semibold
                    rounded-xl
                    bg-amber-500
                    text-zinc-900
                    hover:bg-amber-400
                    transition
                    shadow
                  "
                >
                  Open Board
                </button>
              </Link>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
