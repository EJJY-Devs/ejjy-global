var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { DiscountOptionsService } from '../services';
import { convertParamsToArray, wrapServiceWithCatch } from './helper';
const useDiscountOptions = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery([
        'useDiscountOptions',
        ...convertParamsToArray(params),
    ], () => __awaiter(void 0, void 0, void 0, function* () {
        return wrapServiceWithCatch(DiscountOptionsService.list({
            page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
            page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
            is_special_discount: params === null || params === void 0 ? void 0 : params.isSpecialDiscount,
        }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type));
    }), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export default useDiscountOptions;
