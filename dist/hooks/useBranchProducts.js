import { useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { BranchProductsService } from '../services';
import { wrapServiceWithCatch } from './helper';
export const useBranchProducts = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useBranchProducts', params], () => wrapServiceWithCatch(BranchProductsService.list({
        branch_id: params === null || params === void 0 ? void 0 : params.branchId,
        identifier: params === null || params === void 0 ? void 0 : params.identifier,
        is_shown_in_scale_list: params === null || params === void 0 ? void 0 : params.isShownInScaleList,
        is_sold_in_branch: params === null || params === void 0 ? void 0 : params.isSoldInBranch,
        ordering: params === null || params === void 0 ? void 0 : params.ordering,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        search: params === null || params === void 0 ? void 0 : params.search,
        unit_of_measurement: params === null || params === void 0 ? void 0 : params.unitOfMeasurement,
        barcode: params === null || params === void 0 ? void 0 : params.barcode,
        search_by: params === null || params === void 0 ? void 0 : params.searchBy,
        show_purchases: params === null || params === void 0 ? void 0 : params.showPurchases,
        show_expenses: params === null || params === void 0 ? void 0 : params.showExpenses,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
