import { environment } from "./Environment";

export interface LoginProps {
    email: string;
    password: string;
}
export interface LoginResponse {
    company: {
        _id: string;
        name: string;
        description: string;
        categories: string[];
    };
    token: string;
}
export const login = async (data: LoginProps) => {
    const response = await fetch(`${environment.apiUrl}/companies/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })
    if (!response.ok) {
        throw new Error("Login failed");
    }
    console.log(response);
    return response.json() as Promise<LoginResponse>;
}

export const resetPassword = async (email: string) => {
    const response = await fetch(`${environment.apiUrl}/companies/forgot-password`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
    });
    if (!response.ok) {
        if (response.status === 500) {
            throw new Error("Reset password failed");
        }
        return {}
    }
    return response.json();
}

export const changePassword = async (token: string, password: string) => {
    const response = await fetch(`${environment.apiUrl}/companies/reset-password`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ newPassword: password, token }),
    });
    if (!response.ok) {
        throw new Error("Change password failed");
    }
    return response.json();
}
export interface Company {
    _id: string;
    name: string;
    description: string;
    categories: string[];
    email: string;
    isActive: boolean;
    password: string;
    logo: string;	
    totalGains?: number;
    tokens:number;
    lastInsight?: string;
}
export const getCompany = async (token: string, companyId: string) => {
    const response = await fetch(`${environment.apiUrl}/companies/profile/${companyId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) {
        throw new Error("Failed to fetch company data");
    }
    return response.json() as Promise<Company>;
}
export const getCompanyForClient = async (token: string, companyId: string) => {
    const response = await fetch(`${environment.apiUrl}/companies/profile/${companyId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) {
        throw new Error("Failed to fetch company data");
    }
    return response.json() as Promise<Company>;
}

interface UpdateCompanyProps {
    name?: string;
    description?: string;
    categories?: string[];
    password: string;
}
export const updateCompany = async (token: string, companyId: string, data: UpdateCompanyProps) => {
    const response = await fetch(`${environment.apiUrl}/companies/profile/${companyId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            'x-token': token,
        },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error("Failed to update company data");
    }
    return response.json();
}

export const updateCompanyLogo = async (token: string, companyId: string, file: File) => {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(`${environment.apiUrl}/companies/logo/${companyId}`, {
        method: "POST",
        headers: {
            'x-token': token,
        },
        body: formData,
    });

    if (!response.ok) {
        throw new Error("Failed to update company logo");
    }
    return response.json();
}

export const companyPing = async (token:string) => {
    const response = await fetch(`${environment.apiUrl}/companies/ping`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            'x-token': token,
        },
    });
    if (!response.ok) {
        throw new Error("Ping failed");
    }
    return response.json();
}