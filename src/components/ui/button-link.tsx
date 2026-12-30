import Link from "next/link";
import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

const variants = {
  primary: "bg-leaf text-white hover:bg-leaf-dark",
  light: "bg-white text-ink hover:bg-curtain-light",
  outline: "border-[1.5px] border-current hover:bg-ink/5",
  outlineLight: "border-[1.5px] border-white/60 text-white hover:bg-white/10",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

const baseClasses = [
  "inline-flex min-h-13 items-center justify-center gap-2.5",
  "rounded-full px-7 py-3 font-semibold",
  "transition-colors duration-200",
].join(" ");

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  const classes = classNames(baseClasses, variants[variant], className);
  const isInternal = href.startsWith("/");

  if (isInternal) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const opensNewTab = href.startsWith("http");

  return (
    <a
      href={href}
      className={classes}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
