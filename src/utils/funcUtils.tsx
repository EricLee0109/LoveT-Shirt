

export const funcUtils = {
    sliceArray: (array: any[], limit: number) => {
        return array.length > limit ? array.slice(0, limit) : array;
    },
}