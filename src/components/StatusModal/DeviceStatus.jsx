import React from 'react';
import { DeviceStats, DeviceSpecs, DevicePills } from '../DeviceSummary.jsx';

export const DeviceStatus = (props) => {

    const { deviceData, devicesWithStatus, statusLoading } = props;
    const device = devicesWithStatus.find(d => d.device_id === deviceData.device_id);

    return (
        <div className='flex flex-col gap-4 pb-8'>
            <DeviceStats qubits={deviceData.qubits} queue={device?.queue} />
            <DeviceSpecs basis={deviceData.basis} topology={deviceData.topology} />
            <DevicePills health={device?.health} pulse={deviceData.pulse} loading={statusLoading} />
        </div>
    )

}
