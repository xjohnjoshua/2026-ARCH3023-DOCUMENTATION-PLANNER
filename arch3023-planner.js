const byId = (id) => document.getElementById(id);
const sheetDialog = byId("sheet-dialog");
const sourcesDialog = byId("sources-dialog");
const search = byId("search");
const variant = byId("variant");
const index = byId("index");
let activeWeek = 0;
let sheetWeek = 0;
let activeSheet;
let focusArea;
let launchCard;

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}
function button(content, className, onClick) {
  const node = element("button", content, className);
  node.type = "button";
  node.addEventListener("click",onClick);
  return node;
}
function setPressed(nodes, selected) {
  nodes.forEach((node,i)=>node.setAttribute("aria-pressed",String(i===selected)));
}
function currentList() {
  return sheetLists[variant.value];
}
function renderMilestone() {
  const week = weeks[activeWeek];
  byId("phase-kicker").textContent=week.type;
  byId("phase-title").textContent=week.title;
  byId("phase-intro").textContent=week.intro;
  byId("gate").replaceChildren(...week.gate.map(([label,description])=>{
    const p=element("p");
    p.append(element("strong",label)," · "+description);
    return p;
  }));
  setPressed([...byId("weeks").children],activeWeek);
}
function renderIndex() {
  const query=search.value.toLowerCase().trim();
  const list=currentList();
  const matching=list.filter((sheet)=>(sheet.id+" "+sheet.title+" "+families[sheet.family].name).toLowerCase().includes(query));
  byId("count").textContent=matching.length+" of "+list.length+" sheets";
  const groups=new Map();
  for(const sheet of matching){
    const name=families[sheet.family].name;
    if(!groups.has(name)) groups.set(name,[]);
    groups.get(name).push(sheet);
  }
  index.replaceChildren();
  for(const [name,sheets] of groups){
    const section=element("section",null,"series");
    const cards=element("div",null,"cards");
    for(const sheet of sheets){
      const card=button(null,"card",()=>{
        launchCard=card;
        sheetWeek=activeWeek;
        selectSheet(sheet);
        sheetDialog.showModal();
        sheetDialog.querySelector(".close").focus();
      });
      const code=element("span",sheet.id,"card-code");
      const arrow=element("span","↗");
      arrow.setAttribute("aria-hidden","true");
      code.append(arrow);
      card.append(code,element("span",sheet.title,"card-title"),
        element("span",weeklyFeatures(sheet,activeWeek)[0][1],"card-task"));
      cards.append(card);
    }
    section.append(element("h3",name),cards);
    index.append(section);
  }
  if(!matching.length)index.append(element("p","No sheets match your search.","series"));
}
function selectSheet(sheet) {
  activeSheet=sheet;
  focusArea=null;
  renderSheet();
}
function updateDrawing(selectedButton) {
  const canvas=byId("drawing");
  drawSnapshot(canvas,activeSheet,sheetWeek,focusArea);
  const featureButtons=[...byId("features").children];
  setPressed(featureButtons,featureButtons.indexOf(selectedButton));
  byId("show-all").hidden=!focusArea;
  canvas.setAttribute("aria-label",
    "Week "+weeks[sheetWeek].number+" schematic for "+activeSheet.id+". "+
    (selectedButton?.textContent || "Highlighted features are listed beside the drawing."));
}
function renderSheet() {
  const sheet=activeSheet;
  const family=families[sheet.family];
  byId("sheet-kicker").textContent=sheet.id+" / WEEK "+weeks[sheetWeek].number;
  byId("sheet-title").textContent=sheet.title;
  byId("task-heading").textContent=sheetWeek===0?"Place by Week 11":"Add or check this week";
  byId("drawing-caption").textContent="Symbolic study · "+(family.scale || "View fitted to screen");
  byId("marks").textContent=family.mark;
  const guidance=technicalGuidance(sheet,sheetWeek);
  byId("technical").hidden=!guidance;
  byId("technical-copy").textContent=guidance;
  setPressed([...byId("sheet-weeks").children],sheetWeek);
  byId("features").replaceChildren(...weeklyFeatures(sheet,sheetWeek).map(([area,description])=>{
    const item=button(description,"feature",()=>{
      focusArea=item.getAttribute("aria-pressed")==="true"?null:area;
      updateDrawing(focusArea?item:null);
    });
    return item;
  }));
  const earlier=weeks.slice(0,sheetWeek).flatMap((_,i)=>weeklyFeatures(sheet,i));
  byId("prior").replaceChildren(...earlier.map(([,description])=>element("li",description)));
  byId("prior").parentElement.hidden=!earlier.length;
  byId("prior").parentElement.open=false;
  const list=currentList();
  byId("dependencies").replaceChildren(...sheet.dependencies.map(id=>{
    const destination=list.find(item=>item.id===id);
    return button(id,null,(event)=>{
      selectSheet(destination);
      sheetDialog.querySelector(".close").focus();
      if(event.detail)sheetDialog.scrollTop=0;
    });
  }));
  byId("sheet-sources").replaceChildren(...studyLinks(sheet).map(([title,url,description])=>{
    const entry=element("div",null,"source-item");
    const link=element("a",title);
    link.href=url;
    link.target="_blank";
    link.rel="noopener";
    entry.append(link);
    if(description)entry.append(element("span",description));
    return entry;
  }));
  updateDrawing();
}
byId("weeks").append(...weeks.map((week,i)=>{
  const tab=button(null,"week",()=>{
    activeWeek=i;
    renderMilestone();
    renderIndex();
  });
  tab.append(element("span","WEEK "+week.number+" / "+week.date),element("strong",week.label));
  return tab;
}));
byId("sheet-weeks").append(...weeks.map((week,i)=>button("Week "+week.number,null,()=>{
  sheetWeek=i;
  selectSheet(activeSheet);
})));
byId("show-all").addEventListener("click",()=>{
  focusArea=null;
  updateDrawing();
  byId("features").firstElementChild.focus();
});
search.addEventListener("input",renderIndex);
variant.addEventListener("change",renderIndex);
byId("sources-open").addEventListener("click",()=>sourcesDialog.showModal());
for(const dialog of [sheetDialog,sourcesDialog]){
  dialog.querySelector(".close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog){
    const bounds=dialog.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();
  }});
}
sheetDialog.addEventListener("close",()=>launchCard?.focus());
renderMilestone();
renderIndex();
