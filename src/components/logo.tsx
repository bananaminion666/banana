import * as React from 'react';
import { cn } from '@/lib/utils';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Pak Purbaya AI Logo</title>
      <g fill="currentColor">
        {/* Peci/Songkok */}
        <path d="M4.5 8C4.5 7.17157 5.17157 6.5 6 6.5H18C18.8284 6.5 19.5 7.17157 19.5 8V11H4.5V8Z" />
        {/* Face */}
        <path d="M4.5 12H19.5V17C19.5 19.4853 17.4853 21.5 15 21.5H9C6.51472 21.5 4.5 19.4853 4.5 17V12Z" />
      </g>
    </svg>
  );
}
