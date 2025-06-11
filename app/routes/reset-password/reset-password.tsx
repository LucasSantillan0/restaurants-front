import { useState } from "react";
import { Button } from "~/components/common/Button";
import { resetPassword } from "~/services/Company";

export default function ResetPassword() {
    const [isLoading, setIsLoading] = useState(false);
    const [hasSubmitted, setHasSubmitted] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.target as HTMLFormElement);
        const email = formData.get("email") as string;
        setIsLoading(true);
        try {

            await resetPassword(email)

            setHasSubmitted(true);
        }
        catch (error) {
            console.error("Error al enviar el enlace de restablecimiento:", error);
            alert("Error al enviar el enlace de restablecimiento. Por favor, inténtalo de nuevo.");
        }
        finally {
            setIsLoading(false);
        }
    }
    return (
        <main className="flex flex-col items-center mt-32
         h-screen ">
            <div className="bg-white p-8 rounded  w-96">
                <h1 className="text-2xl font-bold mb-4">Reestablecer contraseña</h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                    </div>
                    <Button
                        type="submit"
                    >
                        {isLoading ? "Enviando..." : "Enviar enlace de restablecimiento"}
                    </Button>
                    {hasSubmitted && (
                        <p className="text-green-600 mt-4">
                            Si el email ingresado está registrado, se ha enviado un enlace de restablecimiento a tu correo.
                        </p>
                    )}
                </form>
            </div>
        </main>
    );
}