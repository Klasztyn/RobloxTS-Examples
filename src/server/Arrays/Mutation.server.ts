import { prefixedPrint } from "shared/TestingUtilities";

const log = prefixedPrint("[Arrays/Mutation]");
const items = [1, 2];

items.push(3);
log(tostring(items.join(", ")));
log(tostring(items.pop()));

items.unshift(3);
log(tostring(items.join(", ")));
log(tostring(items.shift()));

log(`3 is ${tostring(items.includes(3))} in the array`);
log(`1 is at the index ${tostring(items.indexOf(1))}`);
