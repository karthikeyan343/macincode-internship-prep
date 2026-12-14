import { mockTasks } from './mockTasks.js';
import { calculatedWorkLoad, groupByTasks, searchByTags } from './sprint-aggregator.js';

console.dir(groupByTasks(mockTasks),{depth:null});
console.log(calculatedWorkLoad(mockTasks));
console.log(searchByTags(mockTasks,"React"));

const shallowCopy  = {...mockTasks[0]};
shallowCopy.tags.push("new");
console.log(mockTasks[0].tags);

const deepCpy = structuredClone(mockTasks[1]);
deepCpy.tags.push("deepNew");
console.log(mockTasks[1].tags);
console.log(deepCpy.tags);