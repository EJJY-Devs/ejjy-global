import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, timeRangeTypes } from '../globals';
import { CollectionReceiptsService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useCollectionReceipts = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useCollectionReceipts',
        params === null || params === void 0 ? void 0 : params.page,
        params === null || params === void 0 ? void 0 : params.pageSize,
        params === null || params === void 0 ? void 0 : params.payorId,
        params === null || params === void 0 ? void 0 : params.branchMachineId,
        params === null || params === void 0 ? void 0 : params.timeRange,
    ], () => wrapServiceWithCatch(CollectionReceiptsService.list({
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        payor_id: params === null || params === void 0 ? void 0 : params.payorId,
        time_range: (params === null || params === void 0 ? void 0 : params.timeRange) || timeRangeTypes.DAILY,
        branch_machine_id: params === null || params === void 0 ? void 0 : params.branchMachineId,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useCollectionReceiptCreate = (options) => useMutation(({ amount, bankBranch, bankName, branchMachineId, checkDate, checkNumber, createdById, orderOfPaymentId, mode, }) => CollectionReceiptsService.create({
    amount,
    bank_branch: bankBranch,
    bank_name: bankName,
    branch_machine_id: branchMachineId,
    check_date: checkDate,
    check_number: checkNumber,
    created_by_id: createdById,
    order_of_payment_id: orderOfPaymentId,
    mode: mode
}), options);
export default useCollectionReceipts;
