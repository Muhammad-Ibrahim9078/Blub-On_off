  import { useState } from "react"; 

function App(){
   const [isOn, setIsOn] = useState(false); 

function handleClick() { 
setIsOn(!isOn); 
} return ( 
<div className="flex flex-col items-center justify-center h-screen bg-gray-100"> 

{/* Bulb Image */} 
<img src={isOn ? "https://www.w3schools.com/js/pic_bulbon.gif" : "https://www.w3schools.com/js/pic_bulboff.gif"}
alt="Light Bulb" className="w-40 h-60 mb-6" /> 

{/* Button */} 

<button onClick={handleClick} className="px-6 py-2 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600" > 

{isOn ? "Turn OFF" : "Turn ON"} </button> 
</div>
 );} 

export default App;