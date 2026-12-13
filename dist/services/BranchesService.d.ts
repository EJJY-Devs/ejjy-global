import { Branch } from '../types';
import { ListQueryParams, ListResponseData } from './interfaces';
import { ServiceType } from '../globals/enums';
interface Modify {
    name: string;
    server_url: string;
    store_name: string;
    store_address: string;
    proprietor: string;
    contact_number: string;
    tax_type: string;
    tin: string;
}
interface Ping {
    branch_key: string;
}
declare const service: {
    list: (params: ListQueryParams, baseURL?: string, serviceType?: ServiceType) => Promise<ListResponseData<Branch>>;
    retrieve: (id: number, baseURL?: string, serviceType?: ServiceType) => Promise<Branch>;
    create: (body: Modify, baseURL: string) => Promise<import("axios").AxiosResponse<Branch, any, {}, any>>;
    edit: (id: number, body: Modify, baseURL: string) => Promise<import("axios").AxiosResponse<any, Modify, {}, any>>;
    ping: (body: Ping, baseURL: string) => Promise<import("axios").AxiosResponse<any, Ping, {}, any>>;
    delete: (id: number, baseURL: string) => Promise<import("axios").AxiosResponse<any, any, {}, any>>;
};
export default service;
