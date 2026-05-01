import useSwitch from "./useSwitch"

function App() {

  // setto var di stato per gestione true/false
  const [isOn, toggle] = useSwitch();

  return (
    <div>
      <h1>il valore è : {isOn ? "ON" : "OFF"}</h1>
      <button onClick={toggle}>Cambia Stato</button>
    </div>
  )
}

export default App
