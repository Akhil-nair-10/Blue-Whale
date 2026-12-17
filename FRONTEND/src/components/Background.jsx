
export default function Background({
  children,
  image = true,
  className = "",
}) {
  return (
    <div className={`background-shell ${className}`}>
      {image && <div className="whale-background" />}

      <div className="background-vignette" />
      <div className="crt-overlay" />

      <div className="background-content">
        {children}
      </div>
    </div>
  );
}
