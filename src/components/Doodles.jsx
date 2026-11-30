/* Small hand-drawn style illustrations used beside section headings and in cards. */

const base = {
  fill: 'none',
  stroke: '#1f2328',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const doodles = {
  folder: (
    <>
      <path d="M6 18c0-3 1.5-4.5 4.5-4.5h9l4 4.5h19.5c3 0 4.5 1.5 4.5 4.5v20c0 3-1.5 4.5-4.5 4.5h-32.5C7.5 47 6 45.5 6 42.5z" fill="#ffc7df" />
      <path d="M12 26.5c9-1.2 22-1.4 31 .3" />
      <path d="M45 8l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#e7ff7d" />
    </>
  ),
  briefcase: (
    <>
      <path d="M8 21.5c0-2.5 1.3-4 4-4h32c2.7 0 4 1.5 4 4v20c0 2.7-1.3 4-4 4H12c-2.7 0-4-1.3-4-4z" fill="#afe3ff" />
      <path d="M21 17.5v-3.2c0-2 1-3 3-3h8c2 0 3 1 3 3v3.2" />
      <path d="M8.5 28.5c12 4 27 4 39 0" />
      <path d="M28 25.5v6" />
    </>
  ),
  cap: (
    <>
      <path d="M4 22l24-10 24 10-24 10z" fill="#e7ff7d" />
      <path d="M14 26.5v10.5c4 4 24 4 28 0V26.5" />
      <path d="M48 23.5v13" />
      <circle cx="48" cy="39" r="2.4" fill="#ff5151" />
    </>
  ),
  brackets: (
    <>
      <rect x="6" y="10" width="44" height="36" rx="7" fill="#fee593" />
      <path d="M21 21l-7 7 7 7M35 21l7 7-7 7M30.5 19l-5 18" />
    </>
  ),
  ribbon: (
    <>
      <path d="M20 33l-6 17 7-3 4 6 4-13M36 33l6 17-7-3-4 6-4-13" fill="#afe3ff" />
      <circle cx="28" cy="22" r="14" fill="#ffc7df" />
      <path d="M28 14.5l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5-3.7-3.4 5-.6z" fill="#fff" />
    </>
  ),
  smile: (
    <>
      <circle cx="28" cy="28" r="19" fill="#e7ff7d" />
      <path d="M20.5 32.5c4.5 5 10.5 5 15 0" />
      <path d="M21.5 23v2M34.5 23v2" strokeWidth="3" />
      <path d="M44 9l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#ff8ec4" />
    </>
  ),
  plane: (
    <>
      <path d="M6 27L50 9 39 47l-11-11z" fill="#afe3ff" />
      <path d="M50 9L28 36l-2 12 6-9" />
      <path d="M10 46c4-1 7-3 9-6" strokeDasharray="1 5" />
    </>
  ),
  pen: (
    <>
      <path d="M13 43l3-11 22-22 8 8-22 22z" fill="#ffc7df" />
      <path d="M34 14l8 8M13 43l11-3" />
      <path d="M9 50c10-2 25-2 38 0" />
    </>
  ),
  trophy: (
    <>
      <path d="M18 9h20v12c0 7-4 12-10 12s-10-5-10-12z" fill="#e7ff7d" />
      <path d="M18 13h-6c0 7 3 10 7 10M38 13h6c0 7-3 10-7 10M28 33v7M20 47h16M22.5 40h11v7h-11z" />
    </>
  ),
}

export default function Doodle({ name, size = 56, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" {...base}>
      {doodles[name]}
    </svg>
  )
}

export const GitHubIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  </svg>
)

export const LinkedInIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
)

export const MailIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
  </svg>
)

export const ArrowUpRight = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
)
