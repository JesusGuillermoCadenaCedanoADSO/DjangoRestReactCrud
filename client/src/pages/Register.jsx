import { Link } from "react-router-dom"
import Form from "../components/Form"

function Register() {
    // return <Form route="/api/user/register/" method="register" />
    return (
        <div className="flex justify-between py-3">
            <Link to="/login">
                <h1 className="font-bold text-3xl mb-4">Login</h1>
            </Link>
            <Form route="/user/register/" method="register"/>
        </div>
    )
}

export default Register