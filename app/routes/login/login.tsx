import { Button } from "~/components/common/Button";
import { Input } from "~/components/common/Input";

export default function Login () {
    return (
        <body>
            
            <form action="">
                <Input type="email" className="outline-0  border border-gray-300" />
                <Input type="password" />
                <Button type="submit">Login</Button>
            </form>
        </body>
    );
}