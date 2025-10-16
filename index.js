// const getVal = (query) => {
//   console.log(`The message is send ${query} time`);
// };

// function throotle(func, delay) {
//   let timeNow = 0;
//   return function (...args) {
//     let now = Date.now();

//     if (now - timeNow < delay) {
//       return;
//     }
//     timeNow = now;
//     return func(...args);
//   };
// }

// const finalCall = throotle(getVal, 2000);

// finalCall("1");
// finalCall("2");
// finalCall("3");
// finalCall("4");
// finalCall("5");
// finalCall("6");

const getData = async () => {
  await fetch("http://localhost:8080/ecommerse")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
    })
    .catch((err) => {
      console.log(err);
    });
}; 