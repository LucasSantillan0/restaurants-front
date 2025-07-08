import { Welcome } from "~/welcome/welcome";
import type { Route } from "./+types/dashboard";
import { NavLink, Outlet, useLocation } from "react-router";
import foodx from "~/assets/foodx.png";
import { useOrdersSocket } from "~/components/common/socket/useOrdersSocket";
import { useSocket } from "~/components/common/socket/useSocket";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faHamburger } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { useCompanyPing } from "~/components/common/hooks/useCompanyPing";
import { useProducts } from "~/components/common/hooks/useProducts";
import { useTables } from "~/components/common/hooks/useTables";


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

    useEffect(() => {
        setIsMenuVisible(false);
    },[location.pathname])


    return <main className="h-screen flex flex-col">

        <nav className="flex flex-row
         p-4 bg-red-300 w-full items-center
        text-white font-bold
        capitalize
        max-md:flex-col
        " >
            <div className="flex items-center justify-between w-full gap-2">
                <img src={foodx} alt="foodx logo" width={64} />
                <div className="h-fit w-fit hidden max-md:block">
                    <FontAwesomeIcon onClick={() => toggleMenu()} icon={faBars} size={"2x"}
                        color="white" className="cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 active:scale-95"
                        ></FontAwesomeIcon>
                </div>
            </div>
            <div
                className={` flex flex-col gap-4 text-center
                overflow-hidden h-fit min-md:w-full 
                `}
            >
                <div className={`flex flex-col gap-4
                 transition-all duration-300 ease-in-out
                  z-10 min-md:flex-row min-md:gap-8 min-md:items-center min-md:h-fit min-md:w-full
                  min-md:justify-center text-xl 
                    ${isMenuVisible ? "h-40" : " h-0"}`}>

                    <NavLink to="/dashboard" className='transition-colors hover:text-gray-500 active:text-gray-500'>Pedidos</NavLink>
                    <NavLink to="/dashboard/products" className='transition-colors hover:text-gray-500 active:text-gray-500'>Productos</NavLink>
                    <NavLink to="/dashboard/tables"className='transition-colors hover:text-gray-500 active:text-gray-500'>Mesas</NavLink>
                    <NavLink to="/dashboard/profile"className='transition-colors hover:text-gray-500 active:text-gray-500'>Perfil</NavLink>
                </div>
            </div>
        </nav>
        <section className="">
            <Outlet context={{ ordersSocket, products, tables }} />

        </section>
    </main>
}
