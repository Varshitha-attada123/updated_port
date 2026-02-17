function goTo(id){
document.getElementById(id)
.scrollIntoView({behavior:"smooth"});
}

/* certificate popup */

function viewCert(img){
document.getElementById("viewer").style.display="flex";
document.getElementById("certImg").src=img;
}

function closeViewer(){
document.getElementById("viewer").style.display="none";
}

/* education marks */

function showMarks(type){

const box=document.getElementById("marksBox");

const marks={
school:"🏫 School — 92%",
inter:"📘 Intermediate — 94%",
btech:"🎓 B.Tech — CGPA 8.46"
};

box.innerHTML=marks[type];
}

/* CONTACT FORM */

document.getElementById("contactForm")
.addEventListener("submit", async function(e){

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const message = document.getElementById("message").value;

try {

const res = await fetch("http://localhost:5000/contact",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,email,message})
});

const data = await res.json();

if(data.success){
window.location.href="success.html";
}else{
alert("Failed to send message");
}

}catch(err){
console.error(err);
alert("Server error");
}

});
const viewer = document.getElementById("viewer");
const img = document.getElementById("certImg");

let scale = 1;
let pos = { x: -50, y: -50 };
let dragging = false;
let start = { x: 0, y: 0 };

function viewCert(src) {
  img.src = src;
  viewer.style.display = "block";
  scale = 1;
  pos = { x: -50, y: -50 };
  update();
}

function closeViewer() {
  viewer.style.display = "none";
}

function update() {
  img.style.transform =
    `translate(${pos.x}%, ${pos.y}%) scale(${scale})`;
}

// Mouse wheel zoom
viewer.addEventListener("wheel", e => {
  e.preventDefault();
  scale += e.deltaY * -0.001;
  scale = Math.min(Math.max(0.5, scale), 5);
  update();
});

// Drag image
viewer.addEventListener("mousedown", e => {
  dragging = true;
  start.x = e.clientX;
  start.y = e.clientY;
});

viewer.addEventListener("mousemove", e => {
  if (!dragging) return;
  pos.x += (e.clientX - start.x) / 5;
  pos.y += (e.clientY - start.y) / 5;
  start.x = e.clientX;
  start.y = e.clientY;
  update();
});

viewer.addEventListener("mouseup", () => dragging = false);

