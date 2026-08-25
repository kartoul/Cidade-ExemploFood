import { useState,useEffect } from "react"

const Tarefas = () => {
    const [tarefas, setTarefas]=useState(()=>{
        const salvarTarefa = localStorage.getItem("item-tarefa")
        return salvarTarefa ? JSON.parse(salvarTarefa):[];
    });
    const [campo, setCampo]=useState("");

    useEffect(()=>{
        localStorage.setItem("item-tarefa", JSON.stringify(tarefas));
    }, [tarefas])
    const AdicionarTarefa=()=>{
        setTarefas()
    }

  return (
    <>
      
    </>
  )
}

export default Tarefas
