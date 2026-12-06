import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import italicize from './italicize';

/**
 * Site-wide button: rounded rectangle, label + arrow.
 *
 * Props:
 *   to         internal route (renders <Link>)
 *   href       external / mailto / hash link (renders <a>)
 *   (neither)  renders a <button>; pass type/onClick as usual
 *   variant    'primary' (solid blue) | 'secondary' (outline only)
 *              | 'neutral' (white / graphite) | 'ghost' (text only)
 *   size       'sm' | 'md' | 'lg'
 *   onDark     true when placed on a dark background
 *   block      full width
 *   arrow      show the trailing arrow (default false)
 *   icon       custom trailing lucide icon component (overrides arrow)
 */
export default function ArrowLink({
  to,
  href,
  children,
  variant = 'primary',
  size = 'md',
  onDark = false,
  block = false,
  arrow = false,
  icon: Icon,
  className = '',
  ...rest
}) {
  const { lang } = useLanguage();
  const cls = [
    'ui-btn',
    `ui-btn--${variant}`,
    size !== 'md' && `ui-btn--${size}`,
    onDark && 'ui-btn--dark',
    block && 'ui-btn--block',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{italicize(children, lang)}</span>
      {Icon ? <Icon strokeWidth={2} aria-hidden="true" /> : arrow && <ArrowRight strokeWidth={2} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
