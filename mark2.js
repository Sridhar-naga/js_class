
// const names = ["name1","name2","name3","name4"];

// console.log(names,"names");

// for (const [index,value] of names.entries()) {
//     console.log(index.toString() ,":" ,value);
// };


// // for (const key in names) {
// //     console.log(key,"for in loop")
// // }

// const student = {
//     name:"sridhar",
//     id:"STU_001",
//     department:"CS"
// };

// for (const value in student) {
//     console.log(value);
//      console.log(student[value]) ;
// };


// console.log(Math.random());
// console.log(Math.round(4.9));
// console.log(Math.floor(4.9));
// console.log(Math.ceil(4.1));
// console.log(Math.min(1.1,2.0,3.0));
// console.log(Math.max(1.0,2.0,3.9));



// //sync
// console.log("first");
// console.log("second");
// console.log("third");



// // async
// console.log("first");
// setTimeout(()=>{
//     console.log("third");
// },1000);
// console.log("second");

// console.log("first");
// setInterval(()=>{
//     console.log("third");
// },1000);
// console.log("second");


// function Mainname (subMain,subMain2) {
//     console.log("Main");
//     subMain(subMain2);
// };

// const subMain = (submain2) =>( console.log("sub main"),subMain2());

// const subMain2 = () =>{return console.log("sub main 2");};

// Mainname(subMain,subMain2);



// function add(a,b){
//     console.log(a,b);
// };

// add(10,5);



// const getData = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     reject("Data not received");
//   }, 2000);
// });

// getData.then((data) => {
//   console.log(data);
// }).catch((err)=>console.log(err));


// const getUser = () => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("User data");
//     }, 1000);
//   });
// };

// async function showUser() {
//   const data = await getUser();
//   console.log(data);
// }

// showUser();

// let data = [];          
// let editIndex = null;  

// function addOrUpdate() {
//   const input = document.getElementById("nameInput").value;
//   const value = input.value.trim();

//   if (value === "") {
//     alert("Please enter a name");                       
//     return;
//   };

//   if (editIndex === null) {
//     // CREATE
//     data.push(value);
//   } else {
//     // UPDATE
//     data[editIndex] = value;
//     editIndex = null;
//   }

//   input.value = "";
//   renderList();
// };

// function renderList() {
//   const list = document.getElementById("list");
//   list.innerHTML = "";

//   data.forEach((item, index) => {
//     const li = document.createElement("li");

//     li.innerHTML = `
//       ${item}
//       <button onclick="editItem(${index})">Edit</button>
//       <button onclick="deleteItem(${index})">Delete</button>
//     `;

//     list.appendChild(li);
//   });
// };

// function editItem(index) {
//   document.getElementById("nameInput").value = data[index];
//   editIndex = index;
// };

// function deleteItem(index) {
//   data.splice(index, 1);
//   renderList();
// };


// let users = [];
// let editIndex = null;

// function addData() {

//   const name = document.getElementById("name").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const age = document.getElementById("age").value.trim();

//   if (!name || !email || !age) {
//     alert("All fields are required");
//     return;
//   }

//   const userObj = {
//     name: name,
//     email: email,
//     age: age
//   };
  

//   if (editIndex === null) {
//     users.push(userObj);
//   } else {
//     users[editIndex] = userObj;
//     editIndex = null;
//   }

//   clearInputs();
//   displayData();
// }


// function displayData() {
//   const tableBody = document.getElementById("tableBody");
//   tableBody.innerHTML = "";

//   users.forEach((user, index) => {
//     tableBody.innerHTML += `
//       <tr>
//         <td>${user.name}</td>
//         <td>${user.email}</td>
//         <td>${user.age}</td>
//         <td>
//           <button onclick="editData(${index})">Edit</button>
//           <button onclick="deleteData(${index})">Delete</button>
//         </td>
//       </tr>
//     `;
//   });
// }

// function editData(index) {                
//   document.getElementById("name").value = users[index].name;
//   document.getElementById("email").value = users[index].email;
//   document.getElementById("age").value = users[index].age;

//   editIndex = index;
// };

// function deleteData(index) {
//   users.splice(index, 1);
//   displayData();
// }


// function clearInputs() {
//   document.getElementById("name").value = "";
//   document.getElementById("email").value = "";
//   document.getElementById("age").value = "";
// }

const details = () =>{
    try {
        let name = document.getElementById("nameInput").value;
    console.log(name);
    } catch (error) {
        alert("Try again later")
    }
    
}

