import { useMutation, useQuery, useQueryClient } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { ZReadReportsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useZReadReports = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useZReadReports', params], () => wrapServiceWithCatch(ZReadReportsService.list({
        branch_machine_id: params === null || params === void 0 ? void 0 : params.branchMachineId,
        branch_machine_name: params === null || params === void 0 ? void 0 : params.branchMachineName,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        time_range: params === null || params === void 0 ? void 0 : params.timeRange,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useZReadReportCreate = () => {
    const queryClient = useQueryClient();
    return useMutation(({ branchMachineId, date, userId }) => ZReadReportsService.create({
        branch_machine_id: branchMachineId,
        date,
        user_id: userId,
    }), {
        onSuccess: () => {
            queryClient.invalidateQueries('useZReadReports');
        },
    });
};
export default useZReadReports;
