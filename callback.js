// function first(name){
//     console.log("Hello " + name);
// }
// function second(callback){
//     let name = "Nipun";
//     callback(name);

    
// }
// second(first);

function first(callback){
    name="Nipun";
    callback(name)
}
function second(name){
    console.log("Hello " + name);
}
first(second)
