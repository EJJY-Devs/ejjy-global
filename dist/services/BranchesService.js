var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import axios from 'axios';
import { ServiceType } from '../globals/enums';
const service = {
    list: (params_1, baseURL_1, ...args_1) => __awaiter(void 0, [params_1, baseURL_1, ...args_1], void 0, function* (params, baseURL, serviceType = ServiceType.ONLINE) {
        const endpoints = {
            [ServiceType.ONLINE]: '/branches/',
            [ServiceType.OFFLINE]: '/offline-branches/',
        };
        const response = yield axios.get(endpoints[serviceType], {
            baseURL,
            params,
        });
        return response.data;
    }),
    retrieve: (id_1, baseURL_1, ...args_1) => __awaiter(void 0, [id_1, baseURL_1, ...args_1], void 0, function* (id, baseURL, serviceType = ServiceType.ONLINE) {
        const endpoints = {
            [ServiceType.ONLINE]: `/branches/${id}/`,
            [ServiceType.OFFLINE]: `/offline-branches/${id}/`,
        };
        const response = yield axios.get(endpoints[serviceType], {
            baseURL,
        });
        return response.data;
    }),
    create: (body, baseURL) => __awaiter(void 0, void 0, void 0, function* () { return axios.post('/branches/', body, { baseURL }); }),
    edit: (id, body, baseURL) => __awaiter(void 0, void 0, void 0, function* () { return axios.patch(`/branches/${id}/`, body, { baseURL }); }),
    ping: (body, baseURL) => __awaiter(void 0, void 0, void 0, function* () { return axios.post('/branches/ping/', body, { baseURL }); }),
    delete: (id, baseURL) => __awaiter(void 0, void 0, void 0, function* () { return axios.delete(`/branches/${id}/`, { baseURL }); }),
};
export default service;
