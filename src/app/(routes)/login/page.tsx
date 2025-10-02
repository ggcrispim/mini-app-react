import { FormLogin } from "@/components/forms/FormLogin";
import { COOKIE } from "@/constants/constants";
import { checkInvalidEmail, checkInvalidPassword } from "@/lib/Utils";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const PAGE_TITLE = "Login"

export const metadata: Metadata = {
    title: PAGE_TITLE
};


export default function Login() {

    const handlerLogin = async (_: string, formData: FormData) => {
        "use server"

        const email = formData.get("email")?.toString();
        const password = formData.get("password")?.toString();

         if (!email ||  !password) {
            return "Preencha todos os campos";
        }

        if (checkInvalidEmail(email)) {
            return "E-mail inválido";
        }

        if (checkInvalidPassword(password)) {
            return "A senha precisa ter pelo menos 6 caracteres";
        }

        try {

            const body = {
                email: email,
                password: password
            }


            const res = await fetch(`${process.env.BACKEND_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            })

            const login = await res.json();

            if (login) {
                const cookieStore = await cookies();
                cookieStore.set("token", login.token, COOKIE)
            } else {
                return login.message;
            }
        } catch (err) {
            console.error('handlerLogin failed')
            return "Erro ao logar";
        }
        redirect("/tasks");
    }

    return <>
        <h1 className="text-4xl text-center font-bold">{PAGE_TITLE}</h1>
        <FormLogin action={handlerLogin} />
    </>
}

function cookie() {
    throw new Error("Function not implemented.");
}
