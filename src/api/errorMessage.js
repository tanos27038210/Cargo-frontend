export function getApiErrorMessage(error, t, fallbackKey = 'login.noConnection') {
    const data = error?.response?.data;
    const code = data?.code;

    if (code && typeof t === 'function') {
        const key = `error.${code}`;
        const translated = t(key);
        if (translated && translated !== key) {
            return translated;
        }
    }

    return data?.message || (typeof t === 'function' ? t(fallbackKey) : 'Request failed');
}