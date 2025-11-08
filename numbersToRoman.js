const numberInput=document.getElementById("number");
const output=document.getElementById("output");
const convertButton=document.getElementById("convert-btn")

const romanMap=[
  {value:1000,symbol:"M"},
  {value:900,symbol:"CM"},
  { value: 500, symbol: "D" },
  { value: 400, symbol: "CD" },
  { value: 100, symbol: "C" },
  { value: 90, symbol: "XC" },
  { value: 50, symbol: "L" },
  { value: 40, symbol: "XL" },
  { value: 10, symbol: "X" },
  { value: 9, symbol: "IX" },
  { value: 5, symbol: "V" },
  { value: 4, symbol: "IV" },
  { value: 1, symbol: "I" }
];  
//console.log(romanMap[0]);
//const inputInteger=parseInt(numberInput.value);
let result='';
convertButton.addEventListener("click",(e)=>{
    e.preventDefault();
  if(numberInput.value===''||!parseInt(numberInput.value)){
    result="Please Enter A valid number";
    
  }
  else{
    let num=parseInt(numberInput.value);
    let roman="";
    for(let i=0; i < romanMap.length; i++){
      while(num >= romanMap[i].value){
        roman += romanMap[i].symbol;
        num -= romanMap[i].value;
      }

    }  
    result=roman;
    
  }
  output.textContent=result;

})