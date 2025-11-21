import { useNavigate } from "react-router-dom"

export function TaskCard({task}){

    const navigate= useNavigate();

    return(
        <div
            className="bg-blue-500 p-3 hover:bg-blue-600 hover:cursor-pointer"
            onClick = {()=>{
                navigate(`/tasks/${task.id}`)
            }}
        >
            <h1 className="font-bold uppercase">{task.title}</h1>
            <p className="text-white">{task.description}</p>
            
        </div>
    )
}