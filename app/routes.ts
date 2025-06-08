import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [index("routes/home.tsx"),
route(
    '/dashboard',
    "routes/dashboard/dashboard.tsx", [
    index('components/dashboard/dashboard.tsx'),
    route('/dashboard/products', 'components/products/products.tsx'),
    route('/dashboard/tables', 'components/tables/tables.tsx'),]
),
route('/login', 'routes/login/login.tsx')] satisfies RouteConfig;
