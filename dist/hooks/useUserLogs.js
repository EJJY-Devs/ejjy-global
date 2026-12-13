import { useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { UserLogsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useUserLogs = (data = {}) => {
    const { params, options } = data;
    return useQuery(['useUserLogs', params], () => wrapServiceWithCatch(UserLogsService.list({
        acting_user_id: params === null || params === void 0 ? void 0 : params.actingUserId,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        time_range: params === null || params === void 0 ? void 0 : params.timeRange,
        type: params === null || params === void 0 ? void 0 : params.type,
    })), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export default useUserLogs;
