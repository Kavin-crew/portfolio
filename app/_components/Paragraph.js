export default function Paragraph({ children, className }) {
  return (
    <p
      className={`mb-8 font-normal text-(--text-light-grey) dark:text-(--text-dark-grey) ${
        className || ""
      }`}
    >
      {children}
    </p>
  );
}
