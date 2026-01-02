const screens=document.querySelectorAll(".screen");
const text="Welcome to BIET Campus to check the Lost and Found Items";
let i=0;
function typeEffect(){if(i<text.length){document.getElementById("typeText").innerHTML+=text.charAt(i);i++;setTimeout(typeEffect,70);}} 
typeEffect();

function show(id){screens.forEach(s=>s.classList.remove("active"));document.getElementById(id).classList.add("active");}

function goLogin(){show("login")}
function login(){show("dash1")}
function logout(){show("login")}
function openDash(n){show("dash"+n); if(n===2||n===3) showEmoji("dash"+n);}

function readImage(file,cb){if(!file){cb(null);return;}const r=new FileReader(); r.onload=e=>cb(e.target.result); r.readAsDataURL(file);}

function showEmoji(dashId){const dash=document.getElementById(dashId);const emoji=dash.querySelector(".emoji");if(emoji){emoji.style.display="block";setTimeout(()=>{emoji.style.display="none";},5000);}}

function addLost(){readImage(lostImg.files[0],img=>{const d=JSON.parse(localStorage.getItem("lost")||"[]");const newItem={name:lostName.value,desc:lostDesc.value,img};d.push(newItem);localStorage.setItem("lost",JSON.stringify(d));appendLostItem(newItem);lostName.value="";lostDesc.value="";lostImg.value="";});}
function appendLostItem(i){lostList.innerHTML+=`<div class="item"><b>${i.name}</b><p>${i.desc}</p>${i.img?`<img src="${i.img}">`:''}</div>`;}

function addFound(){readImage(foundImg.files[0],img=>{const d=JSON.parse(localStorage.getItem("found")||"[]");const newItem={name:foundName.value,desc:foundDesc.value,contact:contact.value,img};d.push(newItem);localStorage.setItem("found",JSON.stringify(d));appendFoundItem(newItem);foundName.value="";foundDesc.value="";contact.value="";foundImg.value="";});}
function appendFoundItem(i){foundList.innerHTML+=`<div class="item"><b>${i.name}</b><p>${i.desc}</p><p>📞 ${i.contact}</p>${i.img?`<img src="${i.img}">`:''}</div>`;}

function addReturned(){readImage(returnedImg.files[0],img=>{const d=JSON.parse(localStorage.getItem("returned")||"[]");const newItem={item:returnItem.value,to:returnedTo.value,img};d.push(newItem);localStorage.setItem("returned",JSON.stringify(d));appendReturnedItem(newItem);returnItem.value="";returnedTo.value="";returnedImg.value="";});}
function appendReturnedItem(i){returnedList.innerHTML+=`<div class="item"><b>${i.item}</b><p>Returned to ${i.to}</p>${i.img?`<img src="${i.img}">`:''}</div>`;}
