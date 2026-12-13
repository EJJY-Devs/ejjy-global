import { useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { AccountsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useAccounts = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useAccounts',
        params === null || params === void 0 ? void 0 : params.accountCode,
        params === null || params === void 0 ? void 0 : params.pageSize,
        params === null || params === void 0 ? void 0 : params.page,
        params === null || params === void 0 ? void 0 : params.search,
        params === null || params === void 0 ? void 0 : params.type,
        params === null || params === void 0 ? void 0 : params.withCreditRegistration,
        params === null || params === void 0 ? void 0 : params.withSupplierRegistration,
    ], () => wrapServiceWithCatch(AccountsService.list({
        account_code: params === null || params === void 0 ? void 0 : params.accountCode,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        search: params === null || params === void 0 ? void 0 : params.search,
        type: params === null || params === void 0 ? void 0 : params.type,
        with_credit_registration: params === null || params === void 0 ? void 0 : params.withCreditRegistration,
        with_supplier_registration: params === null || params === void 0 ? void 0 : params.withSupplierRegistration,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useAccountRetrieve = (data) => {
    const { id, options, serviceOptions } = data;
    return useQuery(['useAccountRetrieve', id], () => wrapServiceWithCatch(AccountsService.retrieve(id, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ enabled: typeof id === 'number' }, options));
};
export default useAccounts;
