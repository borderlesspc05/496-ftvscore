interface LogoProps {
  className?: string
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center dark:rounded-lg dark:bg-white dark:px-2 dark:py-1 ${className}`}
      aria-label="FTV SCORE"
    >
      <img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        className="h-10 w-auto select-none"
        draggable={false}
      />
    </span>
  )
}
