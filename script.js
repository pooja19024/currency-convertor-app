const BASE_URL =
  "https://latest.currency-api.pages.dev/v1/currencies";


const dropdowns=document.querySelectorAll(".dropdown select");  //accessing the select in dropdown.
const btn = document.querySelector("form button");
const fromCurr =document.querySelector(".from select");
const toCurr =document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Filling Dropdowns with Currencies
for (let select of dropdowns) {
  for(currCode in countryList) {
    let newOption = document.createElement ("option");
    newOption.innerText = currCode;
    newOption.value=currCode;


    // The “From” dropdown is set to USD and the “To” dropdown is set to INR by default.
    if(select.name === "from" && currCode === "USD"){
      newOption.selected = "selected";
    } else if(select.name === "to" && currCode === "INR"){
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  // Update Flag When Dropdown Changes
   select.addEventListener("change" , (evt) => {
    updateFlag(evt.target);
   });
}

// update exchange rate
const updateExchangeRate =  async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === ""  || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const URL =`${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  try {
  let response = await fetch(URL);
  let data = await response.json();
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

  let finalAmount = (amtVal * rate).toFixed(2) ;
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
  msg.innerText = "Error fetching exchannge rate. Try again!";
  }
}; 


//The updateFlag() Function
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// event listeners
btn.addEventListener("click" ,(evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load" ,() => {
  updateExchangeRate();
});