import React from 'react'
import DynamicForm from '../components/DynamicForm'

const schema = [
  { name: 'firstName', label: 'First name', type: 'text' },
  { name: 'lastName', label: 'Last name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email', gridColumn: '1 / 3' },
  { name: 'role', label: 'Role', type: 'select', options: [{value:'admin', label:'Admin'},{value:'user', label:'User'}] }
]

const FormDemo = () => {
  const handleSubmit = (values) => {
    alert(JSON.stringify(values, null, 2))
  }

  return (
    <div style={{padding: '20px 40px'}}>
      <h2>Dynamic Form Demo</h2>
      <DynamicForm schema={schema} layout={{columns:2, gap:12}} onSubmit={handleSubmit} />
    </div>
  )
}

export default FormDemo
