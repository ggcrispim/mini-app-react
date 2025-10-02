import { FormTasks } from "@/components/forms/FormTasks";
import { fetchWithToken } from "@/lib/fetchWithToken";
import { Task } from "@/types";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { handleCompletedTask, handleCreateTask, handleDeletedTask } from "./actions";
import { TaskCard } from "@/components/TaskCard";

const PAGE_TITLE = "Tasks"

export const metadata: Metadata = {
    title: PAGE_TITLE
};


export default async function Tasks() {
    const storedCookie = await cookies();
    const token = storedCookie.get("token")?.value!;

    if (!token) return null;

    const { tasks }: { tasks: Task[] } = await fetchWithToken(
        `${process.env.BACKEND_URL}/tasks`,
        token,
        {
            next: {
                tags: ["get-tasks"],
            }
        }
    );

    return (
        <>
            <h1 className="text-4xl text-center font-bold">{PAGE_TITLE}</h1>
            <FormTasks action={handleCreateTask} />

            <ul className="grid gap-y-3">
                {tasks.map((task: Task) => (
                    <TaskCard
                        key={task._id}
                        id={task._id}
                        completed={task.completed}
                        completeAction={handleCompletedTask}
                        deleteAction={handleDeletedTask}>
                        {task.title}
                    </TaskCard>
                ))}

            </ul>
        </>
    );
};