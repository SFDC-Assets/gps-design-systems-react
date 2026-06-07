import { sanitizeHref } from '../../utils/sanitizeHref';

export interface DownloadProps {
  href: string;
  filename: string;
  fileType?: string;
  fileSize?: string;
  description?: string;
  download?: string | boolean;
  lang?: string;
  className?: string;
}

function extractExtension(href: string): string | null {
  const match = href.match(/\.([a-zA-Z0-9]+)(?:\?|#|$)/);
  return match ? match[1].toUpperCase() : null;
}

export function Download({
  href,
  filename,
  fileType,
  fileSize,
  description,
  download = true,
  lang,
  className,
}: DownloadProps) {
  const detectedType = fileType ?? extractExtension(href);
  const ariaLabel = [filename, detectedType, fileSize].filter(Boolean).join(' — ');

  const downloadAttr = download === false
    ? undefined
    : typeof download === 'string'
      ? download
      : true;

  return (
    <div className={['usa-download', className].filter(Boolean).join(' ')}>
      <a
        href={sanitizeHref(href)}
        className="usa-download__link"
        aria-label={ariaLabel}
        lang={lang}
        {...(downloadAttr !== undefined ? { download: downloadAttr === true ? '' : downloadAttr } : {})}
      >
        <span className="usa-download__filename">{filename}</span>
        {detectedType && (
          <span className="usa-tag usa-download__type">{detectedType}</span>
        )}
        {fileSize && (
          <span className="usa-download__size">{fileSize}</span>
        )}
      </a>
      {description && (
        <p className="usa-download__description">{description}</p>
      )}
    </div>
  );
}
