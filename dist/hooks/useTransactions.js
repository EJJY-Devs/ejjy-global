import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, timeRangeTypes } from '../globals';
import { TransactionsService } from '../services';
import { standardRound } from '../utils';
import { wrapServiceWithCatch } from './helper';
const useTransactions = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useTransactions',
        params === null || params === void 0 ? void 0 : params.pageSize,
        params === null || params === void 0 ? void 0 : params.page,
        params === null || params === void 0 ? void 0 : params.branchId,
        params === null || params === void 0 ? void 0 : params.branchMachineId,
        params === null || params === void 0 ? void 0 : params.discountCode,
        params === null || params === void 0 ? void 0 : params.discountName,
        params === null || params === void 0 ? void 0 : params.isAdjusted,
        params === null || params === void 0 ? void 0 : params.modeOfPayment,
        params === null || params === void 0 ? void 0 : params.payorCreditorAccountId,
        params === null || params === void 0 ? void 0 : params.statuses,
        params === null || params === void 0 ? void 0 : params.tellerId,
        params === null || params === void 0 ? void 0 : params.timeRange,
    ], () => wrapServiceWithCatch(TransactionsService.list({
        branch_id: params === null || params === void 0 ? void 0 : params.branchId,
        branch_machine_id: params === null || params === void 0 ? void 0 : params.branchMachineId,
        discount_code: params === null || params === void 0 ? void 0 : params.discountCode,
        discount_name: params === null || params === void 0 ? void 0 : params.discountName,
        is_adjusted: params === null || params === void 0 ? void 0 : params.isAdjusted,
        mode_of_payment: params === null || params === void 0 ? void 0 : params.modeOfPayment,
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
        payor_creditor_account_id: params === null || params === void 0 ? void 0 : params.payorCreditorAccountId,
        statuses: params === null || params === void 0 ? void 0 : params.statuses,
        teller_id: params === null || params === void 0 ? void 0 : params.tellerId,
        time_range: (params === null || params === void 0 ? void 0 : params.timeRange) || timeRangeTypes.DAILY,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useTransactionRetrieve = (data) => {
    const { id, options, serviceOptions } = data;
    const idType = typeof id;
    return useQuery(['useTransactionRetrieve', id], () => TransactionsService.retrieve(id, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL), Object.assign({ enabled: idType === 'number' || idType === 'string' }, options));
};
export const useTransactionComputeDiscount = () => useMutation(({ branchProducts, discountAmount, discountOptionId }) => TransactionsService.compute({
    branch_products: branchProducts,
    discount_amount: discountAmount,
    discount_option_id: discountOptionId,
}));
export const useTransactionCreate = () => useMutation(({ branchMachineId, client, customerAccountId, overallDiscount = 0, previousVoidedTransactionId, status, tellerId, invoiceType, }) => TransactionsService.create({
    branch_machine_id: branchMachineId,
    client,
    customer_account_id: customerAccountId,
    overall_discount: standardRound(Number(overallDiscount)),
    previous_voided_transaction_id: previousVoidedTransactionId,
    status,
    teller_id: tellerId,
    invoice_type: invoiceType,
}));
export const useTransactionPay = () => useMutation(({ amountTendered, branchMachineId, cashierUserId, creditPaymentAuthorizerId, creditorAccountId, discountAuthorizerId, discountAmount, discountOptionAdditionalFieldsValues, discountOptionId, transactionId, mode, products, }) => TransactionsService.pay({
    amount_tendered: amountTendered,
    branch_machine_id: branchMachineId,
    cashier_user_id: cashierUserId,
    credit_payment_authorizer_id: creditPaymentAuthorizerId,
    creditor_account_id: creditorAccountId,
    discount_authorizer_id: discountAuthorizerId,
    discount_amount: discountAmount,
    discount_option_additional_fields_values: discountOptionAdditionalFieldsValues,
    discount_option_id: discountOptionId,
    transaction_id: transactionId,
    mode: mode,
    products: products,
}));
export const useTransactionEdit = () => useMutation(({ id, products, overallDiscount, status }) => TransactionsService.update({
    id,
    products,
    overall_discount: overallDiscount,
    status,
}));
export const useTransactionVoid = () => useMutation(({ id, branchMachineId, cashierUserId, voidAuthorizerId }) => TransactionsService.void({
    id,
    branch_machine_id: branchMachineId,
    cashier_user_id: cashierUserId,
    void_authorizer_id: voidAuthorizerId,
}));
export const useTransactionDelete = () => useMutation((id) => TransactionsService.delete(id));
export default useTransactions;
