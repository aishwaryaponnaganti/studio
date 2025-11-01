import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a5 5 0 0 0-5 5c0 1.8.9 3.4 2.3 4.4" />
      <path d="M12 22a5 5 0 0 0 5-5c0-1.8-.9-3.4-2.3-4.4" />
      <path d="M12 12a5 5 0 0 0 0-10" />
      <path d="M12 12a5 5 0 0 1 0 10" />
      <path d="M2 12a5 5 0 0 1 5-5c1.8 0 3.4.9 4.4 2.3" />
      <path d="M22 12a5 5 0 0 1-5 5c-1.8 0-3.4-.9-4.4-2.3" />
    </svg>
  );
}
