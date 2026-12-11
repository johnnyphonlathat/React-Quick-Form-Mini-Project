function SurveyHeader() {
  return (
    <header className="flex min-h-20 items-center gap-2.5 bg-linear-to-r from-[#8b18d5] to-[#4f46e5] px-6 text-white">
      <svg
        className="h-[22px] w-[22px] shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4" />
      </svg>
      <h1 className="m-0 text-2xl leading-tight font-bold text-inherit">Movie Survey</h1>
    </header>
  )
}

export default SurveyHeader
