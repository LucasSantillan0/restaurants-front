import { useEffect, useState } from "react";
import { getAllCompanies } from "~/services/Admin";
import type { Company } from "~/services/Company";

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
                        <p className="text-gray-500">Gains: {company.totalGains||0}</p>
                    </div>

                ))}
        </main>
    </div>
}