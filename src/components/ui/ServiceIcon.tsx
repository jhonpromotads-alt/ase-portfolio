import type { ServiceIconName } from '../../types/service'

interface Props {
  name: ServiceIconName
}

const PATHS: Record<ServiceIconName, React.ReactNode> = {
  'talking-head': (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
    </>
  ),
  motion: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  thumbnail: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m21 16-5-5-8 8" />
    </>
  ),
  'short-form': (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  gaming: (
    <>
      <path d="M6 11h4M8 9v4" />
      <circle cx="15" cy="12" r="0.8" />
      <circle cx="17.5" cy="10" r="0.8" />
      <path d="M7 6h10a4 4 0 0 1 4 4v4a3 3 0 0 1-5.2 2L14.5 14.5h-5L8.2 16A3 3 0 0 1 3 14v-4a4 4 0 0 1 4-4Z" />
    </>
  ),
}

export default function ServiceIcon({ name }: Props) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  )
}
