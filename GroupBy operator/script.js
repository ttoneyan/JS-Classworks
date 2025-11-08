let arr=
[
    {id:1, name:"Tiko", kind:"junior"},
    {id:1, name:"Anna", kind:"senior"},
    {id:1, name:"Jann", kind:"junior"} , 
    {id:1, name:"Sahak", kind:"senior"},
    {id:1, name:"Vanik", kind:"junior"},
    {id:1, name:"Mika", kind:"intern"},
    {id:1, name:"Mila", kind:"junior"},
    {id:1, name:"Alla", kind:"intern"}
]

Array.prototype.groupBy=function(callback){
    if(typeof callback!="function"){
        throw new TypeError("Function required")
    }
    const result={}

    for(let obj of this){
        const key=String(callback(obj))
        if(!Object.hasOwn(result, key)){
            result[key]=[]
        }
        result[key].push(obj)
    }
    return result
}

const result=arr.groupBy(p=>p.kind)
console.log(result)