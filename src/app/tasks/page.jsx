import { AddTask } from "@/components/AddTask";
import TasksCard from "@/components/TasksCard";
import { getTasks } from "@/lib/tasks";
import React from "react";
import { createATask } from "./../../lib/actions";
import Link from "next/link";
import { Button } from "@heroui/react";

const TasksPage = async () => {
  const tasks = await getTasks();

  return (
    <div>
      <h2 className="">Tasks page : {tasks.length}</h2>
      <AddTask createATask={createATask}></AddTask>
      <Link href="/tasks/new">
        <Button variant="solid">Add Task</Button>
      </Link>
      <div className="grid grid-cols-3 gap-4 pt-8">
        {tasks.map((task) => (
          <TasksCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
