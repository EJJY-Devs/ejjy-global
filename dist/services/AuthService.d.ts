export interface Login {
    login: string;
    password: string;
}
declare const service: {
    login: (body: Login, baseURL?: string) => Promise<import("axios").AxiosResponse<any, Login, {}, string>>;
    retrieve: (id: number, baseURL?: string) => Promise<import("axios").AxiosResponse<any, any, {}, any>>;
    logout: (id: number, baseURL?: string) => Promise<import("axios").AxiosResponse<any, null, {}, any>>;
};
export default service;
