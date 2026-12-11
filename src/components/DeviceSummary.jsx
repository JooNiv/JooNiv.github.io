import React from 'react'
import { StatusPillLoading } from './Loading.jsx'

const PILL = 'inline-flex h-[25px] items-center justify-center border-[0.5px] px-2 text-[14px] font-bold'

const Stat = ({ value, label }) => (
  <p className='flex flex-col'>
    <span className='text-[28px] font-bold leading-none'>{value}</span>
    <span className='text-[12px] text-on-surface-muted'>{label}</span>
  </p>
)

export const DeviceStats = ({ qubits, queue }) => (
  <div className='flex gap-8'>
    <Stat value={qubits} label='qubits' />
    {queue !== undefined && <Stat value={queue} label={queue === 1 ? 'job in queue' : 'jobs in queue'} />}
  </div>
)

export const DeviceSpecs = ({ basis, topology }) => (
  <dl className='grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[14px]'>
    <dt className='text-on-surface-muted'>Basis gates</dt>
    <dd>{basis}</dd>
    <dt className='text-on-surface-muted'>Topology</dt>
    <dd>{topology}</dd>
  </dl>
)

export const DevicePills = ({ health, pulse, loading }) => (
  <div className='flex flex-wrap gap-2'>
    {loading ? (
      <StatusPillLoading />
    ) : health ? (
      <span className={`${PILL} min-w-[88px] border-[#204303] bg-[#B9DC9C] text-[#204303]`}><span className='sr-only'>Service status: </span>Online</span>
    ) : (
      <span className={`${PILL} min-w-[88px] border-[#7E0707] bg-[#F8CECE] text-[#7E0707]`}><span className='sr-only'>Service status: </span>Offline</span>
    )}
    {pulse === 'True' && <span className={`${PILL} border-primary text-primary`}>Pulse access</span>}
  </div>
)
