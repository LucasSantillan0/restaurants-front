import { useEffect } from "react"
import { useNavigate } from "react-router"
import { companyPing } from "~/services/Company"

export const useCompanyPing = () => {
    const navigate = useNavigate()
    useEffect(() => {
        const ping = async () => {
            try {
                if (!localStorage.getItem('token')) {
                    navigate('/login');
                    return;
                }
                await companyPing(localStorage.getItem('token') || '');

            } catch (error) {
                console.error('Error during company ping:', error);
                navigate('/login');
            }
        }
        ping();
    }, [])
}