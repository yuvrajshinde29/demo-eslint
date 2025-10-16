const http =require("http");

const server = http.createServer((req,res)=>{
    if (req.url === "/" && req.method === "GET") {
      res.end("hello http")
    } else {
      res.statusCode = 404;
      res.end("404 - Page Not Found")
    }
})

server.listen(8888,()=>{
  console.log("server started.")
})

/* const express = require('express');
const app = express();

app.get('',(req,res)=>{
  res.send('hello ');
});

const port = 9999;
app.listen(port,()=>{
  console.log('Server started..');
});
 */
/* const myPromise = new Promise((resolve, reject) => {
  let success = false;
  if (success) {
    resolve("Promise resolved");
  } else {
    reject("promise rejected");
  }
});

myPromise
  .then((res) => console.log(res))
  .catch((err) => console.log(err))
  .finally(() => console.log("promise completed"));
 */

// promise chaining
/* new Promise((resolve) => {
  setTimeout(() => {
    resolve(10);
  }, 2000);
})
  .then((res) => res * 2)
  .then((res) => res * 3)
  .then((res) => console.log(res))
  .catch((err) => console.log(err.message))
  .finally(() => console.log("promise Completed"));
   */
/* 
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("data feteched successfully!");
    }, 2000);
  });
}

const iife =(async function getData() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
})();
// getData();
iife


 */

/* 
const p1 = Promise.resolve("a")
const p2 = Promise.reject("b")
const p3 = Promise.resolve("c")

Promise.any([p1,p2,p3])
.then(res=>console.log(res))
.catch(err=>console.log(err))

 */