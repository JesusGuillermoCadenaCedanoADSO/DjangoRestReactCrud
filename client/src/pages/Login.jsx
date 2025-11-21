import { Link } from "react-router-dom"
import Form from "../components/Form"

function Login() {
    //return <Form route="/api/token/" method="login" />
    
    return( 
    <div className="flex justify-between py-3">
        <Link to="/register">
            <h1 className="font-bold text-3xl mb-4">Register</h1>
        </Link>
        <Form route="/token/" method="login" />
    </div>
    )
}

export default Login