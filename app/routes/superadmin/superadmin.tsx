import { useEffect, useState } from "react";
import { Button } from "~/components/common/Button";
import { Input } from "~/components/common/Input";
import { Label } from "~/components/common/Label";
import { getAllCompanies } from "~/services/Admin";
import type { Company } from "~/services/Company";
import { environment } from "~/services/Environment";

export default function SuperAdmin() {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const fetchCompanies = async () => {
        const token = localStorage.getItem("adminToken");
        if (!token) {
            console.error("Token not found in local storage");
            return;
        }
        setIsLoading(true);
        try {
            const response = await getAllCompanies(token);
            if (!response) {
                console.error("No companies found");
                return;
            }
            setCompanies(response as any);
        }
        catch (error) {
            console.error("Error fetching companies:", error);
        } finally {
            setIsLoading(false);
        }
    }
    useEffect(() => {
        fetchCompanies();
    }, []);

    const createCompany = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const adminToken = localStorage.getItem("adminToken");
        if (!adminToken) {
            console.error("Admin token not found in local storage");
            return;
        }
        const formData = new FormData(event.currentTarget);
        const newCompany = {
            name: formData.get("name") as string,
            description: formData.get("description") as string,
            email: formData.get("email") as string,
            password: formData.get("password") as string,
            key: formData.get("adminkey") as string,
            secret: formData.get("adminSecret") as string,
        };
        try {
            const response = await fetch(`${environment.apiUrl}/companies`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'x-token': adminToken,
                    key: newCompany.key,
                    secret: newCompany.secret,
                },
                body: JSON.stringify(newCompany),
            });
            if (!response.ok) {
                throw new Error("Failed to create company");
            }
            fetchCompanies(); 
        } catch (error) {
            console.error("Error creating company:", error);

        }
    }
    return <div>
        <main className="h-screen flex flex-col">
            <nav className="flex flex-row gap-6 p-4 bg-red-300 w-full items-center
        text-white font-bold
        capitalize
        " >
            </nav>
            {companies.length > 0 &&
                companies.map((company) => (
                    <div key={company._id} className="bg-white p-6 m-4 rounded shadow-md">
                        <h2 className="text-xl font-semibold">{company.name}</h2>
                        <p className="text-gray-600">{company.description}</p>
                        <p className="text-gray-500">Categories: {company.categories.join(", ")}</p>
                        <p className="text-gray-500">Email: {company.email}</p>
                        <p className="text-gray-500">Gains: {company.totalGains || 0}</p>
                    </div>

                ))}

            <form action="" onSubmit={createCompany} className="flex flex-col gap-4 p-6 bg-white m-4 rounded shadow-md max-w-3xl mx-auto">
                <Label htmlFor="name">
                    name
                    <Input id="name" name="name" />
                </Label>
                <Label htmlFor="description">
                    description
                    <Input id="description" name="description" />
                </Label>
                <Label htmlFor="email">
                    email
                    <Input id="email" name="email" />
                </Label>
                <Label htmlFor="password">
                    password
                    <Input id="password" name="password" />
                </Label>
                <Label htmlFor="adminkey">
                    admin key
                    <Input id="adminkey" name="adminkey" type="password" />
                </Label>
                <Label htmlFor="adminSecret">
                    admin secret
                    <Input id="adminSecret" name="adminSecret" type="password" />
                </Label>
                <Button type="submit">Crear</Button>
            </form>
        </main>
    </div>
}