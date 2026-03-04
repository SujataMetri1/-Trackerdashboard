let expense=[];
let currentFilter="All";
document.getElementById("date").valueAsDate = new Date();

document.getElementById("expenseForm").addEventListener("submit", function(e){
  e.preventDefault();
  
  let title = titleInput.value.trim();
  let amount = parseFloat(amountInput.value);
  let category = categoryInput.value;
  let date = dateInput.value;
});
function toggleTheme() {
  document.body.classList.toggle("dark");
}
