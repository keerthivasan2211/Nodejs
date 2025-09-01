const { resolve } = require("path");

function vasan(num1,num2){
    return new Promise((resolve,reject)=>{
        if(num2==0){
            reject("done")
        }
        else{
            resolve(num1/num2)
        }

    })
}

vasan(2,0).then(result=>console.log(result)).catch(result=>console.log(result))