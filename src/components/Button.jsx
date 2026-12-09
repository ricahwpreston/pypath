import { Link } from 'react-router-dom'

/**
 * One button style for the whole site.
 * variant: "primary" (the main action), "secondary", or "review".
 * Pass `to` for a link inside PyPath, `href` for an outside link,
 * or neither for a normal <button>.
 */
export default function Button({ variant = 'primary', to, href, className = '', children, ...rest }) {
  const classes = `btn btn-${variant} ${className}`.trim()
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
