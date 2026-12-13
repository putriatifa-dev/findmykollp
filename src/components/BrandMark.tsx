import { useEffect, useState } from 'react';
import type { SocialPlatform } from '../data/landingData';

export const MASCOT_ASSET_PATH =
  '/src/assets/images/findmykol_koala_mascot_1797143208871.jpg';

export function FindMyKolLogo({
  inverted = false,
}: {
  inverted?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="28"
          height="28"
          rx="8"
          fill={inverted ? '#AFBB98' : '#22393C'}
        />
        <path
          d="M8.5 16.5C8.5 12.2 11.7 8.5 16.8 8.5C18.3 8.5 19.5 8.8 19.5 8.8C19.5 8.8 19.8 10 19.8 11.5C19.8 16.5 16.2 19.8 11.8 19.8C10.4 19.8 9.4 19.4 8.5 18.8V16.5Z"
          fill={inverted ? '#22393C' : '#F2D46B'}
        />
        <circle
          cx="14"
          cy="14"
          r="2.2"
          fill={inverted ? '#F2D46B' : '#22393C'}
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#22393C]'
        }`}
      >
        FindMyKOL
      </span>
    </span>
  );
}

export function PlatformIcon({
  platform,
  className = 'w-5 h-5',
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  if (platform === 'Instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (platform === 'TikTok') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M14 4v11.5a3.5 3.5 0 1 1-3-3.46" />
        <path d="M14 4c.8 2.6 2.8 4.4 5.5 4.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <polygon points="10.2,9.2 15.6,12 10.2,14.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Loads the official FindMyKOL koala mascot and removes the solid outer
 * white backdrop via edge flood-fill on an offscreen canvas so the character
 * floats naturally with true alpha transparency over the sage circle.
 */
export function KoalaMascot({ className = '' }: { className?: string }) {
  const [transparentSrc, setTransparentSrc] = useState<string | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = MASCOT_ASSET_PATH;

    img.onload = () => {
      if (!active) return;
      try {
        const w = img.naturalWidth || 800;
        const h = img.naturalHeight || 800;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const isNearWhite = (idx: number) => {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          return r > 234 && g > 234 && b > 234 && max - min < 22;
        };

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const enqueue = (x: number, y: number) => {
          if (x < 0 || y < 0 || x >= w || y >= h) return;
          const pos = y * w + x;
          if (visited[pos]) return;
          if (!isNearWhite(pos * 4)) return;
          visited[pos] = 1;
          queue[tail++] = pos;
        };

        // Seed flood fill from all outer border edges
        for (let x = 0; x < w; x++) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (head < tail) {
          const pos = queue[head++];
          const px = pos % w;
          const py = (pos - px) / w;
          data[pos * 4 + 3] = 0;

          if (px > 0) enqueue(px - 1, py);
          if (px < w - 1) enqueue(px + 1, py);
          if (py > 0) enqueue(px, py - 1);
          if (py < h - 1) enqueue(px, py + 1);
        }

        // Soft 1-pixel edge feathering for crisp anti-aliased outlines
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const pos = y * w + x;
            if (visited[pos]) continue;
            const hasRemovedNeighbor =
              visited[pos - 1] ||
              visited[pos + 1] ||
              visited[pos - w] ||
              visited[pos + w];
            if (hasRemovedNeighbor) {
              const i = pos * 4;
              const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
              if (lum > 205) {
                const factor = Math.max(0, Math.min(1, (250 - lum) / 45));
                data[i + 3] = Math.round(data[i + 3] * factor);
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const pngUrl = canvas.toDataURL('image/png');
        if (active) {
          setTransparentSrc(pngUrl);
        }
      } catch {
        // Fallback to CSS blend mode if canvas extraction is restricted
      }
    };

    img.onerror = () => {
      if (active) setLoadFailed(true);
    };

    return () => {
      active = false;
    };
  }, []);

  if (loadFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-full bg-[#DCE4CE] border border-[#AFBB98] p-8 text-center ${className}`}
      >
        <span className="font-display text-lg font-semibold text-[#22393C]">
          FindMyKOL Mascot
        </span>
        <span className="mt-1 text-sm text-[#46707E]">
          Your KOL, Your Call.
        </span>
      </div>
    );
  }

  return (
    <img
      src={transparentSrc ?? MASCOT_ASSET_PATH}
      alt="FindMyKOL official grey koala mascot wearing a black headset with microphone and holding a smartphone"
      referrerPolicy="no-referrer"
      onError={() => setLoadFailed(true)}
      className={`select-none object-contain ${
        transparentSrc ? '' : 'mix-blend-multiply'
      } ${className}`}
    />
  );
}
