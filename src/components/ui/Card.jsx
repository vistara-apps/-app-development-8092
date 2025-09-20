import React from 'react'

export default function Card({ children, className = '', title, ...props }) {
  return (
    <div 
      className={`bg-surface rounded-lg shadow-card p-6 ${className}`}
      {...props}
    >
      {title && (
        <h3 className="text-lg font-semibold text-textPrimary mb-4">{title}</h3>
      )}
      {children}
    </div>
  )
}