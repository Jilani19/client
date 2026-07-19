import React from "react";
import Link from "next/link";
import { cn } from "../../lib/cn";

interface NavigationItemProps {
  href: string;
  label: string;
  isActive?: boolean;
  className?: string;
  onClick?: () => void;
  isExternal?: boolean;
}

export function NavigationItem({ href, label, isActive, className, onClick, isExternal }: NavigationItemProps) {
  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "text-[13px] font-bold transition-all px-4 py-2 rounded-lg",
        isActive 
          ? "border-2 border-[#1e3a8a] text-[#1e3a8a] bg-transparent" 
          : "text-slate-600 hover:text-slate-900 border-2 border-transparent",
        className
      )}
      aria-current={isActive ? "page" : undefined}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}
