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
        const response = yield axios.get('/transactions/', {
            baseURL,
            params,
        });
        return response.data;
    }),
    retrieve: (id, baseURL) => __awaiter(void 0, void 0, void 0, function* () {
        const response = yield axios.get(`/transactions/${id}/`, {
            baseURL,
        });
        return response.data;
    }),
    compute: (body) => __awaiter(void 0, void 0, void 0, function* () {
        return axios.post('/transactions/compute-discount/', body);
    }),
    pay: (body) => __awaiter(void 0, void 0, void 0, function* () { return axios.post('/payments/', body); }),
    create: (body) => __awaiter(void 0, void 0, void 0, function* () { return axios.post('/transactions/', body); }),
    void: (body) => __awaiter(void 0, void 0, void 0, function* () { return axios.post(`/transactions/${body.id}/void/`, body); }),
    update: (body) => __awaiter(void 0, void 0, void 0, function* () { return axios.patch(`/transactions/${body.id}/`, body); }),
    delete: (id) => __awaiter(void 0, void 0, void 0, function* () { return axios.delete(`/transactions/${id}/`); }),
};
export default service;
