
import type { SVGProps } from 'react';

export function DancingMan(props: SVGProps<SVGSVGElement>) {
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
      {/* Head */}
      <circle cx="12" cy="5" r="3" fill="#FFD700" stroke="none" />
      
      {/* Body */}
      <path d="M12 8v5" stroke="#4169E1" strokeWidth="3" />
      
      {/* Arms */}
      <path d="M9 11l-4 2" stroke="#FF6347" strokeWidth="2.5" />
      <path d="M15 11l4 2" stroke="#FF6347" strokeWidth="2.5" />
      
      {/* Legs */}
      <path d="M12 13l-3 5" stroke="#32CD32" strokeWidth="3" />
      <path d="M12 13l3 5" stroke="#32CD32" strokeWidth="3" />
    </svg>
  );
}
