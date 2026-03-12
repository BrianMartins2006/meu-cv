const skills = [

{ name:"Python", category:"Backend" },

{ name:"Java", category:"Backend" },

{ name:"FastAPI", category:"Framework" },

{ name:"Flask", category:"Framework" },

{ name:"PostgreSQL", category:"Database" },

{ name:"SQLAlchemy", category:"ORM" },

{ name:"Git", category:"Ferramenta" },

{ name:"Docker", category:"DevOps" },

{ name:"HTML / CSS", category:"Frontend" }

];

function renderSkills(){

const container=document.getElementById("skills-container");

skills.forEach(skill=>{

const card=document.createElement("div");

card.classList.add("skill-card");

card.innerHTML=`

<div style="font-weight:bold">${skill.name}</div>

<div style="font-size:0.75rem;color:#00ff88">${skill.category}</div>

`;

container.appendChild(card);

});

}

function updateYear(){

const year=document.getElementById("current-year");

year.textContent=new Date().getFullYear();

}

document.addEventListener("DOMContentLoaded",()=>{

renderSkills();

updateYear();

});

console.log(
"%cBrian Martins | CV Website",
"color:#00ff88;font-weight:bold;font-size:14px"
);