import { Metadata } from "next";

const PAGE_TITLE = "Login"

export const metadata: Metadata = {
  title: PAGE_TITLE
};


export default function Login() {

    return <div className="grid gap-y-4 px-8 min-w-100 py-12 bg-[#fdfcfc] rounded-3xl shadow-xl">
        <h1 className="text-4xl text-center font-bold">{PAGE_TITLE}</h1>
        <form>

            <input className="w-full px-4 py-3 border border-gray-300"
                type="text"
                placeholder="E-mail"
            />
            <input className="w-full px-4 py-3 border border-gray-300"
                type="text"
                placeholder="Password"
            />
        </form>
    </div>
}