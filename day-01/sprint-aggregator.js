
export const groupByTasks=(tasks)=>{
 let groupes={};
 for(const Task of tasks){
    let key = Task.assignee ?? 'unKnown';

    if(!groupes[key]) groupes[key]=[];

    groupes[key].push(Task);
 }
return groupes;
};

export const calculatedWorkLoad= (tasks)=>{
  return tasks.reduce((acc, Task)=>{
       const key=Task.assignee?? "unKnown";

       if(!acc[key]) acc[key]={totalhrs:0,doneCount:0,pendingCount:0};

       acc[key].totalhrs+=Task.estimatedHours;

       if(Task.status=="done") acc[key].doneCount+=1;
       else acc[key].pendingCount+=1;

       return acc;
  },{})
}

export const searchByTags=(tasks, tag)=>{
  if(!tag || !tag.trim()) return []; 
  const normalizedTag = tag.trim().toLowerCase();

  const matchingTask = tasks.filter((Task)=>
    Task.tags.some((t)=>t.toLowerCase() === normalizedTag)
  )

  return [...matchingTask].sort((a,b)=> b.estimatedHours-a.estimatedHours);
}