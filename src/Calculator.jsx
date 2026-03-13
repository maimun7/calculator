import React, { useState } from "react";
import "./calculator.css";

function Calculator() {

const [input,setInput]=useState("");
const [result,setResult]=useState("");

const calculate=(value)=>{

let newValue=input+value;
setInput(newValue);

try{

let exp=newValue
.replace(/×/g,"*")
.replace(/÷/g,"/")
.replace(/%/g,"/100");

setResult(eval(exp));

}catch{

setResult("");

}

};

const clearAll=()=>{
setInput("");
setResult("");
};

const deleteOne=()=>{

let newValue=input.slice(0,-1);
setInput(newValue);

try{

let exp=newValue
.replace(/×/g,"*")
.replace(/÷/g,"/")
.replace(/%/g,"/100");

setResult(eval(exp));

}catch{

setResult("");

}

};

const equal=()=>{
setInput(result.toString());
};

return(

<div className="container">

<div className="screen">

<div className="big">
{input || "0"}
</div>

<div className="small">
{result}
</div>

</div>

<div className="buttons">

<button className="light" onClick={clearAll}>AC</button>
<button onClick={()=>calculate("%")}>%</button>
<button onClick={deleteOne}>⌫</button>
<button onClick={()=>calculate("÷")}>÷</button>

<button onClick={()=>calculate("7")}>7</button>
<button onClick={()=>calculate("8")}>8</button>
<button onClick={()=>calculate("9")}>9</button>
<button onClick={()=>calculate("×")}>×</button>

<button onClick={()=>calculate("4")}>4</button>
<button onClick={()=>calculate("5")}>5</button>
<button onClick={()=>calculate("6")}>6</button>
<button onClick={()=>calculate("-")}>−</button>

<button onClick={()=>calculate("1")}>1</button>
<button onClick={()=>calculate("2")}>2</button>
<button onClick={()=>calculate("3")}>3</button>
<button onClick={()=>calculate("+")}>+</button>

<button onClick={()=>calculate("00")}>00</button>
<button onClick={()=>calculate("0")}>0</button>
<button onClick={()=>calculate(".")}>.</button>

<button className="equal" onClick={equal}>=</button>

</div>

</div>

);

}

export default Calculator;