import { sortSet } from "./sortSet";

export function isSetEqual(set1, set2) {
    const set1Sorted = sortSet(set1);
    const set2Sorted = sortSet(set2);
    for (let i=0;i<set1Sorted.length;i++) {
        if (set1Sorted[i] !== set2Sorted[i]) {
            return false;
        }
    } 

    return true;
}