import useSwitch from "./useSwitch"

import useDate from "./useDate"

function App() {

  // setto var di stato per gestione true/false
  const [isOn, toggle] = useSwitch();

  const currentDate = useDate();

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
    </>

  )
}

export default App
