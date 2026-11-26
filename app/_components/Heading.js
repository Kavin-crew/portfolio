const levelStyles = {
  h1: "text-h1 font-bold text-(--text-light-grey-heading) dark:text-(--text-dark-grey-heading)",
  h2: "text-h2 font-bold",
  h3: "text-lg font-semibold",
  h4: "text-base font-semibold",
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
      className={`tracking-tight leading-tight ${appliedStyle} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}
