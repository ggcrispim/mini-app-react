"use client"
import { FC, useActionState, useState } from "react";
import { FormButton } from "../FormButton";
import { FormInputText } from "../FormInput";
import { FormError } from "../FormError";

type FormLoginProps = {
    action: (_: string, formData: FormData) => Promise<string>;
}

export const FormLogin: FC<FormLoginProps> = ({ action }) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errorMessage, formAction, isPending] = useActionState(action, "");
    return (
        <>
            {!isPending && <FormError message={errorMessage} />}

            <form className="grid gap-y-6 w-96" action={formAction}>
                <FormInputText id="email" label="E-mail" value={email} setValue={setEmail} />
                <FormInputText id="password" label="Password" value={password} setValue={setPassword} type="password"/>
                <FormButton>Submit</FormButton>
            </form>
        </>
    );
}