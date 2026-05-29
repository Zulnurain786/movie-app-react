import React from 'react'
import '../styles/Skeleton.css'

const SkeletonCard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '180px' }}>
      {/* 1. Mock Movie Poster Card Shape */}
      <div className="skeleton-box" style={{ width: '100%', height: '250px' }} />
      
      {/* 2. Mock Short Text Title Line underneath */}
      <div className="skeleton-box" style={{ width: '70%', height: '16px', borderRadius: '4px' }} />
    </div>
  )
}

export default SkeletonCard