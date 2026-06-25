// Lightweight inline SVG icon set (stroke-based, inherits currentColor).
const paths = {
  tooth: 'M12 5c-2 0-3-1-5-1s-3 0-4 2c-1 4 0 9 2 13 1 2 2 3 3 1l1-4c.3-1 1.7-1 2 0l1 4c1 2 2 1 3-1 2-4 3-9 2-13-1-2-2-2-4-2s-3 1-5 1',
  sparkle: 'M12 3l1.8 4.7L18 9.5l-4.2 1.8L12 16l-1.8-4.7L6 9.5l4.2-1.8L12 3zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z',
  sun: 'M12 4v2m0 12v2M4 12H2m20 0h-2M6 6L4.5 4.5M18 18l1.5 1.5M6 18l-1.5 1.5M18 6l1.5-1.5M12 8a4 4 0 100 8 4 4 0 000-8z',
  shield: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z',
  anchor: 'M12 7a2 2 0 100-4 2 2 0 000 4zm0 0v14m0 0c-3.5 0-6-2.5-6-6m6 6c3.5 0 6-2.5 6-6M4 11h4m8 0h4',
  bolt: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z',
  heart: 'M12 20s-7-4.6-9.3-9C1 7.7 2.6 5 5.5 5 7.5 5 9 6.3 12 9c3-2.7 4.5-4 6.5-4 2.9 0 4.5 2.7 2.8 6-2.3 4.4-9.3 9-9.3 9z',
  badge: 'M12 3l2.4 1.8 3-.2 1 2.8 2.4 1.8-1 2.8 1 2.8-2.4 1.8-1 2.8-3-.2L12 21l-2.4-1.8-3 .2-1-2.8L3.2 15l1-2.8-1-2.8 2.4-1.8 1-2.8 3 .2L12 3z',
  tech: 'M4 5h16v10H4V5zm0 10l-1 4h18l-1-4M9 9l2 2 4-4',
  wallet: 'M3 7h15a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm0 0V6a2 2 0 012-2h11M17 13h.01',
  phone: 'M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z',
  pin: 'M12 21s-6-5.5-6-10a6 6 0 1112 0c0 4.5-6 10-6 10zm0-7.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  clock: 'M12 7v5l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z',
  mail: 'M3 6h18v12H3V6zm0 0l9 7 9-7',
  check: 'M5 13l4 4L19 7',
  arrow: 'M5 12h14m-6-6l6 6-6 6',
  star: 'M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 21l1.1-6.5L2.6 9.8l6.5-.9L12 3z',
  quote: 'M7 7h4v4c0 3-2 5-4 6m6-10h4v4c0 3-2 5-4 6',
  doc: 'M7 3h7l5 5v13H7V3zm7 0v5h5M9.5 13h5m-5 3.5h5',
  download: 'M12 4v10m0 0l-4-4m4 4l4-4M5 19h14',
  print: 'M7 8V3h10v5M7 17H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2h-2m-10 0h10v4H7v-4z',
}

export default function Icon({ name, className = 'h-6 w-6', filled = false }) {
  const d = paths[name] || paths.check
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}
