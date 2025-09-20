import React from 'react'

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-700 focus:ring-primary',
  secondary: 'bg-gray-100 text-textPrimary hover:bg-gray-200 focus:ring-gray-500',
  outline: 'border border-gray-300 text-textPrimary hover:bg-gray-50 focus:ring-primary',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center font-medium rounded-md
        focus:outline-none focus:ring-2 focus:ring-offset-2
        transition-colors duration-150
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}