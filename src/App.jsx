import useSwitch from "./useSwitch"

import useDate from "./useDate"

import useCustomPoiter from "./useCustomPointer";

function App() {

  // setto var di stato per gestione true/false
  const [isOn, toggle] = useSwitch();

  const currentDate = useDate();

  const costumPointer = useCustomPoiter("Ale");

  return (
    <>
      <div>
        <h1>il valore è : {isOn ? "ON" : "OFF"}</h1>
        <button onClick={toggle}>Cambia Stato</button>
      </div>

      <div>
        <h1>Data e ora attuali:</h1>
        <p>{currentDate.toLocaleString()}</p>
      </div>

      <div>
        <h1>sposta il mause per vedere il cursore personalizzato</h1>
        {costumPointer}
      </div>
    </>

  )
}

export default App
