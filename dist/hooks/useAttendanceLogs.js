import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { AttendanceLogsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useAttendanceLogs = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useAttendanceLogs', params], () => wrapServiceWithCatch(AttendanceLogsService.list({
        attendance_category: params === null || params === void 0 ? void 0 : params.attendanceCategory,
        attendance_type: params === null || params === void 0 ? void 0 : params.attendanceType,
        branch_id: params === null || params === void 0 ? void 0 : params.branchId,
        employee_id: params === null || params === void 0 ? void 0 : params.employeeId,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        time_range: params === null || params === void 0 ? void 0 : params.timeRange,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useAttendanceLogCreate = () => useMutation(({ accountCode, attendanceCategory, branchId, pin }) => AttendanceLogsService.create({
    account_code: accountCode,
    attendance_category: attendanceCategory,
    branch_id: branchId,
    pin,
}));
export default useAttendanceLogs;
