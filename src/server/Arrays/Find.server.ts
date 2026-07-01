import data from "shared/ArrayData";
import { prefixedPrint } from "shared/TestingUtilities";

const log = prefixedPrint("[Arrays/Find]");

const searchOne = data.unsorted.find((item) => item === 100);
const searchTwo = data.unsorted.find((item) => item === 260);

log(`Result for finding 100 in unsorted data: ${searchOne ?? "false"}`);
log(`Result for finding 100 in unsorted data: ${searchTwo ?? "false"}`);
