import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [index("routes/home.tsx"),
route('/reset-password', 'routes/reset-password/reset-password.tsx'),
route('/change-password', 'routes/change-password/change-password.tsx'),
route(
    '/dashboard',
    "routes/dashboard/dashboard.tsx", [
    index('components/dashboard/dashboard.tsx'),
    route('/dashboard/products', 'components/products/products.tsx'),
    route('/dashboard/tables', 'components/tables/tables.tsx'),
    route('/dashboard/profile', 'components/profile/profile.tsx'),
    route('/dashboard/management', 'components/management/management.tsx'),
    ]
),
route('/login', 'routes/login/login.tsx'),
route('/superadminlogin','routes/superadminlogin/superadminlogin.tsx'),
route('/superadmin','routes/superadmin/superadmin.tsx'),
route('/clientes', 'routes/clients/clients.tsx')] satisfies RouteConfig;
 