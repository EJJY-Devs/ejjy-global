import { useMutation, useQuery, } from 'react-query';
import { DataService } from '../services';
import { wrapServiceWithCatch } from './helper';
export const REFETCH_SYNC_INTERVAL_MS = 60000;
export const useUploadData = (options) => useMutation(({ branchMachineId, isBackOffice, branchId }) => DataService.upload({
    branch_machine_id: branchMachineId,
    is_back_office: isBackOffice,
    branch_id: branchId,
}), options);
export const useInitializeData = (data = {}) => {
    const { params, options } = data;
    return useQuery(['useInitializeData', params], () => wrapServiceWithCatch(DataService.initialize({
        branch_id: params === null || params === void 0 ? void 0 : params.branchId,
        branch_machine_id: params === null || params === void 0 ? void 0 : params.branchMachineId,
    })), Object.assign({ refetchInterval: REFETCH_SYNC_INTERVAL_MS, refetchIntervalInBackground: true, notifyOnChangeProps: ['isLoading'] }, options));
};
