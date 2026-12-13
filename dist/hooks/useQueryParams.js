import _ from 'lodash';
import * as queryString from 'query-string';
import { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { DEFAULT_PAGE } from '../globals';
const useQueryParams = ({ onParamsCheck } = {}) => {
    const history = useHistory();
    const params = queryString.parse(history.location.search);
    useEffect(() => {
        const newParams = onParamsCheck === null || onParamsCheck === void 0 ? void 0 : onParamsCheck(params);
        if (!_.isEmpty(newParams)) {
            history.replace({
                search: queryString.stringifyUrl({
                    url: '',
                    query: Object.assign(Object.assign({}, newParams), params),
                }),
            });
        }
        // Only once, to put the defaults in the address on the first render
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    /**
     * @param param
     * @param options
     */
    const setQueryParams = (param, { shouldResetPage = false, shouldIncludeCurrentParams = true } = {}) => {
        const currentParams = queryString.parse(history.location.search);
        history.push(queryString.stringifyUrl({
            url: '',
            query: Object.assign(Object.assign(Object.assign({}, (shouldIncludeCurrentParams ? currentParams : {})), (shouldResetPage ? { page: DEFAULT_PAGE } : {})), param),
        }));
    };
    return { params, setQueryParams };
};
export default useQueryParams;
