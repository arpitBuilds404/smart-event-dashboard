const data = {
  username: "arpit",
  sallary: 44,
  welcome: function () {
    console.log(`hello ${this.username} baby`);
  }
}

// data.welcome()
// console.log("hellow")
// data.username="karan"
// console.log(this);
// data.welcome()
// const chai = () =>{
    // let username="something"
//     console.log(this);
// }
// chai()


// const addTwo= (num1,num2)=>{
// return num1+num2 //explicit return
// }
// console.log(addTwo(6,6));

// const sum=(num1,num2)=>num1+num2//implicit return
// console.log(sum(2,3))

// const sum=(num1,num2)=>(num1+num2)
// console.log(sum(0,4));


const username=()=>({user:"hitest"})
console.log(username());
