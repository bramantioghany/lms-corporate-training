export default function Button({ children, href = "#", variant = "primary" }) {
  const styles =
    variant === "primary"
      ? "btn-primary"
      : "rounded-lg border border-brand-600 px-5 py-2.5 font-medium text-brand-600 hover:bg-brand-50";
  return <a href={href} className={styles}>{children}</a>;
}