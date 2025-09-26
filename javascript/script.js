let photoData="";

document.getElementById("photo").addEventListener("change",function(){
  const reader=new FileReader();
  reader.onload=function(e){ photoData=e.target.result; };
  reader.readAsDataURL(this.files[0]);
});

function addEducation(){
  const div=document.createElement("div");
  div.classList.add("section-entry");
  div.innerHTML='<input type="text" placeholder="Qualification"><input type="text" placeholder="Institute"><input type="text" placeholder="Year"><input type="text" placeholder="Percentage/CGPA">';
  document.getElementById("educationSection").appendChild(div);
}
function addExperience(){
  const div=document.createElement("div");
  div.classList.add("section-entry");
  div.innerHTML='<input type="text" placeholder="Role"><input type="text" placeholder="Company"><input type="text" placeholder="Duration">';
  document.getElementById("experienceSection").appendChild(div);
}
function addSkill(){
  document.getElementById("skillsSection").insertAdjacentHTML("beforeend",'<input type="text" placeholder="Skill">');
}
function addLanguage(){
  document.getElementById("languagesSection").insertAdjacentHTML("beforeend",'<input type="text" placeholder="Language">');
}
function addProject(){
  const div=document.createElement("div");
  div.classList.add("section-entry");
  div.innerHTML='<input type="text" placeholder="Project Title"><textarea placeholder="Project Description"></textarea>';
  document.getElementById("projectsSection").appendChild(div);
}
function addCustom(){
  const div=document.createElement("div");
  div.classList.add("section-entry");
  div.innerHTML='<input type="text" placeholder="Section Title"><textarea placeholder="Content"></textarea>';
  document.getElementById("customSection").appendChild(div);
}

function generateResume(){
  const template=document.getElementById("template").value;
  const name=document.getElementById("name").value.trim();
  const email=document.getElementById("email").value.trim();
  const phone=document.getElementById("phone").value.trim();
  const address=document.getElementById("address").value.trim();
  const objective=document.getElementById("objective").value.trim();

  const educations=[...document.querySelectorAll("#educationSection .section-entry")].map(e=>{
    const q=e.querySelector("input:nth-child(1)").value.trim();
    const i=e.querySelector("input:nth-child(2)").value.trim();
    const y=e.querySelector("input:nth-child(3)").value.trim();
    const p=e.querySelector("input:nth-child(4)").value.trim();
    return q?`${q} - ${i} (${y}) - ${p}`:"";
  }).filter(e=>e);

  const experiences=[...document.querySelectorAll("#experienceSection .section-entry")].map(e=>{
    const r=e.querySelector("input:nth-child(1)").value.trim();
    const c=e.querySelector("input:nth-child(2)").value.trim();
    const d=e.querySelector("input:nth-child(3)").value.trim();
    return r?`${r} - ${c} (${d})`:"";
  }).filter(e=>e);

  const skills=[...document.querySelectorAll("#skillsSection input")].map(e=>e.value.trim()).filter(e=>e);
  const languages=[...document.querySelectorAll("#languagesSection input")].map(e=>e.value.trim()).filter(e=>e);
  const projects=[...document.querySelectorAll("#projectsSection .section-entry")].map(div=>{
    const t=div.querySelector("input").value.trim();
    const desc=div.querySelector("textarea").value.trim();
    return t?`<p><strong>${t}:</strong> ${desc}</p>`:"";
  }).filter(e=>e);

  const customSections=[...document.querySelectorAll("#customSection .section-entry")].map(div=>{
    const title=div.querySelector("input").value.trim();
    const content=div.querySelector("textarea").value.trim();
    return title?`<h2>${title}</h2><p>${content}</p>`:"";
  }).filter(e=>e);

  let photoHTML = photoData ? `<img src="${photoData}" class="resume-photo">` : "";

  // Template 3 - Right Sidebar Red
  if(template==="template3"){
    document.getElementById("resumePreview").innerHTML = `
      <div class="resume-template3">
        <div class="resume-main">
          ${objective?`<h2>Summary</h2><p>${objective}</p>`:""}
          ${educations.length?`<h2>Education</h2>${educations.map(e=>`<p>${e}</p>`).join("")}`:""}
          ${experiences.length?`<h2>Experience</h2>${experiences.map(e=>`<p>${e}</p>`).join("")}`:""}
          ${projects.length?`<h2>Projects</h2>${projects.join("")}`:""}
          ${customSections.join("")}
        </div>
        <div class="resume-sidebar">
          ${photoHTML}
          ${name?`<h1>${name}</h1>`:""}
          ${email?`<p>${email}</p>`:""}
          ${phone?`<p>${phone}</p>`:""}
          ${address?`<p>${address}</p>`:""}
          ${skills.length?`<h3>Skills</h3><ul>${skills.map(s=>`<li>${s}</li>`).join("")}</ul>`:""}
          ${languages.length?`<h3>Languages</h3><ul>${languages.map(l=>`<li>${l}</li>`).join("")}</ul>`:""}
        </div>
      </div>`;
  }

  // Template 4 - Left Sidebar Blue
  if(template==="template4"){
    document.getElementById("resumePreview").innerHTML = `
      <div class="resume-template4">
        <div class="resume-left">
          ${photoHTML}
          ${name?`<h1>${name}</h1>`:""}
          ${email?`<p>${email}</p>`:""}
          ${phone?`<p>${phone}</p>`:""}
          ${address?`<p>${address}</p>`:""}
          ${skills.length?`<h3>Skills</h3><ul>${skills.map(s=>`<li>${s}</li>`).join("")}</ul>`:""}
          ${languages.length?`<h3>Languages</h3><ul>${languages.map(l=>`<li>${l}</li>`).join("")}</ul>`:""}
        </div>
        <div class="resume-right">
          ${objective?`<h2>Summary</h2><p>${objective}</p>`:""}
          ${educations.length?`<h2>Education</h2>${educations.map(e=>`<p>${e}</p>`).join("")}`:""}
          ${experiences.length?`<h2>Experience</h2>${experiences.map(e=>`<p>${e}</p>`).join("")}`:""}
          ${projects.length?`<h2>Projects</h2>${projects.join("")}`:""}
          ${customSections.join("")}
        </div>
      </div>`;
  }
}

function downloadPDF(){
  const element = document.getElementById("resumePreview");
  html2pdf().from(element).save("resume.pdf");
}
