import '../lib/cscUiTheme.js'
import React, { useState } from 'react'
import { CButton, CButtonGroup } from '@cscfi/csc-ui-react'
import { ToolCard } from './ServiceStatus.jsx'

const FILTERS = ['All', 'Software', 'Web', 'Examples']

export const Tools = ({ tools = [] }) => {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? tools : tools.filter(tool => tool.category === filter)

  return (
    <div className='flex flex-col gap-6'>
      <div className='w-full max-w-md'>
        <CButtonGroup value={filter} mandatory size='small' onChange={e => setFilter(e.detail)}>
          {FILTERS.map(f => <CButton key={f} value={f}>{f}</CButton>)}
        </CButtonGroup>
      </div>
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {shown.map(tool => <ToolCard key={tool.name} {...tool} />)}
      </div>
    </div>
  )
}
