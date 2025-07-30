import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import foodx from "~/assets/foodx.png";
import { NavLink } from "react-router";
export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Foodx" },
    {
      name: "description",
      content: "Foodx es un sistema de gestión de restaurantes que te ayuda a administrar tu negocio de manera eficiente.",
    },
  ];
}

export function loader({ context }: Route.LoaderArgs) {
  return { message: context.VALUE_FROM_NETLIFY };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return <div className="flex flex-col items-center justify-start h-screen mt-6 px-4 text-center">
    <img src={foodx} alt="Logo de foodx" width={240} />
    <span className="text-2xl my-6 font-bold text-gray-800">Gestión de pedidos para restaurantes</span>
    <span className="text-gray-500">Deja que tus clientes ordenen sus comidas, minimiza intermediarios</span>
    <NavLink to="/login" className='mt-6 text-blue-500'> Iniciar sesión</NavLink>
  </div>;
}
