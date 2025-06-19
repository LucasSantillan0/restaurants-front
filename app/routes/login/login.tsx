import { Button } from "~/components/common/Button";
import { Input } from "~/components/common/Input";
import type { Route } from "./+types/login";
import foodx from "~/assets/foodx.png";
import { login } from "~/services/Company";
import { Label } from "~/components/common/Label";
import { NavLink } from "react-router";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Foodx - Iniciar sesión" },
        { name: "description", content: "Bienvenido a foodx" },
    ];
}

export default function Login() {

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.target as HTMLFormElement);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;
        try {
            const loginResponse = await login({ email, password });
            if (!loginResponse) {
                throw new Error("Login failed");
            }
            localStorage.setItem("token", loginResponse.token);
            localStorage.setItem("companyId", loginResponse.company._id);
            localStorage.setItem("companyName", loginResponse.company.name);
            localStorage.setItem("company", JSON.stringify(loginResponse.company));
            window.location.href = "/dashboard";
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            alert("Error al iniciar sesión. Por favor, inténtalo de nuevo.");
        }
    }

    return (
        <main className="h-screen flex flex-col items-center center  mt-28 px-4 box-border">
            <img src={foodx} alt="foodx logo" width={240} />
            <form onSubmit={onSubmit} action="" className="flex flex-col gap-4 w-96 mx-auto mt-4 max-w-full">
                <Label htmlFor="email" className="text-gray-700">Correo electrónico

                    <Input type="email" name="email" className="outline-0  border border-gray-300" />
                </Label>
                <Label htmlFor="password" className="text-gray-700">Contraseña

                    <Input type="password" name="password" required />
                </Label>
                <Button type="submit">Iniciar sesión</Button>
                <span>
                    ¿Olvidaste tu contraseña? <NavLink to="/reset-password" className="text-blue-500 hover:underline">Restablecer contraseña</NavLink>
                </span>
            </form>
        </main>
    );
}