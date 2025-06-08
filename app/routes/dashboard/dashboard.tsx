import { Welcome } from "~/welcome/welcome";
import type { Route } from "./+types/dashboard";
import { NavLink, Outlet } from "react-router";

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
    return <body className="h-screen flex flex-row">

        <aside className="flex flex-col gap-4 p-4 bg-gray-200 max-w-60 h-full" >
            <NavLink to="/dashboard">dashboard</NavLink>
            <NavLink to="/dashboard/products">products</NavLink>
            <NavLink to="/dashboard/tables">tables</NavLink>
        </aside>
        <main className="">
            <Outlet />
            
    </main>
    </body>
}
