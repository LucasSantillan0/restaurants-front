import { Button } from "~/components/common/Button";
import { Input } from "~/components/common/Input";
import { Label } from "~/components/common/Label";
import foodx from "~/assets/foodx.png";
import { changePassword } from "~/services/Company";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function ChangePassword() {

    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate()
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const query = new URLSearchParams(window.location.search);
        const token = query.get("token");
        if (!token) {
            alert("Por favor, verifica el enlace de restablecimiento.");
            return;
        }
        const formData = new FormData(event.target as HTMLFormElement);
        const newPassword = formData.get("newPassword") as string;
        const confirmPassword = formData.get("confirmPassword") as string;
        if (newPassword !== confirmPassword) {
            alert("Las contraseñas no coinciden. Por favor, inténtalo de nuevo.");
            return;
        }
        try{
            setIsLoading(true);
            await changePassword(token, newPassword);
            navigate("/login");
        }
        catch (error) {
            console.error("Error al cambiar la contraseña:", error);
            alert("Error al cambiar la contraseña. Por favor, inténtalo de nuevo.");
        }
        finally {
            setIsLoading(false);
        }


    }

    return <main className="px-8">
        <img src={foodx} alt="foodx logo" width={240} className="mx-auto mt-8" />
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-96 mx-auto mt-8 max-md:w-full">
            <Label htmlFor="newPassword" >Nueva contraseña
                <Input type="password" name="newPassword" id="newPassword" required >

                </Input>
                
            </Label>
            <Label  htmlFor="confirmPassword">Confirmar nueva contraseña
                <Input type="password" name="confirmPassword"id="confirmPassword" required >

                </Input>
            </Label>
            <Button type="submit">
                {isLoading? "Cambiando contraseña...": 'Cambiar contraseña'}
            </Button>
        </form>
    </main>
}