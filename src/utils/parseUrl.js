export function createRouteRegex(path) {
    const routeParamsRegex = /:([a-z0-9-_]+)/g;
    const routeWithNamedGroups = path.replaceAll(routeParamsRegex, '(?<$1>[a-zA-Z0-9-_]+)');
    const routeRegex = new RegExp(`^${routeWithNamedGroups}$`);
    return routeRegex;
};

export function extractRouteParams(path, pathRegex) {
    const match = path.match(pathRegex);
    return match?.groups ?? {};
};

export function extractQueryParams(queryString) {
    if (queryString) {
        const paramPairs = queryString.split('&');
        const query = {};
        for (const pair of paramPairs) {
            const [key, value=''] = pair.split('=');
            query[decodeURIComponent(key)] = decodeURIComponent(value);
        }
        return query;
    }
    return {};
};