import { useMutation, useQuery } from 'react-query';
import { BranchMachinesService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useBranchMachines = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useBranchMachines', params], () => wrapServiceWithCatch(BranchMachinesService.list({
        branch_id: params === null || params === void 0 ? void 0 : params.branchId,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useBranchMachineRetrieve = (data) => {
    const { id, options, serviceOptions } = data;
    return useQuery(['useBranchMachineRetrieve', id], () => wrapServiceWithCatch(BranchMachinesService.retrieve(id, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ enabled: typeof id === 'number' }, options));
};
export const useBranchMachinePing = () => useMutation(({ onlineBranchMachineId, onlineApiUrlOverride }) => BranchMachinesService.ping({
    online_branch_machine_id: onlineBranchMachineId,
    online_api_url_override: onlineApiUrlOverride,
}));
export const useBranchMachineCreate = (options, baseURL) => useMutation(({ branchId, machineIdentificationNumber, name, permitToUse, serverUrl, storageSerialNumber, type, ptuDateIssued, }) => BranchMachinesService.create({
    branch_id: branchId,
    machine_identification_number: machineIdentificationNumber,
    name,
    permit_to_use: permitToUse,
    server_url: serverUrl,
    storage_serial_number: storageSerialNumber,
    type,
    ptu_date_issued: ptuDateIssued,
}, baseURL), options);
export const useBranchMachineEdit = (options, baseURL) => useMutation(({ id, branchId, machineIdentificationNumber, name, permitToUse, serverUrl, storageSerialNumber, type, ptuDateIssued, }) => BranchMachinesService.edit(id, {
    branch_id: branchId,
    machine_identification_number: machineIdentificationNumber,
    name,
    permit_to_use: permitToUse,
    server_url: serverUrl,
    storage_serial_number: storageSerialNumber,
    type,
    ptu_date_issued: ptuDateIssued,
}, baseURL), options);
export const useBranchMachineDelete = (options, baseURL) => useMutation((id) => BranchMachinesService.delete(id, baseURL), options);
export default useBranchMachines;
