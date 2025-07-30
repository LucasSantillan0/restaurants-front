import { useOutletContext } from "react-router";
import type { useOrdersSocket } from "../common/socket/useOrdersSocket";
import { Order } from "./components/Order";
import { getTables, type CreateTableResponse } from "~/services/Tables";
import { useEffect, useState } from "react";
import { FilterButton } from "./components/filterButton";
import { useFilter, type OrderFilter } from "./components/useFilter";
import { useProducts } from "../common/hooks/useProducts";
import type { useTables } from "../common/hooks/useTables";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugSaucer } from "@fortawesome/free-solid-svg-icons";

function useFatherSocket() {
    return useOutletContext() as {
        products: ReturnType<typeof useProducts>
        , ordersSocket: ReturnType<typeof useOrdersSocket>,
        tables: ReturnType<typeof useTables>
    }
}

export default function Dashboard() {

    const { orders,
        acceptOrder,
        addCommentToOrder,
        completeOrder,
        rejectOrder,
        setOrders: setOrders,
        restaurantOrders,
        restaurantDeleteOrder,
        serveOrder,
        setOrderAsPaid
    } = useFatherSocket().ordersSocket

    const { products, isLoadingProducts } = useFatherSocket().products

    const { filter, filteredOrders, setFilter } = useFilter(orders, restaurantOrders)

    const { tables } = useFatherSocket().tables

    const handleFilterClick = (isActive: boolean, newFilter: OrderFilter) => {
        isActive ? setFilter('none') :
            setFilter(newFilter);
    }

    return (
        <div className="h-screen flex flex-col items-center justify-start mt-8 px-4 ">
            <header>
                <div className="flex gap-2 mt-2 max-md:flex-wrap">
                    <FilterButton isHighlighted={filter === "pending"} onToggleSelect={(isActive) =>
                        handleFilterClick(isActive, 'pending')
                    }>Pedidos</FilterButton>
                    <FilterButton isHighlighted={filter === "accepted"} onToggleSelect={(isActive) => handleFilterClick(isActive, 'accepted')}>En cocina</FilterButton>
                    <FilterButton isHighlighted={filter === "completed"} onToggleSelect={(isActive) => handleFilterClick(isActive, 'completed')}>Para servir</FilterButton>
                </div>
            </header>
            <section className="flex flex-row flex-wrap justify-start items-start gap-4 mt-4 w-full max-w-6xl">

                {filteredOrders.length > 0 ?
                    filteredOrders.map((order) => (
                        <Order
                            setOrderAsPaid={setOrderAsPaid}
                            companyProducts={products}
                            orders={[...orders, ...restaurantOrders]}
                            tables={tables}
                            key={`${order.id}-${order.date}`}
                            acceptOrder={acceptOrder}
                            rejectOrder={rejectOrder}
                            completeOrder={completeOrder}
                            addCommentToOrder={addCommentToOrder}
                            setOrders={setOrders}
                            restaurantDeleteOrder={restaurantDeleteOrder}
                            serveOrder={serveOrder}
                            {...order} />
                    )) :
                    <div className="w-full flex flex-col items-center justify-center">
                        <FontAwesomeIcon icon={faMugSaucer} size="4x" color="#4a5565 " className="mt-10" width={80} />
                        <span className="text-lg mt-2 text-gray-600 block mx-auto text-center">Aún no hay ordenes</span>
                    </div>}
            </section>
        </div>
    );
}