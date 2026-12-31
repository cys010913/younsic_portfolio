
import React from 'react';

interface EmailLinkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const EMAIL_LOCAL = 'cys010913';
const EMAIL_DOMAIN_NAME = 'gmail';
const EMAIL_TLD = 'com';
const EMAIL_FULL = `${EMAIL_LOCAL}@${EMAIL_DOMAIN_NAME}.${EMAIL_TLD}`;

export const EmailLink: React.FC<EmailLinkProps> = ({ variant = 'light', className = '' }) => {
  const themeClasses =
    variant === 'dark'
      ? 'text-white/90 hover:text-white border-white/25 hover:border-white'
      : 'text-black/90 hover:text-black border-black/15 hover:border-black';

  return (
    <a
      href={`mailto:${EMAIL_FULL}`}
      className={`inline-block font-display normal-case tracking-[0.02em] border-b pb-1 transition-colors break-all sm:break-normal ${themeClasses} ${className}`}
    >
      {EMAIL_LOCAL}
      <span className="inline-block px-[0.1em]">@</span>
      {EMAIL_DOMAIN_NAME}
      <span className="inline-block px-[0.08em]">.</span>
      {EMAIL_TLD}
    </a>
  );
};
