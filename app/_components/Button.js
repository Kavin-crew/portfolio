import Link from "next/link";

export default function Button({
  variant = "primary",
  className = "",
  children,
  href = "#",
}) {
  const baseStyles =
    "text-button inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border font-medium transition-colors transition transition-all transition-transform transition-colors transition-shadow duration-300";

  const variants = {
    primary:
      "bg-(--color-btn-primary) border-(--color-btn-primary) hover:bg-(--color-btn-primary-hover) text-(--color-btn-text) shadow-[0_4px_20px_-2px_rgba(127,34,254,0.05)] hover:shadow-[0_6px_28px_0px_rgba(127,34,254,0.25)] active:bg-(--btn-primary-active)",
    secondary:
      "bg-(--color-btn-sec-bg) border-(--color-btn-sec-border) hover:bg-(--color-btn-sec-hover) text-(--color-btn-sec-text)",
  };

  return (
    <Link
      href={href}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
