import { CACHE_DURATION } from "./config.js";

export function setCache(key, data){
    const cacheData = {
        data: data,
        timestamp: Date.now()
    };
    try {
        localStorage.setItem(key, JSON.stringify(cacheData));
    } catch (error) {
        console.log(error);
    }
}

export function isCacheValid(key){
    try {
        const cache = localStorage.getItem(key);
        if (!cache){
            return false;
        }
        const cacheData = JSON.parse(cache);
        const age = Date.now() - cacheData.timestamp;
        return age < CACHE_DURATION;
    } catch (error) {
        return false;
    }
}

export function getCache(key){
    if (!isCacheValid(key)){
        localStorage.removeItem(key);
        return null;
    }
    const cache = JSON.parse(localStorage.getItem(key));
    return cache.data;
}
