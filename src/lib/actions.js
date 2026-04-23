import { revalidatePath } from "next/cache";
import { postTask } from "./tasks";

export const createATask = async (formData) => {
  "use server";

//   const title = formData.get("title");
//   const description = formData.get("description");
//   const priority = formData.get("priority");
//   const status = formData.get("status");
//   const assignedTo = formData.get("assignedTo");
//   console.log("Task details:", { title, description, priority, status, assignedTo });


const newTask =  Object.fromEntries(formData.entries());
console.log('Adding a task with name:',newTask);

const res = await postTask(newTask);
console.log('Task added:', res);
if(res.ok){
    revalidatePath("/tasks");
}
};
 