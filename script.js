document.addEventListener("mousemove",(e)=>{

const x = e.clientX / window.innerWidth;
const y = e.clientY / window.innerHeight;

document.querySelectorAll(".bg-animation span")
.forEach((blob,index)=>{

blob.style.transform =
`translate(${x*(index+1)*25}px,
${y*(index+1)*25}px)`;

});

});