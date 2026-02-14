import Link from "next/link";
import { forwardRef } from "react";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function baseClasses({ variant, size }: { variant: NonNullable<CommonProps["variant"]>; size: NonNullable<CommonProps["size"]> }) {
  const sizes: Record<NonNullable<CommonProps["size"]>, string> = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-5 text-sm",
    lg: "h-14 px-6 text-base",
  };

  const variants: Record<NonNullable<CommonProps["variant"]>, string> = {
    primary:
      "bg-[var(--green)] text-black hover:bg-[var(--green-2)] glow focus-ring",
    secondary:
      "bg-white/8 text-white hover:bg-white/12 border border-white/10 focus-ring",
    ghost:
      "bg-transparent text-white/80 hover:text-white hover:bg-white/6 focus-ring",
  };

  return cx(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition will-change-transform active:translate-y-[1px]",
    sizes[size],
    variants[variant]
  );
}

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonAsButton
>(function ButtonImpl(props, ref) {
  const { variant = "primary", size = "md", className, ...rest } = props;
  return (
    <button ref={ref} className={cx(baseClasses({ variant, size }), className)} {...rest} />
  );
});

export function ButtonLink(props: ButtonAsLink) {
  const { variant = "primary", size = "md", className, href, ...rest } = props;
  return (
    <Link
      href={href}
      className={cx(baseClasses({ variant, size }), className)}
      {...rest}
    />
  );
}
