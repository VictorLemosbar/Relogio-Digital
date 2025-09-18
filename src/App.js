import { useStat, useEffect, useState } from "react";


function Relogio() {

  //Variavel de estado que guarda a hora

  const [hora, setHora] = useState( new Date() );

  useEffect(() => {
    const idInterval = setInterval(() => {
      console.log("Atualizando relogio... ")
      setHora(new Date())
    },1000)

    return() => {
      clearInterval(idInterval)
      console.log("Relogio parado. Intervalo limpo ")
    }
  })

  return(

    <div>
      <h2> Relogio Digital </h2>
      <p>A hora atual é {hora.toLocaleTimeString()}</p>
    </div>
  )

}

export default Relogio