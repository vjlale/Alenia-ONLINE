import { Link } from 'react-router-dom';

/** Link a un trabajo: los de otro sitio se abren en una pestaña nueva. */
export default function TrabajoLink({ href, children, ...rest }) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} {...rest}>
      {children}
    </Link>
  );
}
