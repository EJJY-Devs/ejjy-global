import { useMutation, useQuery, useQueryClient } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import DailySalesService from '../services/DailySalesService';
import { wrapServiceWithCatch } from './helper';
const useDailySales = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useDailySales',
        params === null || params === void 0 ? void 0 : params.branchMachineId,
        params === null || params === void 0 ? void 0 : params.branchMachineName,
        params === null || params === void 0 ? void 0 : params.isWithDailySalesData,
        params === null || params === void 0 ? void 0 : params.pageSize,
        params === null || params === void 0 ? void 0 : params.page,
        params === null || params === void 0 ? void 0 : params.timeRange,
    ], () => wrapServiceWithCatch(DailySalesService.list({
        branch_machine_id: params === null || params === void 0 ? void 0 : params.branchMachineId,
        branch_machine_name: params === null || params === void 0 ? void 0 : params.branchMachineName,
        is_with_daily_sales_data: params === null || params === void 0 ? void 0 : params.isWithDailySalesData,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        time_range: params === null || params === void 0 ? void 0 : params.timeRange,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useDailySalesCreate = () => {
    const queryClient = useQueryClient();
    return useMutation(({ cashieringSessionIds, generatedById: userId }) => DailySalesService.create({
        generated_by_id: userId,
        cashiering_session_ids: cashieringSessionIds,
    }), {
        onSuccess: () => {
            queryClient.invalidateQueries('useDailySales');
        },
    });
};
export default useDailySales;
