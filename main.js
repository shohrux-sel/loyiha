const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

const monthRange = document.getElementById("monthRange");
const monthValue = document.getElementById("monthValue");

priceRange.oninput = () => {
  priceValue.innerText = priceRange.value;
};

monthRange.oninput = () => {
  monthValue.innerText = monthRange.value + " мес.";
};




