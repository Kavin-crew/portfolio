import Link from "next/link";

export default function Button({
  variant = "primary",
  className = "",
  children,
  href,
}) {
  const baseStyles =
    "text-button inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border font-medium transition-colors transition transition-transform duration-300";

  const variants = {
    primary:
      "bg-(--bg-light-purple) border-(--bg-light-purple) hover:bg-violet-800 bg-[#7f22fe] hover:bg-[#6d14e8] text-[#efefef] dark:text-[#efefef] shadow-[0_4px_20px_-2px_rgba(127,34,254,0.45)] hover:shadow-[0_6px_28px_0px_rgba(127,34,254,0.65)] hover:-translate-y-0.5",
    secondary:
      "bg-transparent text-(--text-light-grey) border-(--text-light-grey)/50 dark:text-(--text-dark-grey) dark:border-(--text-dark-grey) hover:bg-[#F4F4F5] dark:hover:bg-[#27272A] hover:-translate-y-0.5",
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
