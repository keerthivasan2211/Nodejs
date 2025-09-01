const { error } = require("console")

function delayed(time){
    return new Promise((resolve)=>setTimeout(resolve,time))
}

async function main(){
    await delayed(1000)
    console.log("vasan")

}

main()

function division(num1,num2){
    try{
        if(num2==0){
            throw new Error("Cannot divide by zero")

        }
        else{
            return(num1/num2)
        }
    }
    catch(error){
        return("Caught error:", error.message);
    }

}

async function main(){

    console.log(await division(10,0))
    console.log(await division(20,2))

}