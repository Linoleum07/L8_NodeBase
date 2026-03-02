function sortStringsIgnoreSpaces(arr) {
    return [...arr].sort((a, b) => {
        const aClean = a.replace(/\s+/g, '');
        const bClean = b.replace(/\s+/g, '');
        return aClean.localeCompare(bClean);
    });
}

function sortObjectsByKey(arr, key, ignoreSpaces = true) {
    return [...arr].sort((a, b) => {
        let aVal = a[key];
        let bVal = b[key];
        
        if (ignoreSpaces) {
            aVal = aVal.replace(/\s+/g, '');
            bVal = bVal.replace(/\s+/g, '');
        }
        
        return aVal.localeCompare(bVal);
    });
}

module.exports = {
    sortStringsIgnoreSpaces,
    sortObjectsByKey
};