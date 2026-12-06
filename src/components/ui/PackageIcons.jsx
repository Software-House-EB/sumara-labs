import React, { useId } from 'react';

/* Full-colour illustration for the package card corner. */

export function FlameIcon(props) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 80" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}-outer`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a1f" />
          <stop offset="0.55" stopColor="#ff7a18" />
          <stop offset="1" stopColor="#f4511e" />
        </linearGradient>
        <linearGradient id={`${id}-inner`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffa726" />
          <stop offset="1" stopColor="#ffd54f" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id}-outer)`}
        d="M31 2C34 14 43 20 49 28C50 25 51 22 51 19C58 27 62 38 62 49C62 66 49 78 32 78C15 78 2 66 2 49C2 40 5 32 11 26C11 31 13 35 17 37C16 22 22 10 31 2Z"
      />
      <path
        fill={`url(#${id}-inner)`}
        d="M33 31C35 40 48 47 48 61C48 71 41 78 32 78C23 78 16 71 16 62C16 56 18 51 22 47C22 51 24 54 27 55C26 45 28 37 33 31Z"
      />
      <path fill="#fff3b0" d="M32 55C35 61 41 64 41 70C41 75 37 78 32 78C27 78 23 75 23 70C23 64 29 61 32 55Z" />
    </svg>
  );
}
