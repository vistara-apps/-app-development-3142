import React from 'react'

const Textarea = ({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  rows = 3,
  className = '',
  ...props 
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-textPrimary mb-2">
          {label}
        </label>
      )}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-textPrimary resize-vertical"
        {...props}
      />
    </div>
  )
}

export default Textarea