import data from "shared/ArrayData";
import { prefixedPrint } from "shared/TestingUtilities";

const log = prefixedPrint("[Arrays/Filter]");

const changedData = data.unsorted.filter((item) => item > 100);
log(`Before: ${data.unsorted.join(", ")}`);
log(`After: ${changedData.join(", ")}`);
