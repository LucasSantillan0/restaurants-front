import { useNavigate } from "react-router";
import { Button } from "~/components/common/Button";
import { Input } from "~/components/common/Input";
import { adminLogin } from "~/services/Admin";

export default function SuperAdminLogin() {
    const navigate = useNavigate();
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const email = formData.get("email");
        const password = formData.get("password");
        if (!email || !password) {
            console.error("Email and password are required");
            return;
        }
        try {
            const response = await adminLogin(email as string, password as string);
            if(!response || !response.token) {
                console.error("Login failed, no token received");
                return;
            }
            localStorage.setItem("adminToken", response.token);
            navigate("/superadmin");
        }
        catch (error) {
            console.error("Login failed:", error);
            alert("Login failed. Please check your credentials.");
        }
    };

    return (
        <main className="h-screen flex flex-col items-center justify-center ">
            <div className="bg-white p-8 w-96">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">Email</label>
                        <Input name="email" type="password" id="email" required ></Input>
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="password">Password</label>
                        <Input name="password" type="password" id="password"  required />
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-200">Login</Button>
                </form>
            </div>
        </main>
    );
}