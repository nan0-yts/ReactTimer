import { useState } from 'react'
import './App.css'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <div className="app">
      <Title />
      <Modes />
      <Time />
      <Control />
      <Log />

    </div>
    </>
  )
}


function Title () {
  return (
    <h1>集中タイマー</h1>
  )
}

function Modes () {
  return (
    <>
    <Active />
    <Interval />
    </>
  )
}

function Active () {
  return (
    <button className="mode active">集中</button>
  )
}

function Interval() {
  return (
    <button className="mode">休憩</button>
  )
}

function Time () {
  return (
    <div className="time"></div>
  )
}

function Control() {
  return (
    <>
    <Start />
    <Reset />
    </>
  )
}

function Start () {
  const [timeStart, setTimeStart]=useState(0)

  function handleClick() {
    setTimeStart(timeStart + 1);
  }
  return (
    <button className="primary" onClick={handleClick}>{timeStart}</button>
  )
}

function Reset () {
  return (
 <button>リセット</button>
  ) 
}

function Log () {
  return (
    <>
    <ul className="log"><li className="empty">まだ記録がありません</li></ul>
  </>
  )
}
export default App
