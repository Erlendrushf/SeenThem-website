import { createElement } from 'react'

/* Selected Lucide paths from the shared SeenThem icon set (lucide-static v0.468.0, ISC). */
const icons = {
  concert: [
    ['circle', { cx: '8', cy: '18', r: '4' }],
    ['path', { d: 'M12 18V2l7 4' }],
  ],
  band: [
    ['path', { d: 'm11.9 12.1 4.514-4.514' }],
    ['path', { d: 'M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z' }],
    ['path', { d: 'm6 16 2 2' }],
    ['path', { d: 'M8.2 9.9C8.7 8.8 9.8 8 11 8c2.8 0 5 2.2 5 5 0 1.2-.8 2.3-1.9 2.8l-.9.4A2 2 0 0 0 12 18a4 4 0 0 1-4 4c-3.3 0-6-2.7-6-6a4 4 0 0 1 4-4 2 2 0 0 0 1.8-1.2z' }],
    ['circle', { cx: '11.5', cy: '12.5', r: '.5', fill: 'currentColor' }],
  ],
  festival: [
    ['path', { d: 'M3.5 21 14 3' }],
    ['path', { d: 'M20.5 21 10 3' }],
    ['path', { d: 'M15.5 21 12 15l-3.5 6' }],
    ['path', { d: 'M2 21h20' }],
  ],
  friends: [
    ['path', { d: 'M16 21v-2a4 4 0 0 0-3-3.87' }],
    ['path', { d: 'M22 21v-2a4 4 0 0 0-3-3.87' }],
    ['circle', { cx: '9', cy: '7', r: '4' }],
    ['path', { d: 'M15 3.13a4 4 0 0 1 0 7.75' }],
    ['path', { d: 'M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2' }],
  ],
  stats: [
    ['path', { d: 'M3 3v18h18' }],
    ['path', { d: 'M18 17V9' }],
    ['path', { d: 'M13 17V5' }],
    ['path', { d: 'M8 17v-3' }],
  ],
  location: [
    ['path', { d: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z' }],
    ['circle', { cx: '12', cy: '10', r: '2.5' }],
  ],
  date: [
    ['path', { d: 'M8 2v4' }],
    ['path', { d: 'M16 2v4' }],
    ['rect', { width: '18', height: '18', x: '3', y: '4', rx: '2' }],
    ['path', { d: 'M3 10h18' }],
  ],
  rating: [
    ['path', { d: 'm12 3 2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.92 1.06-6.2L3 9.53l6.22-.9L12 3Z' }],
  ],
}

function Icon({ name, className = '' }) {
  const shapes = icons[name]
  if (!shapes) throw new Error(`Unknown SeenThem icon: ${name}`)

  return (
    <svg
      className={`st-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shapes.map(([tag, props], index) => createElement(tag, { ...props, key: index }))}
    </svg>
  )
}

export default Icon
