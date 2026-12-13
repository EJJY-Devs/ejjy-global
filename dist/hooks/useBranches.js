import { useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { BranchesService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useBranches = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useBranches', params], () => wrapServiceWithCatch(BranchesService.list({
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useBranchRetrieve = (data) => {
    const { id, options, serviceOptions } = data;
    return useQuery(['useBranchRetrieve', id], () => wrapServiceWithCatch(BranchesService.retrieve(id, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ enabled: typeof id === 'number' }, options));
};
export default useBranches;
