import { useQuery } from 'react-query';
import { BranchDayAuthorizationsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useBranchDayAuthorizations = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useBranchDayAuthorizations', params], () => wrapServiceWithCatch(BranchDayAuthorizationsService.list({
        branch_id: params === null || params === void 0 ? void 0 : params.branchId,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export default useBranchDayAuthorizations;
