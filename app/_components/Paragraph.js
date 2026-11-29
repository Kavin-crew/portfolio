export default function Paragraph({ children, className }) {
  return (
    <p className={`mb-8 font-normal text-(--color-body) ${className || ""}`}>
      {children}
    </p>
  );
}
