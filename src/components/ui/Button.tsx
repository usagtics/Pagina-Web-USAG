import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "inverse";
  className?: string;
}

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark border border-transparent",
  outline:
    "bg-white text-brand border border-brand/30 hover:border-brand hover:bg-brand-light/50",
  inverse: "bg-white text-brand hover:bg-slate-100 border border-transparent",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
