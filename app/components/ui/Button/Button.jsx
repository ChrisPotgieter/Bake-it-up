import styles from "./Button.module.css";

export default function Button({
  children,
  variant = "primary",
  icon,
  href,
  onClick,
  type = "button",
  disabled = false,
  className: extraClassName = "",
}) {
  const className = `${styles.button} ${
    variant === "secondary" ? styles.secondary : styles.primary
  } ${disabled ? styles.disabled : ""} ${extraClassName}`.trim();

  const content = (
    <div className={styles.content}>
      <span className={styles.label}>{children}</span>
      {icon && <span className={styles.icon}>{icon}</span>}
    </div>
  );

  if (href && !disabled) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}