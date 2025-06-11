import { environment } from "./Environment";

export const adminLogin = async (key: string, password: string) => {
    const response = await fetch(`${environment.apiUrl}/companies/admin-login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "key": key,
            "secret": password,
        },
        body: JSON.stringify({}),
    });
    if (!response.ok) {
        throw new Error("Change password failed");
    }
    return response.json() as Promise<{ token: string }>;
}
export const adminPing = async (key: string, pass: string, token: string) => {
    const response = await fetch(`${environment.apiUrl}/companies/admin-ping`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "key": key,
            "secret": pass,
            "x-token": token,
        },
    });
    if (!response.ok) {
        throw new Error("Admin ping failed");
    }
    return response.json() as Promise<{ message: string }>;
}

export const getAllCompanies = async ( token: string) => {
    const response = await fetch(`${environment.apiUrl}/companies`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
      
            "x-token": token,
        },
    });
    if (!response.ok) {
        throw new Error("Get companies failed");
    }
    return response.json() as Promise<{ companies: Array<{ _id: string, name: string }> }>;
}

interface createCompanyProps {
    name: string;
    description: string;
    email: string;
    password: string;
}
export const createCompany = async (key: string, pass: string, token: string, company: createCompanyProps) => {
    const response = await fetch(`${environment.apiUrl}/companies`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "key": key,
            "secret": pass,
            "x-token": token,
        },
        body: JSON.stringify({ ...company }),
    });
    if (!response.ok) {
        throw new Error("Create company failed");
    }
    return response.json() as Promise<{ company: { _id: string, } }>;
}