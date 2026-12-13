import { useQuery } from 'react-query';
import { timeRangeTypes } from '../globals';
import { TransactionProductsService } from '../services';
import { wrapServiceWithCatch } from './helper';
export const useTransactionProducts = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useTransactionProducts',
        params === null || params === void 0 ? void 0 : params.isVatExempted,
        params === null || params === void 0 ? void 0 : params.orNumber,
        params === null || params === void 0 ? void 0 : params.page,
        params === null || params === void 0 ? void 0 : params.pageSize,
        params === null || params === void 0 ? void 0 : params.statuses,
        params === null || params === void 0 ? void 0 : params.timeRange,
        params === null || params === void 0 ? void 0 : params.branchId,
    ], () => wrapServiceWithCatch(TransactionProductsService.list({
        is_vat_exempted: params === null || params === void 0 ? void 0 : params.isVatExempted,
        or_number: params === null || params === void 0 ? void 0 : params.orNumber,
        page_size: params === null || params === void 0 ? void 0 : params.pageSize,
        page: params === null || params === void 0 ? void 0 : params.page,
        statuses: params === null || params === void 0 ? void 0 : params.statuses,
        time_range: (params === null || params === void 0 ? void 0 : params.timeRange) || timeRangeTypes.DAILY,
        branch_id: params === null || params === void 0 ? void 0 : params.branchId,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export default useTransactionProducts;
