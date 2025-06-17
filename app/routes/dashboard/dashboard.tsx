import { Welcome } from "~/welcome/welcome";
import type { Route } from "./+types/dashboard";
import { NavLink, Outlet } from "react-router";
import foodx from "~/assets/foodx.png";
import { useOrdersSocket } from "~/components/common/socket/useOrdersSocket";
import { useSocket } from "~/components/common/socket/useSocket";
export function meta({ }: Route.MetaArgs) {
    return [
        { title: "New React Router App" },
        { name: "description", content: "Welcome to React Router!" },
    ];
}

export function loader({ context }: Route.LoaderArgs) {
    return { message: context.VALUE_FROM_NETLIFY };
}

export default function Home({ loaderData }: Route.ComponentProps) {
    const ordersSocket = useOrdersSocket()
    useSocket(ordersSocket.orders, ordersSocket.setOrders);
    return <main className="h-screen flex flex-col">

        <nav className="flex flex-row gap-6 p-4 bg-red-300 w-full items-center
        text-white font-bold
        capitalize
        " >
            <img src={foodx} alt="foodx logo" width={64} />
            <NavLink to="/dashboard">Pedidos</NavLink>
            <NavLink to="/dashboard/products">Productos</NavLink>
            <NavLink to="/dashboard/tables">Mesas</NavLink>
            <NavLink to="/dashboard/profile">Perfil</NavLink>
        </nav>
        <section className="">
            <Outlet context={{ ...ordersSocket }} />

        </section>
    </main>
}
