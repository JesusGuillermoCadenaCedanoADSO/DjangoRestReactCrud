import { Link } from "react-router-dom"
import LogoutButton from './LogoutButton';
import { useAuth } from '../AuthContext.jsx';

export function Navigation(){
    const { user } = useAuth();

    return(
        <div className="flex justify-between py-3">
            <div>
                <Link to="/tasks">
                    <h1 className="font-bold text-3xl mb-1">Task App</h1>
                </Link>
                <div className="text-[20px] text-black">{user?.username || ''}</div>
            </div>
            <LogoutButton />
            <button className="bg-indigo-500 px-3 py-2 rounded-lg">
                <Link to = "/tasks-create">create task</Link>
            </button>
        </div>
    )
}