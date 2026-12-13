import { useMutation, useQuery } from 'react-query';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../globals';
import { ProductCategoriesService } from '../services';
import { wrapServiceWithCatch } from './helper';
const useProductCategories = (data = {}) => {
    const { params, options, serviceOptions } = data;
    return useQuery(['useProductCategories', params], () => wrapServiceWithCatch(ProductCategoriesService.list({
        page_size: (params === null || params === void 0 ? void 0 : params.pageSize) || DEFAULT_PAGE_SIZE,
        page: (params === null || params === void 0 ? void 0 : params.page) || DEFAULT_PAGE,
    }, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.baseURL, serviceOptions === null || serviceOptions === void 0 ? void 0 : serviceOptions.type)), Object.assign({ placeholderData: {
            results: [],
            count: 0,
        }, select: (query) => ({
            list: query.results,
            total: query.count,
        }) }, options));
};
export const useProductCategoryCreate = (options, baseURL) => useMutation(({ name, priorityLevel }) => ProductCategoriesService.create({
    name,
    priority_level: priorityLevel,
}, baseURL), options);
export const useProductCategoryEdit = (options, baseURL) => useMutation(({ id, name, priorityLevel }) => ProductCategoriesService.edit(id, {
    name,
    priority_level: priorityLevel,
}, baseURL), options);
export const useProductCategoryDelete = (options, baseURL) => useMutation((id) => ProductCategoriesService.delete(id, baseURL), options);
export default useProductCategories;
