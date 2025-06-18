import { useOutletContext } from "react-router";
import type { OrdersSocket } from "../common/socket/useOrdersSocket";
import { Order } from "./components/Order";
import { getTables, type CreateTableResponse } from "~/services/Tables";
import { useEffect, useState } from "react";
import { FilterButton } from "./components/filterButton";
import { useFilter, type OrderFilter } from "./components/useFilter";
import { useTables } from "./components/useTables";
import { useProducts } from "./components/useProducts";

function useFatherSocket() {
    return useOutletContext() as OrdersSocket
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
        serveOrder
     } = useFatherSocket()

    const { filter, filteredOrders, setFilter } = useFilter(orders, restaurantOrders)

    const { tables } = useTables()
    const { products, isLoadingProducts } = useProducts()

    const handleFilterClick = (isActive: boolean, newFilter: OrderFilter) => {
        isActive ? setFilter('none') :
            setFilter(newFilter);
    }

    return (
        <div className="h-screen flex flex-col items-center justify-start mt-8 px-4 ">
            <header>
                <span className="text-xl block w-full text-center mb-4">Ver ordenes</span>
                <div className="flex gap-2 mt-2 max-md:flex-wrap">
                    <FilterButton isHighlighted={filter === "pending"} onToggleSelect={(isActive) =>
                        handleFilterClick(isActive, 'pending')
                    }>Pedidos</FilterButton>
                    <FilterButton isHighlighted={filter === "accepted"} onToggleSelect={(isActive) => handleFilterClick(isActive, 'accepted')}>En cocina</FilterButton>
                    <FilterButton isHighlighted={filter === "completed"} onToggleSelect={(isActive) => handleFilterClick(isActive, 'completed')}>Para servir</FilterButton>
                </div>
            </header>
            {filteredOrders.length > 0 ?
                filteredOrders.map((order) => (
                    <Order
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
                )) : 'No hay ordenes'}
        </div>
    );
}