let incomee = 0;

function saveIncome() { 
  let income_value = document.getElementById('income').value; 
  let budget_form = document.getElementById("monthly_income");

  let income_g = income_value === "" ? 0 : Number(income_value);
  incomee = income_g;

  if (income_value === "") {
    alert("You did not enter any budget amount — continuing with Rs. 0 as your budget.");
  } else {
    alert(`Your budget amount is Rs. ${income_g}`);
  }

  updateRemaining();
  budget_form.style.display = "none";
  expense_formm.style.display = "block"; 
  table_section.style.display = "block";
  calculate_section.style.display = "block";

  return incomee;
}

expense_formm = document.getElementById("expense_form");
expense_formm.addEventListener("submit",myfun);
function myfun(e){
    e.preventDefault();
    fun_type();
    expense_formm.reset();
    dynamic.innerHTML = "";
    
}

let month = [];
let sno = 1;
let type_of_expensee = document.getElementById('type_of_expense');
const dynamic = document.getElementById("dynamic_field");

const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "text";
  input.id = "name_d";
  input.name = "name_d";
  
type_of_expensee.addEventListener("change",(event)=>{
    const selectValue = event.target.value;
    console.log(selectValue);
  
  if (selectValue === "family") {
    label.textContent = `Name of Family Member: `;
    input.placeholder = "Enter family member name";
  } 
  else if (selectValue === "friends") {
    label.textContent = `Name of Friend: `;
    input.placeholder = "Enter friend name";
  } 
  else if (selectValue === "festivals") {
    label.textContent = `Festival Name: `;
    input.placeholder = "Enter festival name";
  } 
  else if (selectValue === "occasions") {
    label.textContent = `Occasion Name: `;
    input.placeholder = "Enter occasion name";
  } 
  else if (selectValue === "loans") {
    label.textContent = `Type of Loan: `;
    input.placeholder = "Enter loan type";
  } 
  else if (selectValue === "savings") {
    label.textContent = `Type of Savings: `;
    input.placeholder = "Enter savings type";
  }

  dynamic.appendChild(label);
  dynamic.appendChild(input);
});
function fun_type(){
let type_of_expense_val = document.getElementById("type_of_expense").value.trim();
let name_dy = document.getElementById("name_d").value.trim();
let purpose = document.getElementById("purpose").value.trim();
let total_spent = Number(document.getElementById("total_spent").value.trim());

const month_d = {sno:sno++,
                type_of_expense: type_of_expense_val,
                name:name_dy,
                purpose:purpose,
                total_spent: total_spent};
        month.push(month_d);
        console.log(month);
        displayexpense();
} 
function displayexpense(){
const tablebody = document.getElementById("table_body");
tablebody.innerHTML = "";
month.forEach((month_d,index) => {
    const row = document.createElement("tr");
row.innerHTML = `<td>${index+1}</td>
                <td>${month_d.type_of_expense}</td>
                <td>${month_d.name}</td>
                <td>${month_d.purpose}</td>
                <td>Rs. ${month_d.total_spent}</td>
                <td>
                    <button id="edit_btn" onclick = edit_fun(${month_d.sno})>Edit</button>
                    <button id="delete_btn" onclick = delete_fun(${month_d.sno})>Delete</button>
                </td>`;
            tablebody.appendChild(row);
        });
        calculateTotal();
    }
function edit_fun(id){
 let month_d = month.find(s => s.sno===id);
 if(month_d){
     let new_total = prompt("Enter the new spent money",month_d.total_spent);
     if(new_total !== null){
         month_d.total_spent = new_total;
         displayexpense();
        }    
      }
    }
function delete_fun(id){
  month = month.filter(s => s.sno !== id);
   displayexpense();
  }

function calculateTotal(){
  const totalspentt = month.reduce((sum,e) => sum + Number(e.total_spent),0);
  total_amount = document.getElementById("total");
  total_amount.textContent = "Total Spent: Rs. "+totalspentt;
  updateRemaining();
}
function updateRemaining(){
  const totalspentt = month.reduce((sum,e) => sum+Number(e.total_spent),0);
  let remaining =  incomee - totalspentt;
  let remaining_amount = document.getElementById("remaining_balance");
  remaining_amount.textContent = "Remaining Budget: Rs. "+remaining;
  let total_budgett = document.getElementById("total_budget");
  total_budgett.textContent = "Total Monthly Budget: Rs. "+incomee;
}
