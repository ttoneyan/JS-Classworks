const list=document.querySelector("#list")
showloader()
fetch("https://fakestoreapi.com/products")//fetchi takic ashxatum e XmlHttpRequest-y

// .then(resp=>resp.text())// text-y steghcume mi hat promise, vori vra ashaxatum e myus text-e
.then(resp=>resp.json())//ays depqum arandzin stringayin tesqi=ov kcuyc ta
// .then(resp=> console.log(resp))

.then(resp=> {
    console.log(resp)
    for(let product of resp){
        list.innerHTML+=`
        <div>
            <img src="${product.image}"/>
            <p>${product.category}</p>
        </div>
    `}
})
.finally(removeLoader)
//karanq nayev loading-i effect steghcel
function showloader(){
    const img=document.createElement("img")
    img.src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif"
    
    img.classList.add("loader")
    document.body.append(img)
}
function removeLoader(){
document.querySelector(".loader")?.remove()
}


// JSON ayl hatkutyunner


class Student{
    name="Tiko"
    age=42
}
let obj={
    a:null,
    b:42,
    c:undefined,
    d:NaN,
    ff:new Student(),
    e:[1,2,3,4,5],
}


console.log(JSON.stringify(obj))



//Double comment e arvac , karogh enq hanel kmna meke
//DOM=Document Object Model

//DYNAMIC CONTENT, DYNAMIC RENDERING-eje parberabar render e linum,

/*const btn=document.querySelector("#main") 
btn.onclick=function(){
   const temp=document.createElement("h3")//steghcecinq <h3>vori mej grvac e linelwu Happy new year</h3>
   temp.textContent="Happy New Year"
//    console.log(temp)
//ete uzumm enq nayev mer grace ereva orinak body-um anum enq hetevyaly

document.body.append(temp)//verjic e avelacnum, ka nayev prepend, vore avelacnum e skzbic ....
//karogh enq nayev tarber hatkutyunner tal

}*/

//2-rd mase. comment-i het ashxatanq
const btn=document.querySelector("#main") 
const list=document.querySelector("#list")
const bodyColor=document.querySelector("#bodyColor")
const textarea=document.querySelector("#comment")
const username=document.querySelector("#username")
const chosenColor=localStorage.getItem("guyn")
if(chosenColor){
    document.body.style.backgroundColor=chosenColor
}
 
bodyColor.onchange=function(){
document.body.style.background=bodyColor.value //body guyny click andluc kpoxvi

//local storage-um pahelu hamar kanenq hetevyaly
localStorage.setItem("guyn", bodyColor.value)
}

//karanq nayev comment-nere haverj pahenq local storage-um dra ahamr ayspes karogh enq anel
const preloaded=localStorage.getItem("comments")
const comments=preloaded?JSON.parse(preloaded):[]

for (let comm of comments){
    const commentContainer=document.createElement("div")
const textContainer=document.createElement("p")

textContainer.textContent=`${comm.who} says: ${comm.text}`
commentContainer.append(textContainer)

list.prepend(commentContainer)
}


// console.log(localStorage.getItem("comments"), JSON.parse(localStorage.getItem("comments")))// sa arden stringify-i hakarakn e anum

btn.onclick=function(){
    const text=textarea.value
    const who=username.value
comments.push({who, text})
// console.log(comments)
    /* list.innerHTML+=`
    <div>
        <p>username</p> 
        <p>${text}</p>
    </div>
` */
//ete uzum enq tag-eri het ashxatel voch te henc text-i ogtagorcum enq innerHTML-y, isk erb grum enq textContent, mer grac texte nuynutyamb ktpvi ekranin
//vortex ogtagorcel em /* ...*/ nshanakum e ev da karogh enq ogtagorcel ev dran poxarinogh inchvor ban,,,,,karogh enq nayev hetevyal kerp anel comment grely

const commentContainer=document.createElement("div")
const textContainer=document.createElement("p")

textContainer.textContent=`${who} says: ${text}`
commentContainer.append(textContainer)

list.prepend(commentContainer)

username.value=""
textarea.value=""
localStorage.setItem("comments", JSON.stringify(comments))//[object Object] tesqic dardznum enq string


}
//ays comment-nere bayc voreve tegh chen pahvum, u dra  hamar kan Application bajnum Local storage ev Session storage bajinnery,, session-wum broxserov bacvacnern en aysinq henc pakum enq browsere jnjvum e , isk orinak localum pahacnere haverj en

//karanq nayev guyner avelacnenq orinak backkgroundi hamar, vore local storage-um kpahenq

//verevi gracnerin arden bodyColor-i hamar el hamapatasxan function ksahmanenq



//mijankyal type ka vore karoghanume bard tipere nerkayacnel vorpes text, aysinqn het beres heto noric dardznes object,,,, da JSON-n e 

//JSON-knshanaki inchvor string, vore serialized dzevov kpahi objecti tvyalnere

