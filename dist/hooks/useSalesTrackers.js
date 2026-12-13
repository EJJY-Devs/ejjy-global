import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { SalesTrackerService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useSalesTrackers = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useSalesTracker', params], () => wrapServiceWithCatch(SalesTrackerService.list({
        branch_machine_id: params === null || params === void 0 ? void 0 : params.branchMachineId,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useSalesTrackerReset = () => useMutation(({ branchMachineId }) => SalesTrackerService.reset({
    branch_machine_id: branchMachineId,
}));
export default useSalesTrackers;
