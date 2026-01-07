// const container = document.getElementById("product-container");

// fetch("https://dummyjson.com/products")
//   .then((res) => res.json())
//   .then((data) => {

//     let product = data.products;

//     product.forEach((product) => {
//       const card = document.createElement("div");
//       card.className = "product-card";
//       card.innerHTML = `
//         <img src="${product.images[0]}" alt="${product.title}" />
//         <h3>${product.title}</h3>
//         <p class="price">₹ ${product.price}</p>
//       `;

//       container.appendChild(card);
//     });
//   })
//   .catch((error) => {
//     console.error("Error fetching products:", error);
//   });

// class User {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
//   display() {
//     return `Name: ${this.name}, Age: ${this.age}`;
//   }
// }
// function showData() {
//   const name = document.getElementById("name").value;
//   const age = document.getElementById("age").value;
//   const user = new User(name, age);
//   document.getElementById("output").innerText = user.display();
// }


// class user {
//     constructor(name, age) {
//         this.name = name,
//             this.age = age
//     }
//     greet() {
//         return `name : ${this.name} \n age:${this.age}`
//     }
// };

// let data = new user("sri", 24);
// console.log(data.greet())
