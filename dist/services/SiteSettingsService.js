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
import { ServiceType } from '../globals';
const service = {
    retrieve: (params_1, baseURL_1, ...args_1) => __awaiter(void 0, [params_1, baseURL_1, ...args_1], void 0, function* (params, baseURL, serviceType = ServiceType.ONLINE) {
        const endpoints = {
            [ServiceType.ONLINE]: 'site-settings/single/',
            [ServiceType.OFFLINE]: 'offline-site-settings/single/',
        };
        const response = yield axios.get(endpoints[serviceType], {
            params,
            baseURL,
        });
        return response.data;
    }),
    edit: (id, body, baseURL) => __awaiter(void 0, void 0, void 0, function* () { return axios.patch(`/site-settings/${id}/`, body, { baseURL }); }),
};
export default service;
