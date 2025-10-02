"use server"

import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

import { fetchWithToken } from "@/lib/fetchWithToken";

export async function handleCreateTask(_: string, formData: FormData) {


    const task = formData.get("task")?.toString();

    if (!task) {
        return "Você precisa informar o título da task";
    }

    try {
        const body = {
            title: task
        }
        const storedCookie = await cookies();
        const token = storedCookie.get("token")?.value!;

        const { message } = await fetchWithToken(
            `${process.env.BACKEND_URL}/tasks`,
            token,
            {
                method: "POST",
                body: JSON.stringify(body),
            }
        )

        if (message) {
            return message;
        }

        revalidateTag('get-tasks')

    } catch (err) {
        console.log(err);
        return "Erro ao criar task";
    }

};

export async function handleCompletedTask(formData: FormData) {
    const id = formData.get("id")?.toString();

    if (!id) {
        return "Você precisa informar o id da task";
    }


    try {
        const status = formData.get("completed")?.toString();
        const endpoint = status != undefined ? "complete" : "uncomplete";
        const storedCookie = await cookies();
        const token = storedCookie.get("token")?.value!;

        const { message } = await fetchWithToken(
            `${process.env.BACKEND_URL}/tasks/${id}/complete`,
            token,
            {
                method: "PUT"
            }
        )

        if (message) {
            return message;
        }

        revalidateTag('get-tasks')

    } catch (err) {
        console.log(err);
        return "Erro ao atualizar task";
    }
}

export async function handleDeletedTask(formData: FormData) {
    const id = formData.get("id")?.toString();

    if (!id) {
        return "Você precisa informar o id da task";
    }

    console.log("delete id", id);

    try {
        const storedCookie = await cookies();
        const token = storedCookie.get("token")?.value!;

        const { message } = await fetchWithToken(
            `${process.env.BACKEND_URL}/tasks/${id}`,
            token,
            {
                method: "DELETE"
            }
        )

        if (message) {
            return message;
        }

        revalidateTag('get-tasks')

    } catch (err) {
        console.log(err);
        return "Erro ao deletar task";
    }
}
