function Button({ children, type, variant }) {
  const styles = {
    primary: 'border border-transparent bg-linear-to-r from-[#8b18d5] to-[#4f46e5] text-white hover:brightness-95',
    secondary: 'border border-[#dedede] bg-white text-gray-900 hover:bg-gray-50',
  }

  return (
    <button
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-[6px] px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-violet-600 ${styles[variant]}`}
      type={type}
    >
      {children}
    </button>
  )
}

export default Button
