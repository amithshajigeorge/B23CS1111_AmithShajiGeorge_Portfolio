const projects=[
{title:"AI-Powered Circular Economy Waste Exchange Network",cats:["AI","WEB"],desc:"An industrial waste exchange platform using MC-GNN to match waste-generating industries with resource consumers using material compatibility, proximity, transportation cost and environmental factors.",tech:["MC-GNN","React","FastAPI","PostgreSQL"]},
{title:"Career Copilot",cats:["AI","WEB"],desc:"An AI-powered career optimization platform featuring ATS auditing, semantic job matching, resume tailoring, cover-letter generation, mock interviews and application tracking.",tech:["Next.js","FastAPI","PostgreSQL","Sentence Transformers"]},
{title:"AI-Based Malayalam Voice-Driven Resume Generation System",cats:["AI","WEB"],desc:"A voice-driven AI resume builder that transforms spoken career information into structured English resumes using speech recognition, NLP and LLM-based information extraction.",tech:["Python","Whisper","LLaMA","Flask"]},
{title:"Smart Traffic Violation Pattern Detector Dashboard",cats:["DATA","WEB"],desc:"An interactive dashboard for CSV upload, exploratory data analysis, statistical summaries, trend and correlation analysis, charts and geospatial insights.",tech:["Python","Pandas","NumPy","Streamlit","Folium"]}
];
const ex=[
["OCT 2025 — DEC 2025","Infosys Springboard","Data Analytics and Visualization Intern","Built a Smart Traffic Violation Pattern Detector Dashboard and performed EDA, trend, correlation and map-based analysis."],
["DEC 2024 — JAN 2025","ICT Academy of Kerala","Full Stack Developer Intern","Completed MERN-stack training and developed an e-commerce application with product management, cart, authentication, checkout and REST APIs."]
];
const skills=[["01","PROGRAMMING","Python, C, SQL, HTML, CSS"],["02","AI & DATA","Machine Learning, Data Science, DSA, OOP"],["03","DATA LIBRARIES","Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn"],["04","WEB","React.js, Node.js, Express.js, REST APIs"],["05","DATABASES","MongoDB, MySQL, PostgreSQL"],["06","TOOLS","VS Code, Jupyter Notebook, Git, GitHub"]];
document.querySelector("#experienceList").innerHTML=ex.map(x=>`<article class="exp"><span class="date">${x[0]}</span><div><h3>${x[1]}</h3><h4>${x[2]}</h4></div><p>${x[3]}</p></article>`).join("");
document.querySelector("#skills").innerHTML=skills.map(x=>`<article class="skill"><small>${x[0]}</small><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join("");
function render(filter="all"){document.querySelector("#projects").innerHTML=projects.filter(p=>filter==="all"||p.cats.includes(filter)).map((p,i)=>`<article class="project"><span class="project-num">0${i+1} / ${p.cats.join(" • ")}</span><div><h3>${p.title}</h3><p>${p.desc}</p><div class="tags">${p.tech.map(t=>`<span>${t}</span>`).join("")}</div></div><span class="arrow">↗</span></article>`).join("")}
render();
document.querySelector("#filters").addEventListener("click",e=>{if(e.target.tagName!=="BUTTON")return;document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");render(e.target.dataset.f)});
document.querySelector("#menu").addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("#nav").classList.remove("open")));
