export default function Button({ href, variant = "primary", children, ...rest }) {
  const className = `btn btn--${variant}`;
  const external = href?.startsWith("http");

  if (!href) {
    return (
      <button type="button" className={className} {...rest}>
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
