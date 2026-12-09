// Initials are 1/3 of the circle in every size: 36px / 12px and 72px / 24px
const sizes = {
  sm: 'h-9 w-9 text-xs',
  lg: 'h-18 w-18 text-2xl',
}

export default function Avatar({ initials, size = 'sm' }) {
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-avatar font-bold text-avatar-text ${sizes[size]}`}
    >
      {initials}
    </div>
  )
}