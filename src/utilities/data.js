const searchHandler = (arr, term) => {
    if (term.length === 0) {
        return arr
    }
    return arr.filter((c) => c.name.toLowerCase().indexOf(term) > -1)
}

const filterHandler = (arr, filter) => {
    switch (filter) {
        case 'popular':
            return arr.filter((c) => c.like)
        case 'moreviewers':
            return arr.filter((c) => c.viewers > 800)
        default:
            return arr
    }
}

export { searchHandler, filterHandler }
