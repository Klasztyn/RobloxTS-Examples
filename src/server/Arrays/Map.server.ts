import data from "shared/ArrayData";
import { prefixedPrint } from "shared/TestingUtilities";

const log = prefixedPrint("[Arrays/Map]");

const changedData = data.unsorted.map((item) => item + 100);
log(`Before: ${data.unsorted.join(", ")}`);
log(`After: ${changedData.join(", ")}`);
