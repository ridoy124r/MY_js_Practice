// // let lis = document.querySelectorAll("li");

// const { createElement } = require("react");

// // for (let i = 0; i < lis.length; i++) {
// //     console.log(lis[i].textContent);
    
    
// // }

// // let p = document.querySelector(".p")

// // p.innerHTML =  "<b>Updated</b> by JavaScript";  


// // let title = document.querySelector("div")

// // title.setAttribute("title", "Some value"   )


// let cartCount = 0;

// let cartElement = document.getElementById("cartCount");

// document.querySelectorAll(".add-to-cart").forEach(btn => { 
    
//      btn.addEventListener('click', () => {
//     cartCount++;
//     cartElement.textContent = cartCount;
//   });
// });

// // Remove from Cart buttons
// document.querySelectorAll('.remove-to-cart').forEach(btn => {
//   btn.addEventListener('click', () => {
//     if (cartCount > 0) {
//       cartCount--;
//       cartElement.textContent = cartCount;
//     }
//   });
// });

// // Select the "Add Expense" button and the table body
// const addExpenseBtn = document.getElementById('addExpenseBtn');
// const tableBody = document.getElementById('expenseTableBody');

// // Add click event listener to "Add Expense" button
// addExpenseBtn.addEventListener('click', () => {
//   // Create a new table row
//   const newRow = document.createElement('tr');

//   // Create Date cell
//   const dateCell = document.createElement('td');
//   const dateInput = document.createElement('input');
//   dateInput.type = "date";
//   dateCell.appendChild(dateInput);

//   // Create Description cell
//   const descCell = document.createElement('td');
//   const descInput = document.createElement('input');
//   descInput.type = "text";
//   descInput.placeholder = "Description";
//   descCell.appendChild(descInput);

//   // Create Amount cell
//   const amountCell = document.createElement('td');
//   const amountInput = document.createElement('input');
//   amountInput.type = "number";
//   amountInput.placeholder = "Amount";
//   amountCell.appendChild(amountInput);

//   // Create Actions cell (Remove button)
//   const actionCell = document.createElement('td');
//   const removeBtn = document.createElement('button');
//   removeBtn.textContent = "Remove";
//   removeBtn.addEventListener('click', () => {
//     tableBody.removeChild(newRow);
//   });
//   actionCell.appendChild(removeBtn);

//   // Append cells to row
//   newRow.appendChild(dateCell);
//   newRow.appendChild(descCell);
//   newRow.appendChild(amountCell);
//   newRow.appendChild(actionCell);

//   // Append row to table body
//   tableBody.appendChild(newRow);
// });




// let add = document.querySelector("ul");
// li = document.createElement("li");

// li.textContent = "New task Is here"


// add.appendChild(li)


// let add = document.querySelector("p");


// add.addEventListener("click",()=> {

//     add.style.backgroundColor= 'blue';
//     add.style.color = "white"

    
// }
// )

// add.addEventListener("dblclick",()=> {

//     add.style.backgroundColor= 'yellow';
//     add.style.color = "black"

    
// }
// )

// let add = document.querySelector("input",);

// add.addEventListener("input",(e)=>{
//    if(e.data !== null){
//     console.log(e.data);
    
//    }
    
// })

// let sel = document.querySelector("select");
// let food = document.getElementById("select-id");

// sel.addEventListener("change",(dets)=>{
   
// food.textContent = `${dets.target.value} For Dinner `;
// })



// let set  = document.querySelector("h1");
// let get = document.querySelector(".main")

// window.addEventListener( "keydown", (dets)=> {

//     if(dets.key === "  "){

//        set.textContent = "Space";
        
//     }else{
//        set.textContent = dets.key;
        
//     }})

// let btn = document.querySelector(".btn")
// let file = document.querySelector("#btninp");
// btn.addEventListener("click", ()=>{
 
//  file.click();
// });

// file.addEventListener("change", (dets)=>{

//     const files = dets.target.files[0];

//      if(files){

//          btn.textContent = files.name;
//      }   
// })

let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");
let main = document.querySelector('.main')

form.addEventListener('submit',(dets)=>{

dets.preventDefault();

let card = document.createElement('div');
card.classList.add("profile-card");
let img = document.createElement("img");
img.setAttribute('src', inputs[0].value);
let h2 = document.createElement("h2");
h2.textContent = inputs[1].value
let h5 = document.createElement("h5");
h5.textContent = inputs[2].value
let p = document.createElement("p");
p.textContent = inputs[3].value

card.appendChild(img);
card.appendChild(h2);
card.appendChild(h5);
card.appendChild(p);

main.appendChild(card)



})