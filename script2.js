
let user="Alex";
let chats={Alex:[],Sarah:[],John:[]};

function changeUser(name){
 user=name;
 document.getElementById("person").textContent=name;
 display();
}
function display(){
 document.getElementById("messages").innerHTML=
 chats[user].map(m=>
 `<div class="msg ${m.mine?'mine':''}">${m.text}</div>`
 ).join("");
 const box=document.getElementById("messages");
 box.scrollTop=box.scrollHeight;
}
document.getElementById("form").addEventListener("submit",e=>{
 e.preventDefault();
 const input=document.getElementById("input");
 const text=input.value.trim();
 if(!text)return;
 chats[user].push({text,mine:true});
 input.value="";
 display();
});
display();
