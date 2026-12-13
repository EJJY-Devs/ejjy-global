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
const service = {
    list: (params, baseURL) => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield axios.get('/delivery-invoices/', {
            baseURL,
            params,
        });
        return response.data;
    }),
    retrieve: (id, baseURL) => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield axios.get(`/delivery-invoices/${id}/`, {
            baseURL,
        });
        return response.data;
    }),
    create: (body, baseURL) => __awaiter(void 0, void 0, void 0, function* () {
        return axios.post('/delivery-invoices/', body, {
            baseURL,
        });
    }),
};
export default service;
