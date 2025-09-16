import { useState } from "react"

export default function RunScore (){
    let [runs, setRuns] = useState(0)
    let [six, setSix] = useState(0); 
    let [four, setFour] = useState(0); 

    const handleSing = () => {
        const updatedRun = runs + 1; 
        setRuns(updatedRun); 
    }

    const handleFour = () => {
        const updatedRun = runs + 4; 
        const countFour = four +1;
        setFour(countFour)
        setRuns(updatedRun); 
    }

    const handleSix = () => {
        const updatedRun = runs + 6; 
        const countSix = six +1;
        setSix(countSix)
        setRuns(updatedRun); 
        

    }
    const handleClear = () => {
        setRuns(0)
        setSix(0)
        setFour(0)
    }
    return (
        <div className="card">
            <h1>Player: Kangu</h1>
            {
              runs > 50 && <p>You hit HALF CENTURY!</p>
            }
            <h2>Score: {runs}</h2>
            <h3 className="card">Total four: {four}</h3>
            <h3 className="card">Total six: {six}</h3>
            <div>
                <button onClick={handleSing}>Single</button>
                <button onClick={handleFour}>Four</button>
                <button onClick={handleSix}>Six</button>
                <button onClick={handleClear}>Clear</button>
            </div>
        </div>
    )
}