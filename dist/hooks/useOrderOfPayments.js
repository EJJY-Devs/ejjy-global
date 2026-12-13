import { useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, timeRangeTypes } from '../globals';
import { OrderOfPaymentsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useOrderOfPayments = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useOrderOfPayments',
        params === null || params === void 0 ? void 0 : params.isPending,
        params === null || params === void 0 ? void 0 : params.page,
        params === null || params === void 0 ? void 0 : params.pageSize,
        params === null || params === void 0 ? void 0 : params.payorId,
        params === null || params === void 0 ? void 0 : params.timeRange,
    ], () => wrapServiceWithCatch(OrderOfPaymentsService.list({
        is_pending: params === null || params === void 0 ? void 0 : params.isPending,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        payor_id: params === null || params === void 0 ? void 0 : params.payorId,
        time_range: (params === null || params === void 0 ? void 0 : params.timeRange) || timeRangeTypes.DAILY,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export default useOrderOfPayments;
