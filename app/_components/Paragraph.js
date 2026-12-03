export default function Paragraph({ children, className }) {
  return <p className={`mb-8  ${className || ""}`}>{children}</p>;
}
