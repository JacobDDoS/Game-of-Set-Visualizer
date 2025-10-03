import { isSetEqual } from "./isSetEqual";
import { sortSet } from "./sortSet";

export function isSetInList(set, solutions) {
    const setSorted = sortSet(set);
    for (let solutiontIdx = 0; solutiontIdx < solutions.length; solutiontIdx++) {
        const oneSolution = solutions[solutiontIdx];
        for (let i=0;i<solutions.length;i++) {
            if (isSetEqual(setSorted, oneSolution)) {
                return true;
            }
        } 
    }
    return false;
}