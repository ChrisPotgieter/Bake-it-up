import styles from "./Button.module.css";

export default function Button({
  children,
  variant = "primary",
  icon,
  href,
  onClick,
  type = "button",
}) {
  const className = `${styles.button} ${
    variant === "secondary" ? styles.secondary : styles.primary
  }`;

  const content = (
    <div className={styles.content}>
      <span className={styles.label}>{children}</span>

      {icon && (
        <span className={styles.icon}>
          {icon}
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
    >
      {content}
    </button>
  );
}