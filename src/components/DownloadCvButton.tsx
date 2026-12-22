import { useState } from 'react';
import { Check, Download, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface DownloadCvButtonProps {
  label?: string;
  className?: string;
  iconClassName?: string;
  onAfterClick?: () => void;
}

const PDF_MAGIC = [0x25, 0x50, 0x44, 0x46, 0x2d]; // "%PDF-"

function isValidPdfBytes(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < PDF_MAGIC.length) {
    return false;
  }
  const header = new Uint8Array(buffer, 0, PDF_MAGIC.length);
  return PDF_MAGIC.every((byte, idx) => header[idx] === byte);
}

export function DownloadCvButton({
  label = 'Download CV',
  className = '',
  iconClassName = 'h-3.5 w-3.5 shrink-0',
  onAfterClick,
}: DownloadCvButtonProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const handleDownload = async () => {
    if (status === 'loading') {
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch(PROFILE.cvPdfPath, {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const buffer = await response.arrayBuffer();
      if (!isValidPdfBytes(buffer)) {
        throw new Error('Response is not a valid PDF document');
      }

      const blob = new Blob([buffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = PROFILE.cvDownloadName;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 10000);

      setStatus('done');
      window.setTimeout(() => setStatus('idle'), 2400);
      onAfterClick?.();
    } catch {
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={status === 'loading'}
      aria-live="polite"
      className={`${className} disabled:cursor-wait disabled:opacity-80`}
    >
      {status === 'loading' ? (
        <>
          <Loader2 className={`${iconClassName} animate-spin`} />
          Preparing PDF...
        </>
      ) : status === 'done' ? (
        <>
          <Check className={iconClassName} />
          CV Downloaded
        </>
      ) : status === 'error' ? (
        <>
          <Download className={iconClassName} />
          Retry Download
        </>
      ) : (
        <>
          <Download className={iconClassName} />
          {label}
        </>
      )}
    </button>
  );
}
