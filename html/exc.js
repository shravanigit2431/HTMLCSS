try{
    res=c/0;
    if(! isFinite(res)){
        throw new Error("ca't be ");
    }
    console.log(res);
}catch(error){
console.error("er",error message);
};

