export function sortSet(set) {
    const copyOfSet = [...set];
    // console.log("before: " + copyOfSet);
    // console.log(set[0]);
    // copyOfSet.sort((a, b) => {
    //     return ((a.number*1000+a.color*100+a.shape*10+a.fill) < (b.number*1000+b.color*100+b.shape*10+b.fill) ? -1 : 1);
    // })
    copyOfSet.sort((a, b) => {
        return a.id < b.id ? -1 : 1;
    })
    // console.log("after: " + copyOfSet);
    return copyOfSet;
}