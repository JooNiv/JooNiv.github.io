import React from 'react'
import { CSpinner } from '@cscfi/csc-ui-react'

// Matches the Online/Offline pill footprint so cards don't jump.
export const StatusPillLoading = () => (
  <span className='inline-flex h-[25px] min-w-[88px] items-center justify-center border-[0.5px] border-[#3F3F3F] bg-[#E4E4E4] px-2 text-[14px] font-bold text-[#3F3F3F] animate-pulse'>Loading...</span>
)

export const LoadingBlock = (props) => (
  <div className={`flex items-center justify-center gap-3 py-8 ${props.className || ''}`}>
    <CSpinner size={24} thickness={2} />
    <p className='text-[14px] text-gray-600 dark:text-on-surface-muted'>{props.label || 'Loading…'}</p>
  </div>
)

export const ErrorBlock = (props) => (
  <div className={`flex items-center justify-center py-8 ${props.className || ''}`}>
    <p className='text-[14px] text-[#7E0707] dark:text-red-300'>{props.label || 'Data is currently unavailable.'}</p>
  </div>
)
