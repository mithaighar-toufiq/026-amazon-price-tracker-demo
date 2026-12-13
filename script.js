
(function(){"use strict";
var KEY="tousi026-prices";
function hist(start,seed){var out=[],p=start,a=seed;
 for(var i=0;i<30;i++){a=(a*1103515245+12345)%2147483648;var r=a/2147483648;
  p=Math.max(99,Math.round(p*(1+(r-.52)*.05)));out.push(p)}return out}
var SAMPLE=[
 {name:"Wireless Earbuds (sample)",history:hist(2999,7),target:1999},
 {name:"Smart Watch (sample)",history:hist(5499,13),target:3999},
 {name:"Mechanical Keyboard (sample)",history:hist(3799,29),target:null},
 {name:"Air Fryer 4L (sample)",history:hist(6999,41),target:4999},
 {name:"Backpack 30L (sample)",history:hist(1599,53),target:null},
 {name:"Electric Kettle (sample)",history:hist(1299,67),target:899}];
var db,sel=0;
function load(){try{var p=JSON.parse(localStorage.getItem(KEY)||"null");
 if(p&&Array.isArray(p.products))return p}catch(e){}
 return{products:JSON.parse(JSON.stringify(SAMPLE)),alerts:[],day:0}}
db=load();
var $=function(id){return document.getElementById(id)};
function inr(n){return "₹"+Math.round(n).toLocaleString("en-IN")}
function cur(p){return p.history[p.history.length-1]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}}
function msg(t){$("msg").textContent=t||""}
function checkAlerts(){db.products.forEach(function(p){
 if(p.target&&cur(p)<=p.target&&!p.alerted){p.alerted=true;
  db.alerts.unshift("Day "+db.day+": "+p.name+" hit "+inr(cur(p))+" (target "+inr(p.target)+") — simulated alert, nothing was sent.");}
 if(p.target&&cur(p)>p.target)p.alerted=false})}
function render(){if(sel>=db.products.length)sel=Math.max(0,db.products.length-1);
 $("dayInfo").textContent="Simulated day "+db.day+" · "+db.products.length+" product(s) tracked · prices are invented demo data.";
 var g=$("grid");g.innerHTML="";$("empty").hidden=db.products.length>0;
 db.products.forEach(function(p,i){var c=cur(p),first=p.history[0],chg=(c-first)/first*100;
  var b=document.createElement("button");b.className="card"+(i===sel?" sel":"");
  b.innerHTML="<b></b><div class='price'></div><div></div><small></small>";
  b.children[0].textContent=p.name;b.children[1].textContent=inr(c);
  b.children[2].innerHTML=(chg<=0?"<svg width='11' height='11' viewBox='0 0 24 24' aria-hidden='true' style='vertical-align:-2px'><path d='M12 19L4 7h16z' fill='currentColor'/></svg> ":"<svg width='11' height='11' viewBox='0 0 24 24' aria-hidden='true' style='vertical-align:-2px'><path d='M12 5l8 12H4z' fill='currentColor'/></svg> ")+Math.abs(chg).toFixed(1)+"% vs 30 days ago";
  b.children[2].className=chg<=0?"down":"up";
  b.children[3].textContent=p.target?("Target "+inr(p.target)+(c<=p.target?" — reached!":"")):"No target set";
  b.onclick=function(){sel=i;render()};g.appendChild(b)});
 var p=db.products[sel];
 if(p){$("dName").textContent=p.name;$("dCur").textContent=inr(cur(p));
  $("dLow").textContent=inr(Math.min.apply(null,p.history));
  $("dHigh").textContent=inr(Math.max.apply(null,p.history));
  var ch=(cur(p)-p.history[0])/p.history[0]*100;
  $("dChg").innerHTML=(ch<=0?"<svg width='11' height='11' viewBox='0 0 24 24' aria-hidden='true' style='vertical-align:-2px'><path d='M12 19L4 7h16z' fill='currentColor'/></svg> ":"<svg width='11' height='11' viewBox='0 0 24 24' aria-hidden='true' style='vertical-align:-2px'><path d='M12 5l8 12H4z' fill='currentColor'/></svg> ")+Math.abs(ch).toFixed(1)+"%";
  $("target").value=p.target||"";
  $("targetInfo").textContent=p.target?("Simulated alert armed at "+inr(p.target)+". Current demo price "+inr(cur(p))+"."):"No target alert for this product yet.";
  $("chartAlt").textContent="Price history (demo): started "+inr(p.history[0])+", now "+inr(cur(p))+", low "+inr(Math.min.apply(null,p.history))+".";
  draw(p)}
 else{$("dName").textContent="No product selected";$("chartAlt").textContent=""}
 var ul=$("alerts");ul.innerHTML="";
 db.alerts.forEach(function(a){var li=document.createElement("li");li.textContent=a;ul.appendChild(li)});
 $("noAlerts").hidden=db.alerts.length>0;save()}
function draw(p){var cv=$("chart"),ctx=cv.getContext&&cv.getContext("2d");if(!ctx)return;
 var W=cv.width,H=cv.height,min=Math.min.apply(null,p.history)*.97,max=Math.max.apply(null,p.history)*1.03;
 ctx.clearRect(0,0,W,H);ctx.strokeStyle="#e47911";ctx.lineWidth=3;ctx.beginPath();
 p.history.forEach(function(v,i){var x=45+i*(W-80)/(p.history.length-1),y=H-35-(v-min)/(max-min)*(H-70);
  i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();
 if(p.target&&p.target>=min&&p.target<=max){var ty=H-35-(p.target-min)/(max-min)*(H-70);
  ctx.strokeStyle="#137333";ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(45,ty);ctx.lineTo(W-35,ty);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle="#137333";ctx.font="bold 14px Arial";ctx.fillText("target "+inr(p.target),50,ty-7)}
 ctx.fillStyle="#17242c";ctx.font="14px Arial";
 ctx.fillText(inr(max/1.03),4,22);ctx.fillText(inr(min/.97),4,H-38);
 ctx.fillText("30 days ago",45,H-10);ctx.fillText("today",W-80,H-10)}
function tick(){db.day++;
 db.products.forEach(function(p){var drift=(Math.random()-.54)*.07;
  p.history.push(Math.max(99,Math.round(cur(p)*(1+drift))));p.history.shift()});
 checkAlerts();msg("");render()}
$("tickBtn").onclick=tick;
$("resetBtn").onclick=function(){db={products:JSON.parse(JSON.stringify(SAMPLE)),alerts:[],day:0};sel=0;msg("Demo data reset.");render()};
$("targetForm").addEventListener("submit",function(e){e.preventDefault();var p=db.products[sel];
 if(!p){msg("Add a product first.");return}
 var v=Number($("target").value);
 if(!(v>0)){msg("Target price must be a number greater than 0.");return}
 p.target=Math.round(v);p.alerted=false;checkAlerts();msg("Simulated target alert set at "+inr(p.target)+".");render()});
$("delBtn").onclick=function(){var p=db.products[sel];if(!p){msg("Nothing to stop tracking.");return}
 db.products.splice(sel,1);sel=0;msg("Stopped tracking "+p.name+".");render()};
$("addForm").addEventListener("submit",function(e){e.preventDefault();
 var name=$("aName").value.trim(),price=Number($("aPrice").value),target=$("aTarget").value?Number($("aTarget").value):null;
 if(name.length<3){msg("Product name must be at least 3 characters.");return}
 if(!(price>=99)){msg("Starting price must be at least ₹99.");return}
 if(target!==null&&!(target>0)){msg("Target price must be greater than 0, or leave it empty.");return}
 db.products.push({name:name+" (demo)",history:hist(price,Math.floor(Math.random()*100000)+1),target:target?Math.round(target):null});
 sel=db.products.length-1;$("aName").value="";$("aPrice").value="";$("aTarget").value="";
 msg("Now tracking "+name+" (demo).");checkAlerts();render()});
render();
window.APP={db:function(){return db},tick:tick,cur:cur,select:function(i){sel=i;render()}};
})();
