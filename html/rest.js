function fun(...input){
    let sum=0;
    for(let i of input){
        sum+=i;
    }
return sum;
}
n1=console.log(fun(1,4))
n1=console.log(fun(2,4))
n1=console.log(fun(1,2,3,4))
