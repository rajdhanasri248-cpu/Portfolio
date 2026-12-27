import type { SVGProps } from 'react';

type LogoProps = SVGProps<SVGSVGElement>;

export function GoogleLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function IcpcLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      {/* Iconic ICPC three-balloon triad */}
      <line x1="7" y1="11.5" x2="11" y2="21" stroke="#a1a1aa" strokeWidth="1" />
      <line x1="12" y1="9.5" x2="12" y2="21" stroke="#a1a1aa" strokeWidth="1" />
      <line x1="17" y1="11.5" x2="13" y2="21" stroke="#a1a1aa" strokeWidth="1" />
      <ellipse cx="7" cy="8.5" rx="3.4" ry="4" fill="#3B82F6" />
      <ellipse cx="17" cy="8.5" rx="3.4" ry="4" fill="#EF4444" />
      <ellipse cx="12" cy="6.2" rx="3.5" ry="4.2" fill="#FACC15" />
    </svg>
  );
}

export function ECellLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      {/* Minimal geometric entrepreneurship bulb / venture spark */}
      <path
        fill="none"
        stroke="#c4b5fd"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17h6M10 20h4M12 3a6 6 0 0 0-3.5 10.88c.65.47 1 1.19 1 1.97V16h5v-.15c0-.78.35-1.5 1-1.97A6 6 0 0 0 12 3z"
      />
      <path
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m10 11 1.5-2.5L13 11l1.5-2"
      />
    </svg>
  );
}

export function IsroLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      {/* Stylized space orbital arcs inspired by ISRO */}
      <path
        fill="none"
        stroke="#38BDF8"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M3.5 17.5C6.5 9.5 13 5 20.5 6"
      />
      <path
        fill="none"
        stroke="#F97316"
        strokeWidth="1.9"
        strokeLinecap="round"
        d="M5 20c4.5-6.5 10-9.5 16-8.5"
      />
      <path
        fill="#F97316"
        d="M15.8 4.2 19 3l-1.2 3.2-.6-1.4-1.4-.6z"
      />
      <circle cx="12" cy="12" r="2.2" fill="#e4e4e7" />
    </svg>
  );
}

export function IeeeLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      {/* Iconic IEEE diamond kite & vertical arrow */}
      <path
        fill="none"
        stroke="#0EA5E9"
        strokeWidth="1.7"
        strokeLinejoin="round"
        d="M12 2.5 21 12l-9 9.5L3 12 12 2.5z"
      />
      <line x1="12" y1="6.2" x2="12" y2="17.8" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
      <path
        fill="none"
        stroke="#e0f2fe"
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M8 10.5c2.2 1.8 5.8 1.8 8 0M8 13.8c2.2-1.8 5.8-1.8 8 0"
      />
    </svg>
  );
}

export function LeetCodeLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      <path
        fill="#FFA116"
        d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z"
      />
      <path
        fill="#B3B1B0"
        d="M10.619 13.605h9.865a1.384 1.384 0 1 0 0-2.768h-9.865a1.384 1.384 0 1 0 0 2.768z"
      />
    </svg>
  );
}

export function CodeChefLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      {/* Clean minimalist chef hat emblem */}
      <path
        fill="#D4A373"
        d="M6.8 14.5h10.4l-.6 5.2a1.4 1.4 0 0 1-1.4 1.3H8.8a1.4 1.4 0 0 1-1.4-1.3l-.6-5.2z"
        opacity="0.22"
      />
      <path
        fill="none"
        stroke="#D4A373"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 14.5V19a1.5 1.5 0 0 0 1.5 1.5h7A1.5 1.5 0 0 0 17 19v-4.5M7 14.5a4 4 0 0 1-.8-7.9A4.5 4.5 0 0 1 12 3a4.5 4.5 0 0 1 5.8 3.6A4 4 0 0 1 17 14.5H7z"
      />
      <line x1="9.5" y1="17.5" x2="14.5" y2="17.5" stroke="#e4e4e7" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function SalesforceLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      <path
        fill="#00A1E0"
        d="M10.1 6.3a4.6 4.6 0 0 1 3.7-1.9c1.9 0 3.6 1.2 4.3 2.9a3.8 3.8 0 0 1 1.4-.3 3.9 3.9 0 0 1 0 7.8H6a3.4 3.4 0 0 1-.4-6.8 4.1 4.1 0 0 1 4.5-1.7z"
      />
    </svg>
  );
}

export function MongoDbLogo({ className = 'w-5 h-5', ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      <path
        fill="#10AA50"
        d="M12.2 2.2s-.1-.2-.2 0c-.6 1.2-4.8 5.2-4.8 10.6 0 3.8 2.4 6.5 4.3 7.6l.3 1.9c0 .1.1.2.2.2s.2-.1.2-.2l.3-1.9c1.9-1.1 4.3-3.8 4.3-7.6 0-5.4-4-9.4-4.6-10.6z"
      />
      <path
        fill="#B8E986"
        opacity="0.45"
        d="M12 3.1v17.1c1.7-1 3.8-3.4 3.8-7 0-4.8-3.1-8.6-3.8-10.1z"
      />
    </svg>
  );
}

export function OrgLogoBadge({
  name,
  size = 'md',
}: {
  name: string;
  size?: 'sm' | 'md';
}) {
  const boxClass = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-10 h-10 rounded-xl';
  const iconClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  const renderIcon = () => {
    const key = name.toLowerCase();
    if (key.includes('google')) return <GoogleLogo className={iconClass} />;
    if (key.includes('icpc')) return <IcpcLogo className={iconClass} />;
    if (key.includes('e-cell') || key.includes('secretary'))
      return <ECellLogo className={iconClass} />;
    if (key.includes('isro')) return <IsroLogo className={iconClass} />;
    if (key.includes('ieee')) return <IeeeLogo className={iconClass} />;
    if (key.includes('leetcode')) return <LeetCodeLogo className={iconClass} />;
    if (key.includes('codechef')) return <CodeChefLogo className={iconClass} />;
    if (key.includes('salesforce')) return <SalesforceLogo className={iconClass} />;
    if (key.includes('mongodb')) return <MongoDbLogo className={iconClass} />;
    return <GoogleLogo className={iconClass} />;
  };

  return (
    <span
      className={`${boxClass} inline-flex items-center justify-center bg-[#12121A] border border-white/10 shrink-0`}
    >
      {renderIcon()}
    </span>
  );
}
