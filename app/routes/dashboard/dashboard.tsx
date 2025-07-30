import { Welcome } from "~/welcome/welcome";
import type { Route } from "./+types/dashboard";
import { NavLink, Outlet, useLocation, useNavigation } from "react-router";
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
import { AnimatePresence, motion } from "motion/react";
import { LoadingSpinner } from "~/components/common/LoadingSpinner";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Foodx - Administrador" },
        { name: "description", content: "Gestor de restaurantes" },
    ];
}

export function loader({ context }: Route.LoaderArgs) {
}

const isMobile = navigator.userAgent.match(/(iPad)|(iPhone)|(iPod)|(android)|(webOS)/i)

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
    const navigation = useNavigation()
    const isNavigating = Boolean(navigation.location);
    useEffect(() => {
        console.log("Location changed:", location.pathname);
        if (isMobile) setIsMenuVisible(false)
        console.log(isMenuVisible)
    }, [location.pathname]);

    const activeLinkClass = 'text-gray-700';

    return <main className="h-screen flex flex-col min-md:flex-row relative">

        <nav className="       
        min-md:w-48
        "

        >
            <div className=" bg-red-300 w-full items-center
        text-white font-bold
        capitalize
        max-md:flex-col
        min-md:flex-col min-md:w-fit max-md:px-4
        max-md:relative
        
       
        min-md:top-0
        z-50  flex flex-row min-md:fixed min-md:h-screen">

                <div className="flex items-center justify-center w-full gap-2  max-md:justify-between
       min-md:w-fit relative 
       z-50 bg-red-300 max-md:h-full  py-4
       min-md:px-4
            "

                >
                    <img src={foodx} alt="foodx logo" width={64} />
                    <div className="h-fit w-fit hidden max-md:block ">
                        <FontAwesomeIcon onClick={() => toggleMenu()} icon={faBars} size={"2x"}
                            color="white" className=" cursor-pointer"
                        ></FontAwesomeIcon>
                    </div>
                </div>
                <AnimatePresence>
                    {
                        (isMenuVisible || !isMobile) && <motion.div
                            key={"menu"}
                            className={` flex flex-col gap-4 text-center
                overflow-hidden h-full min-md:w-full justify-between mt-12
                    max-md:gap-0 max-md:mt-0 
                    max-md:absolute top-full 
                    bg-red-300  max-md:h-fit max-md:w-full
                     z-40 
                    
                     
                `}

                            initial={{ translateY: "-100%" }}
                            animate={{ translateY: "0" }}
                            exit={{ translateY: "-100%" }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                        >
                            <div className={`flex  gap-
                 transition-all duration-200 ease-in-out
                 flex-col
                  gap-4 
                  min-md:gap-0
                  min-md:justify-end text-xl   min-md:[&>*]:py-2  min-md:[&>*]:px-8 
                   min-md:h-fit min-md:w-full min-md:flex-col min-md:items-center 
                     *:hover:text-gray-500 *:active:text-gray-500
                    *:block *:w-full *:bg-red-300
                    max-md:h-fit bg-red-300 max-md:pb-4
                    
                 `}>

                                <NavLink to="/dashboard" className={`${location.pathname === '/dashboard' && activeLinkClass} `}>Pedidos</NavLink>
                                <NavLink to="/dashboard/products" className={`${location.pathname === '/dashboard/products' && activeLinkClass} `}>Productos</NavLink>
                                <NavLink to="/dashboard/management" className={`${location.pathname === '/dashboard/management' && activeLinkClass} `}>Ventas</NavLink>
                                <NavLink to="/dashboard/tables" className={`${location.pathname === '/dashboard/tables' && activeLinkClass} `}>Mesas</NavLink>
                                <NavLink to="/dashboard/profile" className={`min-md:hidden ${location.pathname === '/dashboard/profile' && activeLinkClass} `}>
                                    <FontAwesomeIcon icon={faGear} width={20} height={20} ></FontAwesomeIcon>
                                    <span className="ml-2 min-md:hidden">
                                        Configuración
                                    </span>
                                </NavLink>
                            </div>
                            <div className="max-md:hidden">
                                <NavLink to="/dashboard/profile" className={`block py-2 w-full transition-colors hover:text-gray-500 active:text-gray-500  border-r-0 hover:animate-spin ${location.pathname === '/dashboard/profile' && 'animate-spin'} `} >
                                    <FontAwesomeIcon className={`transition-colors duration-300 ${location.pathname === '/dashboard/profile' && 'text-gray-500'}`} icon={faGear} size="2x" width={24} height={24} ></FontAwesomeIcon>
                                    <span className="ml-2 min-md:hidden">
                                        Configuración
                                    </span>
                                </NavLink>
                            </div>
                        </motion.div>
                    }

                </AnimatePresence>
            </div>

        </nav>
        <section className="w-full h-fit">
        
            <Outlet context={{ ordersSocket, products, tables, recipes, stock }} />

        </section>
    </main>
}
