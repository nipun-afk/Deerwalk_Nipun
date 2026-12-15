// asynchronous example
// console.log("start");
// setTimeout(() =>{
//     console.log("processing");
// }, 5000);
// console.log("End")

//console.log("Input")
//setTimeout(() => {
//    console.log("End")
//},2000)
//setTimeout(() => {
//    console.log("Processing")
//},1000)

// PROMISE (RESOLVE,REJECT)
// let outPromise = new Promise((resolve, reject) =>{
//     let success = false;
//     if(success){
//         resolve("operation successfully");
//     } else {
//         reject("operation failed");
//     }
// });

// console.log(outPromise);



let checkPromise = new Promise((resolve, reject)=> {
    resolve("Something went wrong");

});


checkPromise.then((result) => {
    console.log(result)
});
checkPromise.catch((error)=> {
    console.log(error);
});
checkPromise.finally(() => {
    console.log("Process competed")
})

// let checkPromise = new Promise((resolve,reject)=> {
//     let success = true
//     if(success){
//         resolve("Data Loaded")
//     } else{
//         reject("Failed to download")
//     }
// })

// checkPromise.then(
//     (data) => {
//         console.log(data)
//     },
//     (error) => {
//         console.log(error)
//     }
// )
