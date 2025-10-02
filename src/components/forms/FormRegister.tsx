"use client"
import { FC, useActionState, useState } from "react";
import { FormButton } from "../FormButton";
import { FormInputText } from "../FormInput";
import { FormError } from "../FormError";

type FormRegisterProps = {
    action: (_: string, formData: FormData) => Promise<string>;
}

export const FormRegister: FC<FormRegisterProps> = ({ action }) => {

    const [email, setEmail] = useState("");
    const [userName, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [errorMessage, formAction, isPending] = useActionState(action, "");
    return (
        <>
            {!isPending && <FormError message={errorMessage} />}

            <form className="grid gap-y-6 w-96" action={formAction}>
                <FormInputText id="email" label="E-mail" value={email} setValue={setEmail} />
                <FormInputText id="username" label="Usuário" value={userName} setValue={setUsername} />
                <FormInputText id="password" label="Senha" value={password} setValue={setPassword} type="password" />
                <FormButton>Submit</FormButton>
            </form>
        </>
    );
}