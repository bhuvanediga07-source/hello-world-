const STORAGE_KEY = "campuspulse-v1";
const seedIssues = [
  {id:"seed-1",title:"Wi-Fi keeps dropping in Block B",description:"The connection disconnects every few minutes during afternoon classes. Students are struggling to access course materials and submit work.",category:"Wi-Fi & Tech",urgency:"Urgent",location:"Block B, second floor",status:"Open",votes:24,createdAt:Date.now()-1000*60*60*5,reporter:"Student report"},
  {id:"seed-2",title:"Water cooler on the third floor is not working",description:"The cooler has been out of service for two days. A working drinking-water point nearby would help until it is repaired.",category:"Infrastructure",urgency:"Normal",location:"Academic Block, third floor",status:"In progress",votes:18,createdAt:Date.now()-1000*60*60*18,reporter:"Student report"},
  {id:"seed-3",title:"Lights out near the library walkway",description:"The path gets difficult to see after evening classes. Please check the lights and repair any faulty fixtures.",category:"Safety",urgency:"Urgent",location:"Walkway beside the library",status:"Open",votes:31,createdAt:Date.now()-1000*60*60*30,reporter:"Student report"},
  {id:"seed-4",title:"Bins fill up outside the cafeteria",description:"Bins are often overflowing around lunch time. More frequent collection or an extra bin could keep the area cleaner.",category:"Cleanliness",urgency:"Normal",location:"Cafeteria entrance",status:"Resolved",votes:12,createdAt:Date.now()-1000*60*60*52,reporter:"Student report"},
  {id:"seed-5",title:"Classroom projector has a blurry display",description:"Text on the projected slides is hard to read from the back rows. Please check focus and cable connections.",category:"Infrastructure",urgency:"Normal",location:"Room 204",status:"In progress",votes:9,createdAt:Date.now()-1000*60*60*70,reporter:"Student report"},
  {id:"seed-6",title:"Need clearer signs for accessible entrances",description:"New visitors can have trouble finding step-free routes into the main building. Clear directional signs would help.",category:"Other",urgency:"Normal",location:"Main entrance",status:"Open",votes:16,createdAt:Date.now()-1000*60*60*90,reporter:"Student report"}
];
let issues = loadIssues();
let activeFilter = "All";
let searchTerm = "";
let sortMode = "popular";
let votedIds = new Set(JSON.parse(localStorage.getItem("campuspulse-votes") || "[]"));

function loadIssues(){
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : seedIssues; }
  catch { return seedIssues; }
}
function saveIssues(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(issues)); }
function escapeHTML(value=""){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function relativeTime(timestamp){
  const minutes = Math.max(0, Math.floor((Date.now()-timestamp)/60000));
  if(minutes<1) return "Just now";
  if(minutes<60) return minutes+"m ago";
  if(minutes<1440) return Math.floor(minutes/60)+"h ago";
  return Math.floor(minutes/1440)+"d ago";
}
function render(){
  const resolved = issues.filter(i=>i.status==="Resolved").length;
  document.querySelector("#total-count").textContent = issues.length;
  document.querySelector("#support-count").textContent = issues.reduce((sum,i)=>sum+i.votes,0);
  document.querySelector("#resolved-count").textContent = resolved;
  document.querySelector("#all-count").textContent = issues.length;
  document.querySelectorAll(".filter").forEach(button=>button.classList.toggle("active",button.dataset.filter===activeFilter));
  let visible = issues.filter(issue=>(activeFilter==="All"||issue.category===activeFilter) && (issue.title+" "+issue.description+" "+issue.location).toLowerCase().includes(searchTerm));
  if(sortMode==="popular") visible.sort((a,b)=>b.votes-a.votes);
  if(sortMode==="newest") visible.sort((a,b)=>b.createdAt-a.createdAt);
  if(sortMode==="urgent") visible.sort((a,b)=>(b.urgency==="Urgent")-(a.urgency==="Urgent") || b.votes-a.votes);
  const list = document.querySelector("#issue-list");
  list.innerHTML = visible.map(issue=>{
    const voted = votedIds.has(issue.id);
    const statusClass = issue.status.toLowerCase().replace(" ","-");
    return `<article class="issue-card">
      <div class="card-top"><span class="category-tag" data-category="${escapeHTML(issue.category)}">${escapeHTML(issue.category)}</span><span class="status-tag ${statusClass}">${escapeHTML(issue.status)}</span></div>
      <h3>${escapeHTML(issue.title)}</h3><p class="issue-description">${escapeHTML(issue.description)}</p>
      ${issue.location?'<p class="location-line">⌖ '+escapeHTML(issue.location)+'</p>':''}
      <div class="card-footer"><span class="reporter">${escapeHTML(issue.reporter)} · ${relativeTime(issue.createdAt)} ${issue.urgency==="Urgent"?' · <span class="priority-tag">⚑ Urgent</span>':''}</span>
      <button class="vote-button ${voted?'voted':''}" data-vote="${escapeHTML(issue.id)}" aria-pressed="${voted}">${voted?'✓ Supported':'↑ Support'} · ${issue.votes}</button></div>
    </article>`;
  }).join("");
  document.querySelector("#empty-state").classList.toggle("hidden",visible.length>0);
  list.classList.toggle("hidden",visible.length===0);
}
function openDialog(){document.querySelector("#report-dialog").showModal();document.querySelector("#issue-title").focus();}
function closeDialog(){document.querySelector("#report-dialog").close();document.querySelector("#report-form").reset();document.querySelector("#form-error").classList.add("hidden");}
function toast(message){
  const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");
  clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>el.classList.remove("show"),2600);
}
["open-report","hero-report","bottom-report","empty-report"].forEach(id=>document.getElementById(id).addEventListener("click",openDialog));
["close-dialog","cancel-report"].forEach(id=>document.getElementById(id).addEventListener("click",closeDialog));
document.querySelector("#filters").addEventListener("click",event=>{
  const button=event.target.closest("[data-filter]");if(!button)return;activeFilter=button.dataset.filter;render();
});
document.querySelector("#search").addEventListener("input",event=>{searchTerm=event.target.value.trim().toLowerCase();render();});
document.querySelector("#sort").addEventListener("change",event=>{sortMode=event.target.value;render();});
document.querySelector("#issue-list").addEventListener("click",event=>{
  const button=event.target.closest("[data-vote]");if(!button)return;
  const id=button.dataset.vote;
  if(votedIds.has(id)){toast("You've already supported this issue on this browser.");return;}
  const issue=issues.find(item=>item.id===id);if(!issue)return;
  issue.votes+=1;votedIds.add(id);localStorage.setItem("campuspulse-votes",JSON.stringify([...votedIds]));saveIssues();render();toast("Support added. Small actions add up!");
});
document.querySelector("#report-form").addEventListener("submit",event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const title=String(form.get("title")||"").trim();
  const description=String(form.get("description")||"").trim();
  const error=document.querySelector("#form-error");
  if(title.length<5||description.length<12){error.textContent="Add a clearer title (at least 5 characters) and description (at least 12 characters).";error.classList.remove("hidden");return;}
  issues.unshift({id:"issue-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),title,description,category:form.get("category"),urgency:form.get("urgency"),location:String(form.get("location")||"").trim(),status:"Open",votes:0,createdAt:Date.now(),reporter:"Community member"});
  saveIssues();closeDialog();activeFilter="All";searchTerm="";document.querySelector("#search").value="";render();toast("Report published in this browser demo.");
});
document.querySelector("#report-dialog").addEventListener("click",event=>{if(event.target===event.currentTarget)closeDialog();});
render();
