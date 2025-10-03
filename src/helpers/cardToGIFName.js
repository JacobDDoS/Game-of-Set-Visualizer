export const cardToGIFName = (card) => {
    const ALL_POSSIBLE_NUMBERS = {1: 1, 2: 2, 3: 3};
    const ALL_POSSIBLE_COLORS = {1: "green", 2: "purple", 3: "red"};
    const ALL_POSSIBLE_SHAPES = {1: "diamond", 2: "oval", 3: "squiggle"};
    const ALL_POSSIBLE_FILLS = {1: "empty", 2: "shaded", 3: "solid"};

    let fileName = "";
    fileName += ALL_POSSIBLE_NUMBERS[card.number] + "-";
    fileName += ALL_POSSIBLE_COLORS[card.color] + "-";
    fileName += ALL_POSSIBLE_SHAPES[card.shape] + "-";
    fileName += ALL_POSSIBLE_FILLS[card.fill] + ".gif";

    return fileName;
}
