import React, { useState } from 'react'

const DynamicForm = ({ fieldsConfig, buttonText = "Submit", onSubmitAction }) => {
  // 1. Automatically initialize local state dynamically based on the passed field keys
  const [formData, setFormData] = useState(() => {
    const initialState = {}
    fieldsConfig.forEach(field => {
      initialState[field.name] = ""
    })
    return initialState
  })

  // 2. Universal handle change function tracking user keystrokes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // 3. Form submission trigger
  const handleSubmit = (e) => {
    e.preventDefault()
    // Pass the completed form data back up to the parent component
    onSubmitAction(formData)
    
    // Clear the form fields completely after submission
    const clearedState = {}
    fieldsConfig.forEach(field => { clearedState[field.name] = "" })
    setFormData(clearedState)
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
      {fieldsConfig.map((field) => (
        <div key={field.name} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {/* Field Label Title */}
          <label style={{ fontWeight: 'bold', fontSize: '14px' }}>{field.label}</label>

          {/* DYNAMIC CHECK: If type is 'textarea', output a Textarea HTML tag */}
          {field.type === 'textarea' ? (
            <textarea
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleChange}
              required={field.required}
              rows={4}
              style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', color: '#000', fontFamily: 'sans-serif' }}
            />
          ) : (
            /* OTHERWISE: Output a standard standard Input HTML tag */
            <input
              type={field.type || 'text'}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleChange}
              required={field.required}
              style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', color: '#000' }}
            />
          )}
        </div>
      ))}

      {/* Dynamic Button element */}
      <button 
        type="submit" 
        style={{ backgroundColor: '#E50914', color: '#fff', border: 'none', padding: '12px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}
      >
        {buttonText}
      </button>
    </form>
  )
}

export default DynamicForm