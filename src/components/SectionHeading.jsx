import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * Editorial Section Heading conforming to RUMA design principles.
 * Eyebrow (Latin, Playfair, tracked) -> Persian title (Estedad) -> optional subtitle (muted).
 * Supports start-aligned (default) and centered variant (Aurelie look), plus optional action link or custom controls.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  link,
  align = 'start',
  actions,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`mb-10 md:mb-14 ${
        isCentered
          ? 'mx-auto flex max-w-2xl flex-col items-center text-center'
          : 'flex flex-col md:flex-row md:items-end md:justify-between gap-6'
      } ${className}`}
    >
      <div className={isCentered ? 'text-center' : 'max-w-xl'}>
        {eyebrow && (
          <p className="eyebrow inline-block">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="mt-2 font-heading text-[26px] font-semibold leading-[36px] text-espresso lg:text-[34px] lg:leading-[46px] text-balance">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="mt-2 text-sm leading-6 text-muted md:text-base">
            {subtitle}
          </p>
        )}
      </div>

      {(link || actions) && (
        <div
          className={`flex shrink-0 items-center gap-4 ${
            isCentered ? 'mt-6' : 'self-start md:self-end'
          }`}
        >
          {link && (
            <Link
              to={link.to}
              className="group link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-copper transition-colors duration-150 hover:text-espresso"
            >
              <span>{link.label || 'مشاهده همه'}</span>
              <ArrowLeft
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </Link>
          )}
          {actions}
        </div>
      )}
    </div>
  );
}
