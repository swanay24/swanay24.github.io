// ==========================
// IMAGE PREVIEW
// ==========================

function previewImage(){

let file = document.querySelector(".image").files[0];

if(file){

let reader = new FileReader();

reader.onload = function(e){
document.getElementById("image_dsp").src = e.target.result;
}

reader.readAsDataURL(file);

}

}


// ==========================
// GENERATE CV
// ==========================

function generateCV(){

// NAME
let first = document.querySelector(".firstname")?.value || "";
let middle = document.querySelector(".middlename")?.value || "";
let last = document.querySelector(".lastname")?.value || "";

document.getElementById("fullname_dsp").innerText =
first + " " + middle + " " + last;


// DESIGNATION
document.getElementById("designation_dsp").innerText =
document.querySelector(".designation")?.value || "";


// CONTACT
document.getElementById("phoneno_dsp").innerText =
document.querySelector(".phoneno")?.value || "";

document.getElementById("email_dsp").innerText =
document.querySelector(".email")?.value || "";

document.getElementById("address_dsp").innerText =
document.querySelector(".address")?.value || "";

document.getElementById("summary_dsp").innerText =
document.querySelector(".summary")?.value || "";



// ==========================
// SKILLS
// ==========================

let skills = document.querySelectorAll(".skill");

let skillsHTML = "";

skills.forEach(skill => {

if(skill.value.trim() !== ""){

skillsHTML += `<span>${skill.value}</span>`;

}

});

document.getElementById("skills_dsp").innerHTML = skillsHTML;



// ==========================
// ACHIEVEMENTS
// ==========================

let titles = document.querySelectorAll(".achieve_title");
let desc = document.querySelectorAll(".achieve_description");

let achieveHTML = "";

for(let i = 0; i < titles.length; i++){

if(titles[i].value.trim() !== ""){

achieveHTML += `
<div class="preview-item">
<strong>${titles[i].value}</strong>
<p>${desc[i].value}</p>
</div>
`;

}

}

document.getElementById("achievements_dsp").innerHTML = achieveHTML;



// ==========================
// EDUCATION
// ==========================

let schools = document.querySelectorAll(".edu_school");
let degrees = document.querySelectorAll(".edu_degree");
let cities = document.querySelectorAll(".edu_city");

let eduHTML = "";

for(let i = 0; i < schools.length; i++){

if(schools[i].value.trim() !== ""){

eduHTML += `
<div class="preview-item">
<strong>${schools[i].value}</strong>
<p>${degrees[i].value} - ${cities[i].value}</p>
</div>
`;

}

}

document.getElementById("educations_dsp").innerHTML = eduHTML;



// ==========================
// EXPERIENCE
// ==========================

let expTitle = document.querySelectorAll(".exp_title");
let expOrg = document.querySelectorAll(".exp_organization");
let expDesc = document.querySelectorAll(".exp_description");

let expHTML = "";

for(let i = 0; i < expTitle.length; i++){

if(expTitle[i].value.trim() !== ""){

expHTML += `
<div class="preview-item">
<strong>${expTitle[i].value}</strong>
<p>${expOrg[i].value}</p>
<p>${expDesc[i].value}</p>
</div>
`;

}

}

document.getElementById("experiences_dsp").innerHTML = expHTML;



// ==========================
// PROJECTS
// ==========================

let projTitle = document.querySelectorAll(".proj_title");
let projLink = document.querySelectorAll(".proj_link");
let projDesc = document.querySelectorAll(".proj_description");

let projHTML = "";

for(let i = 0; i < projTitle.length; i++){

if(projTitle[i].value.trim() !== ""){

projHTML += `
<div class="preview-item">
<strong>${projTitle[i].value}</strong>
<p>${projDesc[i].value}</p>
<a href="${projLink[i].value}" target="_blank">${projLink[i].value}</a>
</div>
`;

}

}

document.getElementById("projects_dsp").innerHTML = projHTML;

}



// ==========================
// PRINT CV
// ==========================

function printCV(){
window.print();
}



// ==========================
// REPEATER INITIALIZATION
// ==========================

$(document).ready(function(){

$('.repeater').repeater({

initEmpty:false,

defaultValues:{
'text-input':''
},

show:function(){
$(this).slideDown();
},

hide:function(deleteElement){
$(this).slideUp(deleteElement);
}

});

});