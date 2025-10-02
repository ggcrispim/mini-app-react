"use client"
import { FC, useActionState, useEffect, useState } from "react";
import { FormError } from "../FormError";

type FormTasksProps = {
    action: (_: string, formData: FormData) => Promise<string>;
}

export const FormTasks: FC<FormTasksProps> = ({ action }) => {

    const [task, setTask] = useState("");
    const [errorMessage, formAction, isPending] = useActionState(action, "");

    useEffect(() => {
        if (!isPending && !errorMessage) {
            setTask("");
        }
    }, [isPending, errorMessage])

    return (
        <>
            {!isPending && <FormError message={errorMessage} />}

            <form className="relative shadow-lg" action={formAction}>
                <input className="w-full pl-2 py-1 pr-10 text-[#7c7b7c] border border-[#e8e9e9] focus:border-[#b1b2b2] hover: border-[#b1b2b2] outline-none rounded-lg"
                    id="task"
                    name="task"
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Informe o Título da Task"
                />

                <button className="absolute top-0 right-0 bottom-0 px-3 py-1 bg-[#141516] text-white rounded-r-lg cursor-pointer">+</button>
            </form>
        </>
    );
}