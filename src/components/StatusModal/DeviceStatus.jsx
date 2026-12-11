import React from 'react';
import { StatusPillLoading } from '../Loading';

export const DeviceStatus = (props) => {

    const { deviceData, devicesWithStatus, statusLoading } = props;
    const device = devicesWithStatus.find(d => d.device_id === deviceData.device_id);

    return (
        <>
            <div className="flex flex-col justify-start text-[14px]">
                <p className="pb-2"><strong>Qubits:</strong> {deviceData.qubits}</p>
                <p className="pb-2"><strong>Basis gates:</strong> {deviceData.basis}</p>
                <p className="pb-2"><strong>Topology:</strong> {deviceData.topology}</p>
                <p className="pb-2"><strong>Pulse access:</strong> {deviceData.pulse === "True" ? "Yes" : "No"}</p>
                {device?.queue !== undefined && <p className="pb-2"><strong>Queue length:</strong> {device.queue}</p>}
            </div>

            <div className='flex flex-col gap-0 text-[14px] col-span-1 pb-8'>
                <strong>Service status:</strong>
                {statusLoading ? (
                    <StatusPillLoading />
                ) : device?.health ? (
                    <div className='text-center text-[#204303] bg-[#B9DC9C] border-[0.5px] border-[#204303] rounded-[100px] w-[88px] h-[25px]'>
                        <p className='font-bold text-[14px]'>Online</p>
                    </div>
                ) : (
                    <div className='text-center text-[#7E0707] bg-[#F8CECE] border-[0.5px] border-[#7E0707] rounded-[100px] w-[88px] h-[25px]'>
                        <p className='font-bold text-[14px]'>Offline</p>
                    </div>
                )}
            </div>
        </>
    )

}