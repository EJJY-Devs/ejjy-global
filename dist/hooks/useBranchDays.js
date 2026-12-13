import { useMutation, useQuery } from 'react-query';
import { BranchDaysService } from '../services';
import { wrapServiceWithCatch } from './helper';
export const useBranchDayRetrieve = (data = {}) => {
    const { options, serviceOptions } = data;
    return useQuery(['useBranchDayRetrieve'], () => wrapServiceWithCatch(BranchDaysService.retrieveToday(serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), options);
};
export const useBranchDayCreate = () => useMutation(({ branchMachineId, startedById }) => BranchDaysService.create({
    branch_machine_id: branchMachineId,
    started_by_id: startedById,
}));
export const useBranchDayEdit = () => useMutation(({ id, branchMachineId, endedById, isAutomaticallyClosed }) => BranchDaysService.edit({
    id,
    branch_machine_id: branchMachineId,
    ended_by_id: endedById,
    is_automatically_closed: isAutomaticallyClosed,
}));
