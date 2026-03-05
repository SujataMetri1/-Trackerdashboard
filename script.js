let expenses = [];
let currentFilter = "All";

document.getElementById("date").valueAsDate = new Date();

document.getElementById("expenseForm").addEventListener("submit", function(e){
  e.preventDefault();
  
  let title = titleInput.value.trim();
  let amount = parseFloat(amountInput.value);
  let category = categoryInput.value;
  let date = dateInput.value;

  titleError.textContent = "";
  amountError.textContent = "";

  if(!title){
    titleError.textContent = "Title required";
    return;
  }

  if(!amount || amount <= 0){
    amountError.textContent = "Enter positive amount";
    return;
  }

  expenses.push({
    id: Date.now(),
    title, amount, category, date
  });

  this.reset();
  dateInput.valueAsDate = new Date();
  render();
});

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

function render(){
  let list = document.getElementById("expenseList");
  list.innerHTML = "";

  let filtered = expenses.filter(exp => {
    if(currentFilter === "All") return true;
    if(["Food","Travel","Bills","Shopping","Others"].includes(currentFilter))
      return exp.category === currentFilter;
    
    let now = new Date();
    let expDate = new Date(exp.date);
    
    if(currentFilter === "Month")
      return expDate.getMonth() === now.getMonth() &&
             expDate.getFullYear() === now.getFullYear();
    
    if(currentFilter === "Week"){
      let weekAgo = new Date();
      weekAgo.setDate(now.getDate()-7);
      return expDate >= weekAgo;
    }
  });

  filtered.forEach(exp => {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <strong>${exp.title}</strong>
      <div>
        <span class="badge ${exp.category.toLowerCase()}">${exp.category}</span>
      </div>
      <div>₹${exp.amount}</div>
      <div>${exp.date}</div>
      <div class="card-actions">
        <button onclick="editExpense(${exp.id})">Edit</button>
        <button onclick="deleteExpense(${exp.id})">Delete</button>
      </div>
    `;
    list.appendChild(card);
  });

  updateStats();
}

function deleteExpense(id){
  if(confirm("Delete this expense?")){
    expenses = expenses.filter(e => e.id !== id);
    render();
  }
}

function editExpense(id){
  let exp = expenses.find(e => e.id === id);
  titleInput.value = exp.title;
  amountInput.value = exp.amount;
  categoryInput.value = exp.category;
  dateInput.value = exp.date;
  expenses = expenses.filter(e => e.id !== id);
  render();
}

function setFilter(filter){
  currentFilter = filter;
  document.querySelectorAll(".filters button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
  render();
}


render();