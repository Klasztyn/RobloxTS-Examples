import data from "shared/ArrayData";
import { prefixedPrint } from "shared/TestingUtilities";

const log = prefixedPrint("[Arrays/Methods]");

const resultOne = data.unsorted.some((item) => item > 100);
log(`Is any item in the unsorted data over 100: ${resultOne}`);
const resultTwo = data.unsorted.every((item) => item > 100);
log(`Is every item in the unsorted array over 100: ${resultTwo}`);
