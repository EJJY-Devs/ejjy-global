import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, timeRangeTypes } from '../globals';
import { DeliveryInvoiceService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useDeliveryInvoices = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useDeliveryInvoices',
        params === null || params === void 0 ? void 0 : params.page,
        params === null || params === void 0 ? void 0 : params.pageSize,
        params === null || params === void 0 ? void 0 : params.branchMachineId,
        params === null || params === void 0 ? void 0 : params.timeRange,
    ], () => wrapServiceWithCatch(DeliveryInvoiceService.list({
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        branch_machine_id: params === null || params === void 0 ? void 0 : params.branchMachineId,
        time_range: (params === null || params === void 0 ? void 0 : params.timeRange) || timeRangeTypes.DAILY,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useDeliveryInvoiceRetrieve = (data) => {
    const { id, options, serviceOptions } = data;
    const idType = typeof id;
    return useQuery(['useDeliveryInvoiceRetrieve', id], () => DeliveryInvoiceService.retrieve(id, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL), Object.assign({ enabled: idType === 'number' || idType === 'string' }, options));
};
export const useDeliveryInvoiceCreate = (data) => useMutation((body) => DeliveryInvoiceService.create({
    teller_id: body.tellerId,
    authorizer_id: body.authorizerId,
    creditor_account_id: body.creditorAccountId,
    branch_machine_id: body.branchMachineId,
    products: body.products,
}), data === null || data === void 0 ? void 0 : data.options);
export default useDeliveryInvoices;
