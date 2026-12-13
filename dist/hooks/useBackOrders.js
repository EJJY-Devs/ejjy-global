import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { DeliveryReceiptService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useDeliveryReceipt = (data = {}) => {
    const { params, options } = data;
    return useQuery(['useDeliveryReceipt', params], () => wrapServiceWithCatch(DeliveryReceiptService.list({
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        transaction_id: params === null || params === void 0 ? void 0 : params.transactionId,
        type: params === null || params === void 0 ? void 0 : params.type,
    })), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useDeliveryReceiptRetrieve = (data) => {
    const { id, options, serviceOptions } = data;
    return useQuery(['useDeliveryReceiptRetrieve', id], () => wrapServiceWithCatch(DeliveryReceiptService.retrieve(id, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ enabled: typeof id === 'number' }, options));
};
export const useDeliveryReceiptCreate = () => useMutation(({ senderId, encodedById, transactionId, products, type }) => DeliveryReceiptService.create({
    sender_id: senderId,
    encoded_by_id: encodedById,
    transaction_id: transactionId,
    products,
    type,
}));
export default useDeliveryReceipt;
