import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { CashieringSessionsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useCashieringSessions = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useCashieringSessions', params], () => wrapServiceWithCatch(CashieringSessionsService.list({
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
export const useCashieringSessionRetrieve = (data) => {
    const { id, options, serviceOptions } = data;
    return useQuery(['useCashieringSessionRetrieve'], () => wrapServiceWithCatch(CashieringSessionsService.retrieve(id, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ enabled: typeof id === 'number' }, options));
};
export const useCashieringSessionValidate = (options) => useMutation((id) => CashieringSessionsService.validate(id), options);
export const useCashieringSessionStart = (options) => useMutation(({ branchMachineId, branchMachineRegistrationCount, login, password, pin }) => CashieringSessionsService.start({
    branch_machine_id: branchMachineId,
    branch_machine_registration_count: branchMachineRegistrationCount,
    login,
    password,
    pin,
}), options);
export const useCashieringSessionEnd = (options) => useMutation(({ id, branchMachineId, isAutomaticallyClosed }) => CashieringSessionsService.end({
    id,
    branch_machine_id: branchMachineId,
    is_automatically_closed: isAutomaticallyClosed,
}), options);
export default useCashieringSessions;
