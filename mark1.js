 const names = ["name1","name2","name3","name4","name5"];

 const student = {
    name:"sridhar",
    id:"10921",
    department:"cs"
 };

 for (const [index,value] of names.entries()) {
    console.log(names)
    console.log(index,value);
 };

 for (const key in student) {
   console.log(key,student[key]);
 };

 for (const key in names) {
    console.log(key);
 };


 console.log(Math.round(4.4),"round method");
 console.log(Math.floor(4.9),"Floor method");
 console.log(Math.ceil(4.1),"ceil method");
 console.log(Math.random(),"random method");
 console.log(Math.min(0.2,20,30),"min method");
 console.log(Math.max(1.0,2.0,3.0),"max method");