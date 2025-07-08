import { useEffect, useState } from "react";
import { getCompany, updateCompany, updateCompanyLogo, type Company } from "~/services/Company";
import foodx from "~/assets/foodx.png";
import { Button } from "../common/Button";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { Label } from "../common/Label";
import { Input } from "../common/Input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQrcode } from "@fortawesome/free-solid-svg-icons";
import qrcode from 'qrpng'

export default function Profile() {
    const [company, setCompany] = useState<Company | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const fetchCompany = async () => {
        const token = localStorage.getItem("token");
        const companyId = localStorage.getItem("companyId");
        if (!token || !companyId) {
            console.error("No token found in localStorage");
            return;
        }
        setIsLoading(true);
        try {
            const response = await getCompany(token, companyId);
            if (!response) {
                console.error("No company data received");
                return;
            }
            setCompany(response);
        } catch (error) {
            console.error("Error fetching company data:", error);

        }
        finally {
            setIsLoading(false);
        }
    }
    useEffect(() => {
        fetchCompany();
    }, []);
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isSaving) {
            return;
        }
        const formData = new FormData(event.currentTarget);
        const name = formData.get("name") as string;
        const description = formData.get("description") as string;
        const categories = (formData.get("categories") as string).split(",")
            .map(cat => cat.trim().toLowerCase())
            .filter(cat => cat !== "");
        const password = formData.get("password") as string;
        if (!name || !description || !categories.length || !password) {
            alert("Por favor, completa todos los campos.");
            return;
        }
        setIsSaving(true);
        const token = localStorage.getItem("token");
        const companyId = localStorage.getItem("companyId");
        if (!token || !companyId) {
            console.error("No token or companyId found in localStorage");
            setIsSaving(false);
            return;
        }
        try {
            const response = await updateCompany(token, companyId, {
                name,
                description,
                categories,
                password
            });
            if (!response) {
                console.error("No response received from updateCompany");
                return;
            }
            fetchCompany(); // Refresh company data after update
        } catch (error) {
            console.error("Error updating company data:", error);
            alert("Error al actualizar los datos de la empresa. Asegurate de haber ingresado bien los datos.");
        }
        finally {
            setIsSaving(false);
            setIsEditing(false);
        }
    }
    const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            console.error("No file selected");
            return;
        }
        const token = localStorage.getItem("token");
        const companyId = localStorage.getItem("companyId");
        if (!token || !companyId) {
            console.error("No token or companyId found in localStorage");
            return;
        }
        try {
            const response = await updateCompanyLogo(token, companyId, file);
            if (!response) {
                console.error("No response received from updateCompanyLogo");
                return;
            }
            fetchCompany();
        } catch (error) {
            console.error("Error updating company logo:", error);
        }

    }
    const downloadQRCode = () => {
        const companyId = localStorage.getItem("companyId");
        if (!companyId) {
            console.error("No companyId found in localStorage");
            return;
        }
        const qrCodeUrl = `${window.location.origin}/clientes?companyId=${companyId}`;
        const link = document.createElement('a');
        const uint8array = qrcode(qrCodeUrl);
        link.href = 'data:image/png;base64,' + btoa(String.fromCharCode.apply(null, Array.from(uint8array)));
        link.download = 'qr-code.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    return (
        <main className="h-screen flex flex-col max-md:px-4 box-border">
            {isLoading && <div className="flex items-center h-full justify-center bg-white ">

                <LoadingSpinner isLoading={isLoading} />
            </div>}
            {!isLoading && <article className="flex flex-col items-start justify-center bg-white p-8 w-2xl mx-auto mt-14 rounded border-gray-100 border max-md:w-full">
                <div className="flex items-center justify-start gap-4 mb-6 w-full">
                    <input onChange={handleImageChange} type="file" name="image" id="image" className="hidden" />
                    <label htmlFor="image">

                        <img className="shadow rounded hover:cursor-pointer hover:-translate-y-0.5 transition-transform" src={company?.logo || foodx} width={100} />
                    </label>
                    <span className="text-2xl capitalize font-bold text-gray-800">{company?.name}</span>
                </div>
                <div className="flex flex-col items-start justify-start gap-2 mb-6 w-full text-gray-600">

                    <span >Descripción:  <br />{company?.description}</span>
                    <span>Email: <br /> {company?.email}</span>
                </div>
                <div className="text-gray-600 w-full">
                    <span>Categorías para mostrar al cliente: <br />
                        {company?.categories.join(", ") || ' No hay categorías. Por favor, agregalas editando tu perfíl.'}
                    </span>
                </div>
                <div className="mt-6">
                    <Button variant="secondary" onClick={() => setIsEditing(true)}>Editar</Button>
                </div>
            </article>
            }
            <Button onClick={() => downloadQRCode()} className="mt-4 max-w-2xl mx-auto max-md:w-full"><div className="">
                <FontAwesomeIcon  size="1x" icon={faQrcode} className="mr-4"></FontAwesomeIcon>
                <span>
                    Descargar QR
                </span></div></Button>
            {
                isEditing && <form onSubmit={handleSubmit} action="" className="max-md:w-full flex flex-col items-start justify-center bg-white p-8 w-2xl mx-auto mt-4 rounded border-gray-100 border">
                    <Label htmlFor="name" >
                        Nombre:
                        <Input required name="name" id="name" defaultValue={company?.name}></Input>
                    </Label>
                    <Label required htmlFor="description" className="mt-4">
                        Descripción:
                        <Input name="description" id="description" defaultValue={company?.description} type="text" />
                    </Label>
                    <Label required htmlFor="categories" className="mt-4">
                        Categorías (Separadas por comas):
                        <Input name="categories" id="categories" defaultValue={company?.categories.join(", ")} type="text" />
                    </Label>
                    <Label required htmlFor="password" className="mt-4">
                        Contraseña (para confirmar los cambios):
                        <Input type="password" name="password" className="password"></Input>
                    </Label>
                    <div className="mt-4">
                        <Button className="mt-4" type="submit">
                            {isSaving ? "Guardando..." : "Guardar Cambios"}
                        </Button>
                        <Button variant="secondary" className="ml-2 mt-4" onClick={() => setIsEditing(false)}>Cancelar</Button>
                    </div>
                </form>
            }
        </main>
    );
}