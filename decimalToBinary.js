// Get references to DOM elements
const numberInput = document.getElementById("number-input");
const convertBtn = document.getElementById("convert-btn");
const animateBtn=document.getElementById("animate-btn");
const result = document.getElementById("result");
const animationContainer = document.getElementById("animation-container");

// Animation data showing the recursive call sequence for input 5
const animationData = [
  {
    inputVal: 5,
    addElDelay: 1000, // delay before adding the function call to the screen
    msg: 'decimalToBinary(5) returns "10" + 1 (5 % 2). Then it pops off the stack.',
    showMsgDelay: 15000, // delay before showing explanation
    removeElDelay: 20000, // delay before removing the element
  },
  {
    inputVal: 2,
    addElDelay: 1500,
    msg: 'decimalToBinary(2) returns "1" + 0 (2 % 2) and gives that value to the stack below. Then it pops off the stack.',
    showMsgDelay: 10000,
    removeElDelay: 15000,
  },
  {
    inputVal: 1,
    addElDelay: 2000,
    msg: "decimalToBinary(1) returns '1' (base case) and gives that value to the stack below. Then it pops off the stack.",
    showMsgDelay: 5000,
    removeElDelay: 10000,
  }
];

// Recursive function to convert decimal to binary
const decimalToBinary = (input) => {
  // Base case: return '0' or '1'
  if (input === 0 || input === 1) {
    return String(input);
  } else {
    // Recursive case: divide by 2, convert quotient, then append remainder
    return decimalToBinary(Math.floor(input / 2)) + (input % 2);
  }
};

// Function to show a visual animation of how recursion works for 5
const showAnimation = () => {
  result.innerText = "Call Stack Animation";

  // Loop through each animation step
  animationData.forEach((obj) => {
    // Add the call frame after a delay
    setTimeout(() => {
      animationContainer.innerHTML += `
        <p id="${obj.inputVal}" class="animation-frame">
          decimalToBinary(${obj.inputVal})
        </p>
      `;
    }, obj.addElDelay);

    // Show the explanation message after a further delay
    setTimeout(() => {
      document.getElementById(obj.inputVal).textContent = obj.msg;
    }, obj.showMsgDelay);

    // Remove the frame (simulate "popping" off the call stack)
    setTimeout(() => {
      document.getElementById(obj.inputVal).remove();
    }, obj.removeElDelay);
  });

  // After all animations finish, display the final binary result
  setTimeout(() => {
    result.textContent = decimalToBinary(5);
  }, 20000);
};

// Validate user input and handle the conversion
const checkUserInput = () => {
  const inputInt = parseInt(numberInput.value);

  // Ensure valid positive integer input
  if (!numberInput.value || isNaN(inputInt) || inputInt < 0) {
    alert("Please provide a decimal number greater than or equal to 0");
    return;
  }


  // Otherwise, directly show conversion result
  result.textContent = decimalToBinary(inputInt);

  // Clear input field after conversion
  numberInput.value = "";
};

// Run conversion when button is clicked
convertBtn.addEventListener("click", checkUserInput);
  // Show special animation if input is 5
animateBtn.addEventListener("click",()=>{
    showAnimation();
    return;
});

// Allow pressing "Enter" to trigger conversion as well
numberInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkUserInput();
  }
});
