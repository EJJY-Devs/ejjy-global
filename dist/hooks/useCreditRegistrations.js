import { useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { CreditRegistrationsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useCreditRegistrations = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useCreditRegistrations', params], () => wrapServiceWithCatch(CreditRegistrationsService.list({
        search: params === null || params === void 0 ? void 0 : params.search,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export default useCreditRegistrations;
