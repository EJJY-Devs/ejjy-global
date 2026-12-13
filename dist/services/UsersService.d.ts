import { ServiceType } from '../globals';
import { User, UserPendingApprovalType } from '../types';
import { ListQueryParams, ListResponseData } from './interfaces';
export interface Params extends ListQueryParams {
    branch_id?: number;
    is_pending_create_approval?: boolean;
    is_pending_update_user_type_approval?: boolean;
    is_pending_delete_approval?: boolean;
}
export interface AuthenticateAnAction {
    login: string;
    password: string;
    pin?: string;
    description?: string;
    branch_machine_id?: number;
    branch_id?: number;
}
export interface Modify {
    branch_id?: number;
    contact_number?: string;
    display_name?: string;
    email?: string;
    first_name?: string;
    last_name?: string;
    password?: string;
    pin?: string;
    user_type?: string;
    username?: string;
    account_id?: number;
}
export interface RequestUserTypeChange {
    new_user_type: string;
}
export interface UserPendingApproval {
    pending_approval_type: UserPendingApprovalType;
}
declare const service: {
    list: (params: Params, baseURL?: string, serviceType?: ServiceType) => Promise<ListResponseData<User>>;
    retrieve: (id: number, baseURL?: string) => Promise<User>;
    authenticateAnAction: (body: AuthenticateAnAction, baseURL?: string) => Promise<import("axios").AxiosResponse<User, any, {}, any>>;
    create: (body: Modify, baseURL?: string) => Promise<import("axios").AxiosResponse<User, any, {}, any>>;
    edit: (id: number, body: Modify, baseURL?: string) => Promise<import("axios").AxiosResponse<User, any, {}, any>>;
    delete: (id: number, baseURL?: string) => Promise<import("axios").AxiosResponse<any, any, {}, any>>;
    requestUserTypeChange: (id: number, body: RequestUserTypeChange, baseURL?: string) => Promise<import("axios").AxiosResponse<boolean, any, {}, any>>;
    requestUserDeletion: (id: number, baseURL?: string) => Promise<import("axios").AxiosResponse<boolean, any, {}, any>>;
    approveUserPendingApproval: (id: number, body: UserPendingApproval, baseURL?: string) => Promise<import("axios").AxiosResponse<boolean, any, {}, any>>;
    declineUserPendingApproval: (id: number, body: UserPendingApproval, baseURL?: string) => Promise<import("axios").AxiosResponse<boolean, any, {}, any>>;
};
export default service;
