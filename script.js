(function(){
var $=function(s){return document.querySelector(s)};
var S={tasks:[],habits:[{n:"Beber água",d:[0,0,0,0,0,0,0]},{n:"Exercício",d:[0,0,0,0,0,0,0]},{n:"Ler 20 min",d:[0,0,0,0,0,0,0]}],notes:"",goals:[],week:""};
function mon(){var d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return d.toDateString()}
try{var r=localStorage.getItem("painel1");if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
if(S.week!==mon()){S.week=mon();S.habits.forEach(function(h){h.d=[0,0,0,0,0,0,0]})}
function save(){try{localStorage.setItem("painel1",JSON.stringify(S))}catch(e){}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function render(){
var h=new Date().getHours();
$("#sd").textContent=(h<12?"Bom dia":h<18?"Boa tarde":"Boa noite");
$("#dt").textContent=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"});
var open=S.tasks.filter(function(t){return!t.ok}).length;
$("#rs").textContent=open?open+(open>1?" tarefas abertas":" tarefa aberta"):"Nada pendente por aqui.";
$("#lt").innerHTML=S.tasks.map(function(t,i){return'<li class="it'+(t.ok?' done':'')+'"><label><input type="checkbox" data-t="'+i+'"'+(t.ok?' checked':'')+'><span>'+esc(t.t)+'</span></label><button class="x" data-dt="'+i+'" aria-label="Apagar tarefa">✕</button></li>'}).join("");
$("#ct").textContent=S.tasks.length?"":"Sem tarefas. Adicione a primeira acima.";
var D=["S","T","Q","Q","S","S","D"],g='<span></span>'+D.map(function(d){return"<b>"+d+"</b>"}).join("");
S.habits.forEach(function(x,i){g+="<span>"+esc(x.n)+"</span>"+x.d.map(function(v,j){return'<button data-h="'+i+'-'+j+'" aria-pressed="'+(v?"true":"false")+'" aria-label="'+esc(x.n)+', dia '+(j+1)+'">'+(v?"✓":"")+"</button>"}).join("")});
$("#hg").innerHTML=g;
$("#lg").innerHTML=S.goals.length?S.goals.map(function(x,i){return'<div class="gl"><div><b>'+esc(x.t)+'</b><span>'+x.p+'%</span></div><div class="bar" role="progressbar" aria-valuenow="'+x.p+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+x.p+'%"></i></div><div class="row"><button data-g="'+i+'-m">−10</button><button data-g="'+i+'-p">+10</button><button data-g="'+i+'-x" aria-label="Apagar meta">Apagar</button></div></div>'}).join(""):'<p class="mut">Nenhuma meta ainda. Defina uma acima.</p>';
}
$("#ft").onsubmit=function(e){e.preventDefault();var v=$("#it").value.trim();if(v){S.tasks.unshift({t:v,ok:false});$("#it").value="";save();render()}};
$("#fh").onsubmit=function(e){e.preventDefault();var v=$("#ih").value.trim();if(v){S.habits.push({n:v,d:[0,0,0,0,0,0,0]});$("#ih").value="";save();render()}};
$("#fg").onsubmit=function(e){e.preventDefault();var v=$("#ig").value.trim();if(v){S.goals.push({t:v,p:0});$("#ig").value="";save();render()}};
$("#lt").onclick=function(e){var a=e.target.dataset;if(a.dt!==undefined){S.tasks.splice(+a.dt,1);save();render()}};
$("#lt").onchange=function(e){var i=e.target.dataset.t;if(i!==undefined){S.tasks[i].ok=e.target.checked;save();render()}};
$("#hg").onclick=function(e){var b=e.target.closest("[data-h]");if(!b)return;var p=b.dataset.h.split("-");S.habits[p[0]].d[p[1]]=S.habits[p[0]].d[p[1]]?0:1;save();render()};
$("#lg").onclick=function(e){var b=e.target.closest("[data-g]");if(!b)return;var p=b.dataset.g.split("-"),x=S.goals[p[0]];if(p[1]=="x")S.goals.splice(p[0],1);else x.p=Math.max(0,Math.min(100,x.p+(p[1]=="p"?10:-10)));save();render()};
$("#nt").value=S.notes;
$("#nt").oninput=function(){S.notes=this.value;save()};
var secs=1500,tm=null;
function show(){var m=Math.floor(secs/60),s=secs%60;$("#ck").textContent=(m<10?"0":"")+m+":"+(s<10?"0":"")+s}
function stop(){clearInterval(tm);tm=null;$("#go").textContent="Iniciar"}
$("#go").onclick=function(){if(tm){stop();return}$("#go").textContent="Pausar";tm=setInterval(function(){secs--;show();if(secs<=0){stop();$("#ck").textContent="Fim!"}},1000)};
$("#rz").onclick=function(){stop();secs=1500;show()};
document.querySelectorAll("[data-m]").forEach(function(b){b.onclick=function(){stop();secs=+b.dataset.m*60;show()}});
function view(){
var v=(location.hash||"#inicio").slice(1);
if(!document.querySelector('nav a[href="#'+v+'"]'))v="inicio";
document.body.dataset.view=v;
document.querySelectorAll("main .b").forEach(function(s){var on=s.dataset.v.split(" ").indexOf(v)>-1;s.hidden=!on});
document.querySelectorAll("nav a").forEach(function(a){if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
window.scrollTo(0,0);
}
window.addEventListener("hashchange",view);
render();show();view();
})();
