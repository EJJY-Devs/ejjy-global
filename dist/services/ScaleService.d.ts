export interface Connect {
    comPort: number;
}
declare const service: {
    connect: (body: Connect, baseURL: string) => Promise<import("axios").AxiosResponse<boolean, any, {}, any>>;
    getWeight: (baseURL: string) => Promise<number>;
};
export default service;
