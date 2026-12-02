const levelStyles = {
  h1: "text-fs-h1 font-bold",
  h2: "text-fs-h2 font-bold",
  h3: "text-fs-h3 font-semibold",
  h4: "text-fs-base font-semibold",
};

export default function Heading({
  as: Tag = "h2",
  variant,
  children,
  className = "",
  ...props
}) {
  // Allows you to render a semantic <h1> while styling it like an <h2> if needed
  const appliedStyle = levelStyles[variant || Tag] || levelStyles.h2;

  return (
    <Tag
      className={`tracking-tight leading-tight text-(--color-heading) ${appliedStyle} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}
