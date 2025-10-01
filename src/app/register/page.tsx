import { FormRegister } from "@/components/FormRegister";
import { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

const PAGE_TITLE = "Cadastro"

export const metadata: Metadata = {
  title: PAGE_TITLE
};


export default function RegisterPage() {
    const handleRegister = async (_: string, formData: FormData) => {
        "use server"


        const username = formData.get("username")?.toString();
        const email = formData.get("email")?.toString();
        const password = formData.get("password")?.toString();

        if (!username || !email || !password) {
            return "Preencha todos os campos";
        }

        if (!/^[\w-\.]+@[\w-]+\.[\w-]{2,4}$/.test(email)) {
            return "E-mail inválido";
        }

        if (password.length < 6) {
            return "A senha precisa ter pelo menos 6 caracteres";
        }

        try {

            const body = {
                username: username,
                email: email,
                password: password
            }

            const res = await fetch("http://localhost:4000/auth/register", {

                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)

            })

            const register = await res.json();

            if (register.token) {
                const cookieStore = await cookies();
                cookieStore.set("token", register.token, {
                    httpOnly: true,
                    secure: true,
                    path: '/',
                    maxAge: 60 * 60 * 24,
                    }
                );
            } else {
                return register.message;
            }

        } catch (err) {
            console.error('handleRegister failed')
            return "Erro no Cadastro";
        }

        redirect("/tasks")
    }

    return (
        <div className="grid gap-y-4 px-8 min-w-100 py-12 bg-[#fdfcfc] rounded-3xl shadow-xl">
            <h1 className="text-4xl text-center font-bold">{PAGE_TITLE}</h1>
            <FormRegister action={handleRegister} />
            <Link className="text-center underline" href="/login">Já tenho cadastro</Link>
        </div>
    );
};
