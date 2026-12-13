import { AxiosResponse } from 'axios';
import { CamelCasedProperties } from 'type-fest';
import { ComputeDiscountResponse, Params } from '../services/TransactionsService';
import { AxiosErrorResponse, QueryResponse } from '../services/interfaces';
import { Transaction } from '../types';
import { UseListQuery, UseRetrieveQuery } from './inteface';
declare const useTransactions: (data?: UseListQuery<Transaction, CamelCasedProperties<Params>>) => import("react-query").UseQueryResult<QueryResponse<Transaction>, Error>;
interface UseTransactionRetrieveQuery<T> extends Omit<UseRetrieveQuery<T>, 'id'> {
    id: number | string;
}
export declare const useTransactionRetrieve: (data: UseTransactionRetrieveQuery<Transaction>) => import("react-query").UseQueryResult<Transaction, unknown>;
export declare const useTransactionComputeDiscount: () => import("react-query").UseMutationResult<AxiosResponse<ComputeDiscountResponse, any, {}, any>, AxiosErrorResponse<any>, {
    branchProducts: {
        id: number;
        quantity: number;
    }[];
    discountAmount: string;
    discountOptionId: number;
}, unknown>;
export declare const useTransactionCreate: () => import("react-query").UseMutationResult<AxiosResponse<Transaction, any, {}, any>, AxiosErrorResponse<any>, {
    branchMachineId: number;
    client?: {
        name?: string;
        address?: string;
        tin?: string;
    } | undefined;
    customerAccountId?: number | undefined;
    overallDiscount?: string | undefined;
    previousVoidedTransactionId?: number | undefined;
    status?: string | undefined;
    tellerId: number;
    invoiceType: string;
}, unknown>;
export declare const useTransactionPay: () => import("react-query").UseMutationResult<AxiosResponse<Transaction, any, {}, any>, AxiosErrorResponse<any>, {
    amountTendered: string;
    branchMachineId?: number | undefined;
    cashierUserId: number;
    creditPaymentAuthorizerId?: number | undefined;
    creditorAccountId?: number | undefined;
    discountAuthorizerId?: number | undefined;
    discountAmount?: number | undefined;
    discountOptionAdditionalFieldsValues?: string | undefined;
    discountOptionId?: string | undefined;
    transactionId: number;
    mode: string;
    products: import("..").CashieringTransactionProduct[];
}, unknown>;
export declare const useTransactionEdit: () => import("react-query").UseMutationResult<AxiosResponse<Transaction, any, {}, any>, AxiosErrorResponse<any>, {
    id: number;
    products: import("../services/TransactionsService").TransactionProductEdit[];
    overallDiscount?: number | undefined;
    status?: string | undefined;
}, unknown>;
export declare const useTransactionVoid: () => import("react-query").UseMutationResult<AxiosResponse<Transaction, any, {}, any>, AxiosErrorResponse<any>, {
    id: number;
    branchMachineId: number;
    cashierUserId: number;
    voidAuthorizerId: number;
}, unknown>;
export declare const useTransactionDelete: () => import("react-query").UseMutationResult<AxiosResponse<void, any, {}, any>, AxiosErrorResponse<any>, number, unknown>;
export default useTransactions;
