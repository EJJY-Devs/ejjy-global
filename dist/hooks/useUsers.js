var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { UsersService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useUsers = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useUsers',
        params === null || params === void 0 ? void 0 : params.branchId,
        params === null || params === void 0 ? void 0 : params.isPendingCreateApproval,
        params === null || params === void 0 ? void 0 : params.isPendingUpdateUserTypeApproval,
        params === null || params === void 0 ? void 0 : params.isPendingDeleteApproval,
        params === null || params === void 0 ? void 0 : params.ordering,
        params === null || params === void 0 ? void 0 : params.page,
        params === null || params === void 0 ? void 0 : params.pageSize,
        params === null || params === void 0 ? void 0 : params.search,
    ], () => __awaiter(void 0, void 0, void 0, function* () {
        return wrapServiceWithCatch(UsersService.list({
            branch_id: params === null || params === void 0 ? void 0 : params.branchId,
            ordering: params === null || params === void 0 ? void 0 : params.ordering,
            page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
            page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
            is_pending_create_approval: params === null || params === void 0 ? void 0 : params.isPendingCreateApproval,
            is_pending_update_user_type_approval: params === null || params === void 0 ? void 0 : params.isPendingUpdateUserTypeApproval,
            is_pending_delete_approval: params === null || params === void 0 ? void 0 : params.isPendingDeleteApproval,
            search: params === null || params === void 0 ? void 0 : params.search,
        }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type));
    }), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useUserRetrieve = (data) => {
    const { id, options, serviceOptions } = data;
    return useQuery(['useUserRetrieve', id], () => wrapServiceWithCatch(UsersService.retrieve(id, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL)), options);
};
export const useUserAuthenticate = (options, baseURL) => useMutation(({ login, password, pin, description, branchMachineId, branchId }) => UsersService.authenticateAnAction({
    login,
    password,
    pin,
    description,
    branch_machine_id: branchMachineId,
    branch_id: branchId,
}, baseURL), options);
export const useUserCreate = (options, baseURL) => useMutation(({ contactNumber, displayName, email, firstName, lastName, password, pin, userType, username, accountId, }) => UsersService.create({
    contact_number: contactNumber,
    display_name: displayName,
    email,
    first_name: firstName,
    last_name: lastName,
    password,
    pin,
    user_type: userType,
    username,
    account_id: accountId,
}, baseURL), options);
export const useUserEdit = (options, baseURL) => useMutation(({ id, contactNumber, displayName, email, firstName, lastName, password, pin, userType, username, accountId, }) => UsersService.edit(id, {
    contact_number: contactNumber,
    display_name: displayName,
    email,
    first_name: firstName,
    last_name: lastName,
    password,
    pin,
    user_type: userType,
    username,
    account_id: accountId,
}, baseURL), options);
export const useUserDelete = (options, baseURL) => useMutation((id) => UsersService.delete(id, baseURL), options);
export const useUserRequestUserTypeChange = (options, baseURL) => useMutation(({ id, newUserType }) => UsersService.requestUserTypeChange(id, { new_user_type: newUserType }, baseURL), options);
export const useUserRequestUserDeletion = (options, baseURL) => useMutation((id) => UsersService.requestUserDeletion(id, baseURL), options);
export const useUserApproveUserPendingApproval = (options, baseURL) => useMutation(({ id, pendingApprovalType }) => UsersService.approveUserPendingApproval(id, { pending_approval_type: pendingApprovalType }, baseURL), options);
export const useUserDeclineUserPendingApproval = (options, baseURL) => useMutation(({ id, pendingApprovalType }) => UsersService.declineUserPendingApproval(id, { pending_approval_type: pendingApprovalType }, baseURL), options);
export default useUsers;
