import NodeCache from 'node-cache';

const myCache = new NodeCache();


export const cache = {
    get: (key: string) => {return myCache.get(key);},
    set: (key: string, value: any) => {return myCache.set(key, value);},
    del: (key: string) => {return myCache.del(key);},
}
