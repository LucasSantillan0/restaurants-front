import { Welcome } from "~/welcome/welcome";
import type { Route } from "./+types/dashboard";
import { NavLink, Outlet, useLocation } from "react-router";
import foodx from "~/assets/foodx.png";
import { useOrdersSocket } from "~/components/common/socket/useOrdersSocket";
import { useSocket } from "~/components/common/socket/useSocket";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faGear, faHamburger } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { useCompanyPing } from "~/components/common/hooks/useCompanyPing";
import { useProducts } from "~/components/common/hooks/useProducts";
import { useTables } from "~/components/common/hooks/useTables";
import { useRecipes } from "~/components/common/hooks/useRecipe";
import { useStock } from "~/components/common/hooks/useStock";


export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Foodx - Administrador" },
        { name: "description", content: "Gestor de restaurantes" },
    ];
}

export function loader({ context }: Route.LoaderArgs) {
}



export default function Home({ loaderData }: Route.ComponentProps) {
    useCompanyPing()
    const ordersSocket = useOrdersSocket()
    const [isMenuVisible, setIsMenuVisible] = useState(false);
    const toggleMenu = () => {
        setIsMenuVisible(!isMenuVisible);
    }
    useSocket(ordersSocket.orders, ordersSocket.setOrders);

    const products = useProducts()
    const tables = useTables()
    const location = useLocation()
    const recipes = useRecipes()
    const stock = useStock()

    useEffect(() => {
        setIsMenuVisible(false);
    }, [location.pathname])


    return <main className="h-screen flex flex-col">

        <nav className="flex flex-row
         p-4 bg-red-300 w-full items-center
        text-white font-bold
        capitalize
        max-md:flex-col

        " >
            <div className="flex items-center justify-center w-fit gap-2         max-md:w-full max-md:justify-between">
                <img src={foodx} alt="foodx logo" width={64} />
                <div className="h-fit w-fit hidden max-md:block">
                    <FontAwesomeIcon onClick={() => toggleMenu()} icon={faBars} size={"2x"}
                        color="white" className="cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 active:scale-95"
                    ></FontAwesomeIcon>
                </div>
            </div>
            <div
                className={` flex flex-col gap-4 text-center
                overflow-hidden h-fit min-md:w-full justify-end
                `}
            >
                <div className={`flex flex-col gap-
                 transition-all duration-100 ease-in-out
                  z-10 min-md:flex-row min-md:items-center min-md:h-fit min-md:w-full
                  min-md:justify-end text-xl   min-md:[&>*]:border-white min-md:[&>*]:border-r min-md:[&>*]:px-4 
                  max-md:gap-4
                    ${isMenuVisible ? "h-52" : " h-0"}`}>

                    <NavLink to="/dashboard" className=' transition-colors hover:text-gray-500 active:text-gray-500'>Pedidos</NavLink>
                    <NavLink to="/dashboard/products" className='transition-colors hover:text-gray-500 active:text-gray-500'>Productos</NavLink>
                    <NavLink to="/dashboard/management" className='transition-colors hover:text-gray-500 active:text-gray-500'>Registros</NavLink>
                    <NavLink to="/dashboard/tables" className='transition-colors hover:text-gray-500 active:text-gray-500 '>Mesas</NavLink>
                    <NavLink to="/dashboard/profile" className='transition-colors hover:text-gray-500 active:text-gray-500  border-r-0' style={{ borderRight: "none !important" }}>
                        <FontAwesomeIcon icon={faGear} width={20} height={20} className="hover:animate-spin"></FontAwesomeIcon>
                        <span className="ml-2 min-md:hidden">
                            Configuración
                        </span>
                    </NavLink>
                </div>
            </div>
        </nav>
        <section className="">
            <Outlet context={{ ordersSocket, products, tables, recipes, stock }} />

        </section>
    </main>
}
