import React from 'react'
import { Controller } from 'react-hook-form';

export default function RTE({ name, control, label, defaultValue = "" }) {
  return (
    <div className='w-full'> 
      {label && <label className='inline-block mb-1 pl-1 text-gray-300 font-medium'>{label}</label>}

      <Controller
        name={name || "content"}
        control={control}
        render={({ field: { onChange, value } }) => (
          <textarea
            value={value || defaultValue}
            onChange={onChange}
            className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white outline-none focus:bg-gray-700 focus:ring-2 focus:ring-blue-500 duration-200 border border-gray-700 resize-y min-h-[300px]"
            placeholder="Write your post content here..."
          />
        )}
      />
    </div>
  )
}