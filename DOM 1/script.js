//DOM=Document Object Model

const btn=document.getElementById("btnOne")
const inp=document.getElementById("first")
const title=document.querySelector("h1") //arajin handipac elementn e gtnum yst selectori

    btn.onclick=function(){
        const firstName=inp.value;

        if(!firstName){
            inp.stylele.border="5px solid red";
            return
        }

        inp.style.border="1px solid gray"
        const col=Math.floor(Math.random() * 0xffffff).toString(16)
        document.body.style.backgroundColor=`#${col}`


        title.textContent=`Haylo ${firstName}`
    }
