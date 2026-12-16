// async/await

// function RegisterData(){
//     return new Promise(()=>{
//         setTimeout(()=> {
//             console.log("Register Data")
//         },5000)
//     })

// }


// async function displaydata(){
//     console.log("Fetching Data")
//     let result = await RegisterData()
//     console.log(result)
// }

// displaydata()

// Error Handeling

async function student_login(){
    try{
      console.log("checking student login")
      let email = "ram@gmail.com"
      password = "ram@123"
      if(email =="ram@gmail.com" && password =="ram@123"){
         console.log("Login Successful")
        }
        else{
            console.log("email and password incorrect")
        }
    } catch(error){
        console.log("Error", error.message)
    } finally{
        console.log("Process Completed")
    }
}
student_login()

console.log("hello world")
