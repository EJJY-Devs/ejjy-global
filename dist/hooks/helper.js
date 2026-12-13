export const wrapServiceWithCatch = (service) => {
    return service.catch((e) => Promise.reject(e.errors));
};
export function convertParamsToArray(params) {
    if (params === undefined) {
        return [];
    }
    return Object.keys(params)
        .map((key) => {
        const typedKey = key;
        return typedKey in params ? params[typedKey] : null;
    })
        .filter(Boolean);
}
