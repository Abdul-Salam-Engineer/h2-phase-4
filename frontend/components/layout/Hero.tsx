"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Sparkles } from "lucide-react";

interface HeroProps {
  userName?: string;
  pending?: number;
  onPrimaryAction?: () => void;
}

export default function Hero({
  userName = "User",
  pending = 0,
  onPrimaryAction,
}: HeroProps) {
  return (
    <section className="mb-14 relative z-10">
      {/* TOP LABEL */}
      <div className="flex items-center gap-3 mb-6">
        <div className="
          w-12 h-12 rounded-xl
          bg-amber-100 dark:bg-amber-900/30
          flex items-center justify-center
          text-amber-600
          border border-amber-300 dark:border-amber-700
          shadow
        ">
          <Sparkles className="w-5 h-5" />
        </div>
        <span className="text-xs font-extrabold tracking-widest uppercase text-amber-600">
          Workspace Overview
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start lg:items-center"
      >
        {/* LEFT SIDE CONTENT */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            Hello, <span className="text-amber-600">{userName}</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-xl">
            You currently have{" "}
            <span className="font-semibold text-zinc-900 dark:text-white">{pending}</span>{" "}
            open tasks. Let's focus and get things done efficiently.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={onPrimaryAction}
              className="h-14 px-8 rounded-xl font-semibold bg-amber-500 text-zinc-900 hover:bg-amber-400 shadow-md"
            >
              Create Task
            </Button>

            <Button
              variant="ghost"
              size="md"
              onClick={() => window.scrollTo({ top: 800, behavior: "smooth" })}
              className="h-12 rounded-xl text-zinc-600 dark:text-zinc-300"
            >
              View Board
            </Button>
          </div>
        </div>

        {/* RIGHT SIDE CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="rounded-3xl p-6 bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 shadow-xl">
            <svg
              viewBox="0 0 320 180"
              className="w-full h-36 mb-4"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="heroGradAmber" x1="0" x2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              <rect
                width="100%"
                height="100%"
                fill="url(#heroGradAmber)"
                rx="18"
                ry="18"
              />

              <path
                d="M0 120 C60 40 120 160 180 100 240 40 300 120 320 90"
                fill="none"
                stroke="rgba(245,158,11,0.4)"
                strokeWidth="2"
              />
            </svg>

            <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
              Activity Snapshot
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              A quick overview of your current tasks, progress, and priorities.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
