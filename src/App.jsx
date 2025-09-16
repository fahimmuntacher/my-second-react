import './App.css'
import RunScore from './runs';

function App() {
  function handleCLick(){
    alert("bodda! Touch koicchun je?")
  }

  return (
    <>
    <RunScore></RunScore>
    <button onClick={handleCLick} className='card'>Click me bodda</button>
    </>
  )
}

export default App
