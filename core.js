// 帰り道の分かれ道 — 画面と計算（Reactを使わない素のJS）
/* ---------- データ（レシピと食材の目安） ---------- */
const ING = { // 名前: [目安の値段(円), 使える回数, もつ日数]
  "鶏むね肉":[400,2,2],"豚こま":[450,2,2],"キャベツ":[200,4,7],"卵":[250,5,14],"玉ねぎ":[150,3,14],
  "もやし":[40,1,2],"豆腐":[80,1,4],"にんじん":[150,3,10],"ツナ缶":[150,1,365],"冷凍うどん":[200,5,30],
  "焼きそば麺":[150,3,4],"納豆":[100,3,7]};
const R = [
 ["親子丼",["鶏むね肉","卵","玉ねぎ"],15,"玉ねぎを薄切りにして、めんつゆと水で煮る|一口大の鶏むねを入れて火を通す|溶き卵を回し入れ、ふたをして30秒"],
 ["鶏むねのレンジ蒸し",["鶏むね肉","キャベツ"],10,"キャベツをちぎって耐熱皿に敷く|そぎ切りの鶏むねに塩と酒をふって乗せる|ラップでレンジ600Wで5分、ポン酢で"],
 ["キャベツの卵とじ",["キャベツ","卵"],10,"ざく切りキャベツをめんつゆと水で煮る|しんなりしたら溶き卵を回し入れる"],
 ["豚こまキャベツ炒め",["豚こま","キャベツ"],10,"豚こまを炒め、色が変わったらキャベツを入れる|塩こしょうと醤油少しで味をつける"],
 ["豚こまの生姜焼き風",["豚こま","玉ねぎ"],15,"玉ねぎを炒め、豚こまを入れる|醤油・みりん・砂糖・おろし生姜（チューブ）で絡める"],
 ["もやしと豚こまのレンジ蒸し",["豚こま","もやし"],10,"もやしを敷き、豚こまを広げて乗せる|レンジ600Wで5分、ポン酢かごま油と塩で"],
 ["もやしの卵炒め",["もやし","卵"],8,"卵を半熟に炒めて取り出す|もやしを強火で炒め、卵を戻して塩こしょう"],
 ["豆腐チャンプルー",["豆腐","卵","もやし"],15,"豆腐を手でちぎって焼き色をつける|もやしを炒め、溶き卵を回し入れて醤油で"],
 ["豚こま豆腐",["豆腐","豚こま"],15,"めんつゆと水で豚こまを煮る|豆腐を入れて5分煮る"],
 ["鶏むねと玉ねぎのケチャップ炒め",["鶏むね肉","玉ねぎ"],15,"鶏むねに片栗粉をまぶして焼く|玉ねぎを加え、ケチャップと醤油少しで炒める"],
 ["鶏キャベツ塩焼きそば",["鶏むね肉","キャベツ","焼きそば麺"],12,"細切りの鶏むねとキャベツを炒める|麺を入れてほぐし、塩・こしょう・ごま油で"],
 ["ツナ玉ねぎの卵焼き",["ツナ缶","玉ねぎ","卵"],10,"玉ねぎとツナを炒める|溶き卵を流してまとめる"],
 ["ツナキャベツ",["ツナ缶","キャベツ"],5,"千切りキャベツを耐熱皿に入れてレンジ2分|ツナとマヨネーズ、醤油少しで和える"],
 ["肉うどん",["冷凍うどん","豚こま","玉ねぎ"],10,"めんつゆと水で玉ねぎと豚こまを煮る|レンジで温めたうどんにかける"],
 ["釜玉うどん",["冷凍うどん","卵"],5,"うどんをレンジで温める|生卵とめんつゆをかけて混ぜる"],
 ["豚汁",["豚こま","にんじん","玉ねぎ"],20,"豚こま・にんじん・玉ねぎを炒める|水を入れて10分煮て、味噌を溶く"],
 ["にんじんしりしり",["にんじん","卵"],10,"細切りにんじんを油で炒める|溶き卵を入れ、醤油と砂糖少しで"],
 ["鶏むねとにんじんの味噌炒め",["鶏むね肉","にんじん"],15,"鶏むねとにんじんを炒める|味噌・みりん・砂糖を絡める"],
 ["納豆チャーハン",["納豆","卵"],10,"卵とご飯を炒める|納豆とたれを入れ、醤油で香りをつける"],
 ["豆腐とキャベツのスープ",["豆腐","キャベツ"],10,"鶏ガラスープでキャベツを煮る|豆腐を入れて温め、ごま油をたらす"]
].map(([n,i,m,s],k)=>({id:"r"+k,name:n,ing:i,min:m,steps:s.split("|")}));
const PANTRY = "醤油・みりん・砂糖・塩・こしょう・油・味噌・めんつゆ・ポン酢・マヨネーズ";
const STARTER = ["鶏むね肉","キャベツ","卵"];
const STOCK0 = ["トイレットペーパー","食器用洗剤","洗濯洗剤","ゴミ袋","ティッシュ"];
const TIMES = ["17時","18時","19時","20時","21時〜","いらない"];

/* ---------- 状態 ---------- */
const S = {
  house:{setup:false,mode:2,members:[{name:"",uid:""},{name:"",uid:""}],income:0,food:40000,goods:5000,eat:1500,
    fixed:[{name:"家賃",amount:0,day:27},{name:"光熱費",amount:0,day:26},{name:"通信費",amount:0,day:27},{name:"その他",amount:0,day:1}]},
  fridge:{items:[]}, shop:{items:[],stock:STOCK0.map((n,i)=>({id:"s"+i,name:n,low:false})),pantry:false},
  days:{map:{}}, money:{entries:[],treats:[],borrowed:0}
};
const DEFAULT_STATE = JSON.stringify(S);
const UI = {tab:"tonight", alt:0, focus:[], me:null};
let ctx={invite:"",signOut:()=>{},local:false};
const DOCS=["house","fridge","shop","days","money"];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const yen=n=>Math.round(n).toLocaleString("ja-JP")+"円";
const pad=n=>String(n).padStart(2,"0");
const ds=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const now=()=>new Date();
const todayS=()=>ds(now());
const daysBetween=(a,b)=>Math.round((new Date(b)-new Date(a))/864e5);
const uid=()=>Math.random().toString(36).slice(2,9);

let store=null;
const timers={};
function save(k){if(!store)return;clearTimeout(timers[k]);timers[k]=setTimeout(()=>{store.save(k,JSON.parse(JSON.stringify(S[k]))).catch(()=>toast("保存できませんでした。電波を確かめてください。"));},400);}

/* ---------- 計算 ---------- */
const solo=()=>S.house.mode===1;
const day=(d=todayS())=>S.days.map[d]||(S.days.map[d]={times:{},choice:null,miss:0});
const avail=()=>S.fridge.items.filter(i=>i.uses>0);
const has=n=>avail().some(i=>i.name===n);
function left(i){return (i.days??(ING[i.name]?.[2]??5))-daysBetween(i.added,todayS());}
function itemLeft(n){const xs=avail().filter(i=>i.name===n);return xs.length?Math.min(...xs.map(left)):99;}
function monthInfo(){
  const d=now(),y=d.getFullYear(),m=d.getMonth(),dim=new Date(y,m+1,0).getDate(),dom=d.getDate(),pre=ds(d).slice(0,7),t=todayS();
  const es=S.money.entries.filter(e=>e.date.startsWith(pre));
  const food=es.filter(e=>e.kind!=="goods").reduce((a,e)=>a+e.amount,0);
  const foodBefore=es.filter(e=>e.kind!=="goods"&&e.date<t).reduce((a,e)=>a+e.amount,0);
  const goods=es.filter(e=>e.kind==="goods").reduce((a,e)=>a+e.amount,0);
  const treats=S.money.treats.filter(e=>e.date.startsWith(pre)).reduce((a,e)=>a+e.amount,0);
  const budget=S.house.food+(S.money.borrowed||0), daily=S.house.food/dim;
  const savings=Math.max(0,Math.floor(daily*(dom-1)-foodBefore)-treats-(S.money.borrowed||0));
  const remain=budget-food, perDay=remain/(dim-dom+1);
  const spentToday=es.filter(e=>e.kind!=="goods"&&e.date===t).reduce((a,e)=>a+e.amount,0);
  const room=savings+Math.max(0,daily-spentToday);
  return {dim,dom,food,goods,budget,daily,savings,remain,perDay,room,tight:perDay<daily*0.6,pre};
}
function pickA(){
  let c=R.filter(r=>r.ing.every(has));
  if(UI.focus.length){const f=c.filter(r=>r.ing.some(n=>UI.focus.includes(n)));if(f.length)c=f;}
  c.sort((a,b)=>Math.min(...a.ing.map(itemLeft))-Math.min(...b.ing.map(itemLeft))||a.min-b.min);
  return c.length?c[UI.alt%c.length]:null;
}
function pickB(exclude){
  const opts=[];
  for(const r of R){const miss=r.ing.filter(n=>!has(n));if(miss.length!==1||r===exclude)continue;
    const m=miss[0];const tom=R.filter(x=>x!==r&&!x.ing.every(has)&&x.ing.every(n=>n===m||has(n)));
    opts.push({r,m,price:ING[m]?.[0]??300,tom:tom[0]||null,seed:tom.length});}
  opts.sort((a,b)=>b.seed-a.seed||a.price-b.price);
  return opts[UI.alt%Math.max(1,opts.length)]||null;
}
const lowStock=()=>S.shop.stock.filter(s=>s.low).map(s=>s.name);
function firstHome(d){const t=d.times;const order=[0,1].filter(i=>t[i]!=="いらない");if(!order.length)return null;
  const v=i=>TIMES.indexOf(t[i]??usual(i));order.sort((a,b)=>v(a)-v(b));return order[0];}
function usual(i){for(let k=7;k<=14;k+=7){const d=new Date(now()-k*864e5);const x=S.days.map[ds(d)];if(x&&x.times[i])return x.times[i];}return "19時";}
const nm=i=>S.house.members[i]?.name||(i===0?"Aさん":"Bさん");
function autoDecide(){
  const d=day();if(d.choice||!S.house.setup)return;
  const n=now();if(n.getHours()*60+n.getMinutes()<17*60+30)return;
  if(!solo()&&[0,1].every(i=>d.times[i]==="いらない"))return;
  if(solo()&&d.times[0]==="いらない")return;
  const a=pickA(),b=a?null:pickB();if(!a&&!b)return;
  const fh=solo()?0:(firstHome(d)??0);
  d.choice=a?{kind:"a",recipe:a.id,cost:0,cook:fh,auto:true}:{kind:"b",recipe:b.r.id,buy:b.m,cost:b.price,cook:fh,auto:true};
  if(!a)S.money.entries.push({id:uid(),date:todayS(),kind:"buy",amount:b.price});
  save("days");if(!a)save("money");
}

/* ---------- 描画 ---------- */
const $=s=>document.querySelector(s);
function toast(t){const s=$("#sheet");s.innerHTML=`<div class="sheet" id="tz"><div><p>${esc(t)}</p><button class="primary" id="tzok">閉じる</button></div></div>`;$("#tzok").onclick=()=>s.innerHTML="";}
function render(){
  if(!S.house.setup){renderSetup(0);renderNav();return;}
  autoDecide();
  const v={tonight:vTonight,fridge:vFridge,shop:vShop,money:vMoney}[UI.tab]();
  $("#app").innerHTML=v;bind();renderNav();
}
function header(){
  const mi=monthInfo(),d=now(),w="日月火水木金土"[d.getDay()];
  const tm=new Date(+d+864e5).getDate();const due=S.house.fixed.filter(f=>f.amount>0&&+f.day===tm);
  return `<div class="top"><span class="date">${d.getMonth()+1}月${d.getDate()}日（${w}）</span><button class="link" id="setbtn">設定</button></div>
  <div class="stats"><div class="stat"><span>今日の食費の目安</span><b>${yen(Math.max(0,mi.tight?mi.perDay:mi.daily))}</b></div>
  <div class="stat"><span>週末ごちそう貯金</span><b>${yen(mi.savings)}</b></div></div>
  ${due.map(f=>`<div class="banner">あしたは${esc(f.name)}の日（${yen(f.amount)}）。口座の残高を見ておこう。</div>`).join("")}
  ${mi.tight?`<div class="banner">給料日前で食費が少なめ。今日は0円ごはんを先に出しています。</div>`:""}`;
}
function vTonight(){
  const d=day(),mi=monthInfo(),me=solo()?0:UI.me;
  let h=header()+`<h1>今夜どうする？</h1>`;
  if(!solo()){
    const fh=firstHome(d);
    h+=`<div class="card"><div class="muted">${esc(nm(me))}の今日の帰り</div><div class="chips">${TIMES.map(t=>`<button class="chip ${(d.times[me]??"")===t?"on":""}" data-time="${t}">${t}</button>`).join("")}</div>
    <p class="note">入れなければ「${esc(usual(me))}」（先週の同じ曜日）とみなします。${esc(nm(1-me))}：${esc(d.times[1-me]??usual(1-me)+"（いつも）")}。${fh===null?"今日は2人ともいらない日。":`先に帰るのは<span class="who">${esc(nm(fh))}</span>。`}</p></div>`;
  } else {
    h+=`<div class="row"><button class="chip ${d.times[0]==="いらない"?"on":""}" data-time="いらない">今日はいらない</button></div>`;
  }
  if(d.choice) return h+vChosen(d);
  const a=pickA(),b=pickB(a),eatOk=!mi.tight&&mi.room>=S.house.eat;
  const stock=lowStock();
  h+=`<div class="post">
   <button class="plate" data-pick="a" ${a?"":"disabled"}><div class="p">0円</div><div class="n">${a?esc(a.name):"冷蔵庫だけで作れる物がありません"}</div>
     <div class="s">${a?`冷蔵庫の物だけ・${a.min}分${solo()?"・今夜と明日の昼の2食分":""}${a.ing.some(n=>itemLeft(n)<=1)?"・"+esc(a.ing.filter(n=>itemLeft(n)<=1).join("と"))+"があと少し":""}`:"買い物リストから冷蔵庫に入れてください"}</div></button>
   <button class="plate" data-pick="b" ${b?"":"disabled"}><div class="p">＋${b?yen(b.price):"—"}${b&&b.seed?'<span class="seed">明日の種</span>':""}</div>
     <div class="n">${b?esc(b.m)+"を買えば "+esc(b.r.name):"買い足して作れる候補がありません"}</div>
     <div class="s">${b?`${b.r.min}分${b.tom?"・明日は "+esc(b.tom.name)+" が0円で作れる":""}${stock.length?"・ついでに "+esc(stock.join("、")):""}`:""}</div></button>
   <button class="plate" data-pick="c"><div class="p">外で食べる</div><div class="n">${eatOk?"今日はOK":"今週きびしい"}</div>
     <div class="s">1回 約${yen(S.house.eat)}のつもり${eatOk?"":"・ごちそう貯金から出すこともできる"}</div></button></div>
   <p class="auto">17:30までに選ばなければ、0円ごはんに自動で決まります。</p>
   <div class="row" style="margin-top:8px"><button class="link" id="altbtn">ほかの候補</button><button class="link" id="nobtn">材料がない</button><button class="link" id="focusbtn">今ある物を3つタップ</button></div>`;
  return h;
}
function vChosen(d){
  const c=d.choice,r=R.find(x=>x.id===c.recipe);
  let h=`<div class="post"><div class="plate chosen" style="cursor:default"><div class="p">${c.kind==="c"?"外で食べる":c.kind==="a"?"0円":"＋"+yen(c.cost)}</div>
    <div class="n">${c.kind==="c"?esc(yen(c.cost)+"使った"):"今夜は "+esc(r?.name)}</div><div class="s">${c.auto?"17:30に自動で決まりました":"決まりました"}${c.buy?"・帰りに"+esc(c.buy)+"を買う":""}</div></div></div>`;
  if(c.kind!=="c"&&r){
    if(!solo())h+=`<div class="card">作る：<span class="who">${esc(nm(c.cook))}</span>　洗い物：${esc(nm(1-c.cook))}　<button class="link" id="swapbtn">交代する</button></div>`;
    h+=`<div class="card"><b>${esc(r.name)}</b>（${r.min}分）${solo()?"<span class='muted'>　多めに作って、残りは明日の昼に</span>":""}<ol class="steps">${r.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
      <p class="note">材料：${esc(r.ing.join("、"))}＋常備の調味料</p>
      ${c.done?`<p class="muted">作った！食材を減らしました。</p>`:`<button class="primary" id="donebtn">作った（冷蔵庫を減らす）</button>`}</div>`;
  }
  h+=`<button class="link" id="undo">選び直す</button>`;
  return h;
}
function vFridge(){
  const items=avail().sort((a,b)=>left(a)-left(b));
  return header()+`<h1>冷蔵庫</h1><p class="muted">ざっくりでOK。あと何日は目安です。</p>
  <div class="card">${items.length?`<ul class="list">${items.map(i=>{const l=left(i),p=Math.max(0,Math.min(100,l/(i.days||5)*100));
   return `<li><div class="left"><b>${esc(i.name)}</b><span class="muted">${l<=0?"今日まで":"あと"+l+"日"}・あと${i.uses}回分</span></div>
   <div class="ctl"><div class="bar"><i class="${l<=1?"lo":""}" style="width:${p}%"></i></div><button data-use="${i.id}" aria-label="${esc(i.name)}を1回分減らす">−1</button><button data-gone="${i.id}">ない</button></div></li>`}).join("")}</ul>`
   :`<p class="empty">まだ空っぽです。買い物リストでチェックすると入ります。</p>`}</div>
  <h2>手で足す</h2><div class="chips">${Object.keys(ING).map(n=>`<button class="chip" data-addf="${esc(n)}">${esc(n)}</button>`).join("")}</div>`;
}
function vShop(){
  const it=S.shop.items;
  return header()+`<h1>買い物</h1>
  ${S.shop.pantry?"":`<div class="card"><b>スターター</b><p class="muted">最初の週に、常備の調味料（${PANTRY}）と、今週の3食材（${STARTER.join("・")}）をそろえます。</p><button class="primary" id="starter">スターターをリストに入れる</button></div>`}
  <div class="card">${it.length?`<ul class="list">${it.map(i=>`<li><label class="row" style="flex:1"><input type="checkbox" data-chk="${i.id}" ${i.checked?"checked":""} style="width:24px;min-height:24px"> ${esc(i.name)}</label><span class="num muted">${i.price?"約"+yen(i.price):""}</span><button data-del="${i.id}">×</button></li>`).join("")}</ul>
   <button class="primary" id="tofridge" style="margin-top:10px">チェックした物を冷蔵庫へ</button>`:`<p class="empty">リストは空です。</p>`}
   <div class="row" style="margin-top:10px"><input id="newitem" placeholder="例: 豚こま" style="flex:1"><button id="additem">足す</button></div>
   <div class="chips" style="margin-top:8px">${Object.keys(ING).filter(n=>!it.some(i=>i.name===n)).slice(0,8).map(n=>`<button class="chip" data-quick="${esc(n)}">＋${esc(n)}</button>`).join("")}</div></div>
  <h2>レジの合計（週1回）</h2><div class="card"><div class="grid2"><label>食品<input id="rf" inputmode="numeric" placeholder="例: 2800"></label><label>日用品<input id="rg" inputmode="numeric" placeholder="例: 600"></label></div>
   <button class="primary" id="receipt" style="margin-top:10px">記録する</button><p class="note">入れ忘れても、0円・＋◯円で決めた夜の分はだいたい入っています。</p></div>
  <h2>日用品のストック</h2><div class="card"><p class="muted">「少ない」にした物は、帰り道の「ついでに」に出ます。</p><ul class="list">${S.shop.stock.map(s=>`<li>${esc(s.name)}<button class="chip ${s.low?"on":""}" data-low="${s.id}">${s.low?"少ない":"ある"}</button></li>`).join("")}</ul></div>`;
}
function vMoney(){
  const mi=monthInfo(),pre=mi.pre;
  const ds_=Object.entries(S.days.map).filter(([k])=>k.startsWith(pre)).map(([,v])=>v.choice).filter(Boolean);
  const cook=ds_.filter(c=>c.kind!=="c").length,out=ds_.filter(c=>c.kind==="c").length;
  const tr=S.money.treats.filter(t=>t.date.startsWith(pre));
  const fx=S.house.fixed.filter(f=>f.amount>0).map(f=>{let d=new Date(now().getFullYear(),now().getMonth(),+f.day);if(d<new Date(todayS()))d=new Date(d.getFullYear(),d.getMonth()+1,+f.day);return {...f,d};}).sort((a,b)=>a.d-b.d);
  const pct=v=>Math.max(0,Math.min(100,v));
  return header()+`<h1>お金</h1>
  <div class="card"><span class="muted">週末ごちそう貯金</span><div class="big">${yen(mi.savings)}</div><p class="note">1日の目安（${yen(mi.daily)}）より使わなかった分が貯まります。買い出しの日は減って、自炊が続くと増えます。</p>
   <div class="row"><input id="tm" inputmode="numeric" placeholder="使った額" style="flex:1"><input id="tmemo" placeholder="何を食べた？" style="flex:2"></div><button class="sunbtn" id="treat" style="margin-top:8px">ごちそうに使った</button></div>
  <div class="card"><div class="row" style="justify-content:space-between"><b>今月の食費</b><span class="num">${yen(mi.food)} / ${yen(mi.budget)}</span></div><div class="bar" style="width:100%;margin:6px 0"><i class="${mi.remain<0?"lo":""}" style="width:${pct(mi.food/mi.budget*100)}%"></i></div>
   <div class="row" style="justify-content:space-between"><b>日用品</b><span class="num">${yen(mi.goods)} / ${yen(S.house.goods)}</span></div>
   ${mi.tight?`<p class="note">残り${mi.dim-mi.dom+1}日で${yen(mi.remain)}。1日${yen(Math.max(0,mi.perDay))}に割り直しています。</p><button id="borrow">ごちそう貯金から1,000円借りる</button>`:""}</div>
  <div class="card"><b>次の支払い</b><ul class="list">${fx.length?fx.map(f=>`<li>${esc(f.name)}<span class="num">${f.d.getMonth()+1}/${f.d.getDate()}　${yen(f.amount)}</span></li>`).join(""):`<li class="muted">設定で固定費を入れると出ます</li>`}</ul></div>
  <div class="card"><b>今月の一枚</b><div class="grid2" style="margin:8px 0"><div><span class="muted">自炊した日</span><div class="big" style="font-size:30px">${cook}日</div></div><div><span class="muted">外で食べた日</span><div class="big" style="font-size:30px">${out}日</div></div></div>
   <b>ごちそう帳</b><ul class="list">${tr.length?tr.map(t=>`<li>${esc(t.memo||"ごちそう")}<span class="num">${esc(t.date.slice(5).replace("-","/"))}　${yen(t.amount)}</span></li>`).join(""):`<li class="muted">まだありません</li>`}</ul>${solo()?"":`<p class="note">2人の合計だけ。どちらが使ったかは出しません。</p>`}</div>`;
}
function renderNav(){
  const ic={tonight:'<path d="M5 21V4M5 5h11l3 3-3 3H5" fill="none" stroke="currentColor" stroke-width="2"/>',fridge:'<rect x="6" y="3" width="12" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 10h12M9 6v2M9 13v3" stroke="currentColor" stroke-width="2"/>',
   shop:'<path d="M4 6h16l-2 10H6L4 6zM9 20h.01M16 20h.01" fill="none" stroke="currentColor" stroke-width="2"/>',money:'<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 9l3 4 3-4M9 13h6M12 13v4" fill="none" stroke="currentColor" stroke-width="2"/>'};
  const lb={tonight:"今夜",fridge:"冷蔵庫",shop:"買い物",money:"お金"};
  $("#nav").innerHTML=S.house.setup?Object.keys(lb).map(k=>`<button class="${UI.tab===k?"on":""}" data-tab="${k}"><svg viewBox="0 0 24 24">${ic[k]}</svg>${lb[k]}</button>`).join(""):"";
  document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{UI.tab=b.dataset.tab;UI.alt=0;render();window.scrollTo(0,0);});
}

/* ---------- 操作 ---------- */
function addFridge(n,uses){const g=ING[n]||[300,1,5];S.fridge.items.push({id:uid(),name:n,uses:uses??g[1],added:todayS(),days:g[2]});}
function bind(){
  const on=(sel,f)=>document.querySelectorAll(sel).forEach(b=>b.onclick=()=>f(b));
  on("#setbtn",()=>renderSetup(0));
  on("[data-time]",b=>{const d=day(),k=solo()?0:UI.me;if(d.times[k]===b.dataset.time)delete d.times[k];else d.times[k]=b.dataset.time;save("days");render();});
  on("[data-pick]",b=>choose(b.dataset.pick));
  on("#altbtn",()=>{UI.alt++;render();});
  on("#nobtn",()=>{const a=pickA();if(!a)return;sheet(`<h2>どれがなかった？</h2><div class="chips">${a.ing.map(n=>`<button class="chip" data-miss="${esc(n)}">${esc(n)}</button>`).join("")}</div>`);
    on("[data-miss]",x=>{S.fridge.items.forEach(i=>{if(i.name===x.dataset.miss)i.uses=0});day().miss++;save("fridge");save("days");closeSheet();render();});});
  on("#focusbtn",()=>{const sel=[...UI.focus];sheet(`<h2>今ある物を3つまで</h2><div class="chips" id="fc">${Object.keys(ING).map(n=>`<button class="chip ${sel.includes(n)?"on":""}" data-f="${esc(n)}">${esc(n)}</button>`).join("")}</div><button class="primary" id="fgo" style="margin-top:12px">これで考える</button>`);
    on("[data-f]",x=>{const n=x.dataset.f,i=sel.indexOf(n);if(i>=0)sel.splice(i,1);else if(sel.length<3)sel.push(n);x.classList.toggle("on",sel.includes(n));});
    on("#fgo",()=>{UI.focus=sel;sel.forEach(n=>{if(!has(n))addFridge(n)});save("fridge");UI.alt=0;closeSheet();render();});});
  on("#swapbtn",()=>{const c=day().choice;c.cook=1-c.cook;save("days");render();});
  on("#donebtn",()=>{const c=day().choice,r=R.find(x=>x.id===c.recipe);if(c.buy&&!has(c.buy))addFridge(c.buy);
    r.ing.forEach(n=>{const it=avail().filter(i=>i.name===n).sort((a,b)=>left(a)-left(b))[0];if(it)it.uses--;});c.done=true;UI.focus=[];save("fridge");save("days");render();});
  on("#undo",()=>{const d=day(),c=d.choice;if(c&&!c.done&&(c.kind==="b"||c.kind==="c")){const i=S.money.entries.findIndex(e=>e.id===c.entry);if(i>=0)S.money.entries.splice(i,1);save("money");}d.choice=null;d.undone=true;save("days");render();});
  on("[data-use]",b=>{const i=S.fridge.items.find(x=>x.id===b.dataset.use);if(i){i.uses--;save("fridge");render();}});
  on("[data-gone]",b=>{const i=S.fridge.items.find(x=>x.id===b.dataset.gone);if(i){i.uses=0;save("fridge");render();}});
  on("[data-addf]",b=>{addFridge(b.dataset.addf);save("fridge");render();});
  on("#starter",()=>{STARTER.forEach(n=>{if(!S.shop.items.some(i=>i.name===n))S.shop.items.push({id:uid(),name:n,price:ING[n][0],checked:false})});
    S.shop.items.push({id:uid(),name:"常備の調味料（"+PANTRY+"）",price:0,checked:false,pantry:true});S.shop.pantry=true;save("shop");render();});
  document.querySelectorAll("[data-chk]").forEach(b=>b.onchange=()=>{const i=S.shop.items.find(x=>x.id===b.dataset.chk);if(i){i.checked=b.checked;save("shop");}});
  on("[data-del]",b=>{S.shop.items=S.shop.items.filter(x=>x.id!==b.dataset.del);save("shop");render();});
  on("#tofridge",()=>{S.shop.items.filter(i=>i.checked).forEach(i=>{if(!i.pantry)addFridge(i.name)});S.shop.items=S.shop.items.filter(i=>!i.checked);save("shop");save("fridge");render();});
  on("#additem",()=>{const v=$("#newitem").value.trim();if(!v)return;S.shop.items.push({id:uid(),name:v,price:ING[v]?.[0]||0,checked:false});save("shop");render();});
  on("[data-quick]",b=>{const n=b.dataset.quick;S.shop.items.push({id:uid(),name:n,price:ING[n][0],checked:false});save("shop");render();});
  on("#receipt",()=>{const f=parseInt($("#rf").value)||0,g=parseInt($("#rg").value)||0;if(!f&&!g)return;
    if(f)S.money.entries.push({id:uid(),date:todayS(),kind:"food",amount:f});if(g)S.money.entries.push({id:uid(),date:todayS(),kind:"goods",amount:g});save("money");render();});
  on("[data-low]",b=>{const s=S.shop.stock.find(x=>x.id===b.dataset.low);s.low=!s.low;save("shop");render();});
  on("#treat",()=>{const a=parseInt($("#tm").value)||0;if(!a)return;S.money.treats.push({id:uid(),date:todayS(),amount:a,memo:$("#tmemo").value.trim()});save("money");render();});
  on("#borrow",()=>{S.money.borrowed=(S.money.borrowed||0)+1000;save("money");render();});
}
function choose(k){
  const d=day(),me=solo()?0:UI.me,a=pickA(),b=pickB(a);
  if(k==="c"){sheet(`<h2>外で食べる</h2><p class="muted">使った額を入れてください（あとからでもOK）。</p><input id="eatv" inputmode="numeric" placeholder="例: ${S.house.eat}"><button class="primary" id="eatok" style="margin-top:10px">記録する</button>`);
    $("#eatok").onclick=()=>{const v=parseInt($("#eatv").value)||S.house.eat;const e={id:uid(),date:todayS(),kind:"eat",amount:v};S.money.entries.push(e);d.choice={kind:"c",cost:v,entry:e.id};save("money");save("days");closeSheet();render();};return;}
  const set=cook=>{if(k==="a")d.choice={kind:"a",recipe:a.id,cost:0,cook};else{const e={id:uid(),date:todayS(),kind:"buy",amount:b.price};S.money.entries.push(e);d.choice={kind:"b",recipe:b.r.id,buy:b.m,cost:b.price,cook,entry:e.id};save("money");}save("days");closeSheet();render();};
  if(solo())return set(0);
  sheet(`<h2>だれが作る？</h2><div class="grid2"><button class="primary" id="ck1">わたしが作る</button><button id="ck2">あとの人に頼む（わたしは洗い物）</button></div>`);
  $("#ck1").onclick=()=>set(me);$("#ck2").onclick=()=>set(1-me);
}
function sheet(html){$("#sheet").innerHTML=`<div class="sheet" id="sh"><div>${html}<button class="link" id="shx" style="margin-top:10px">閉じる</button></div></div>`;$("#shx").onclick=closeSheet;$("#sh").onclick=e=>{if(e.target.id==="sh")closeSheet();};}
function closeSheet(){$("#sheet").innerHTML="";}

const inviteUrl=()=>location.origin+location.pathname+"?join="+encodeURIComponent(ctx.invite);
function inviteCard(){return `<div class="card"><b>相手を招待</b><p class="muted">このリンクを送るだけ。相手はリンクを開いて登録すると、同じ家に入れます。</p>
  <div class="row"><button class="primary" id="invshare" style="flex:1">招待リンクを送る</button><button id="invcopy">コピー</button></div>
  <p class="note">リンクが使えないときは、招待コード <b>${esc(ctx.invite)}</b> を「コードで入る」に入れてもらう。</p></div>`;}
function bindInvite(){
  const s=$("#invshare"),c=$("#invcopy");
  if(s)s.onclick=async()=>{const url=inviteUrl();if(navigator.share){try{await navigator.share({title:"帰り道の分かれ道",text:"いっしょに使おう。リンクを開いて登録してね。",url});return;}catch(e){if(e&&e.name==="AbortError")return;}}copyText(url,s);};
  if(c)c.onclick=()=>copyText(inviteUrl(),c);
}
async function copyText(v,btn){try{await navigator.clipboard.writeText(v);btn.textContent="コピーしました";}catch(e){toast("コピーできませんでした。リンク: "+v);}}

function backupCard(){return `<div class="card"><b>データの控え</b><p class="muted">${ctx.local?"機種変更やブラウザのデータ消去に備えて、ときどき書き出してメモなどに貼っておくと安心です。":"このスマホだけで使っていたデータを、ここに読み込んで移すこともできます。"}</p>
  <div class="grid2"><button id="bkout">書き出す</button><button id="bkin">読み込む</button></div></div>`;}
function bindBackup(){
  const o=$("#bkout"),i=$("#bkin");
  if(o)o.onclick=()=>{const v=JSON.stringify({app:"wakaremichi",v:1,data:Object.fromEntries(DOCS.map(k=>[k,S[k]]))});
    sheet(`<h2>書き出したデータ</h2><p class="muted">「コピー」を押して、メモなどに貼って保存してください。</p><textarea id="bkt" readonly style="width:100%;height:160px;font-size:12px">${esc(v)}</textarea><button class="primary" id="bkc" style="margin-top:8px;width:100%">コピー</button>`);
    $("#bkc").onclick=()=>copyText(v,$("#bkc"));};
  if(i)i.onclick=()=>{sheet(`<h2>データを読み込む</h2><p class="muted">書き出したデータを貼り付けてください。今のデータは置き換わります。</p><textarea id="bki" style="width:100%;height:160px;font-size:12px"></textarea><button class="primary" id="bkgo" style="margin-top:8px;width:100%">読み込む</button><p class="err" id="bkerr"></p>`);
    $("#bkgo").onclick=()=>{let j;try{j=JSON.parse($("#bki").value);}catch(e){$("#bkerr").textContent="読み込めませんでした。全部貼れているか確かめてください。";return;}
      const d=j&&j.app==="wakaremichi"&&j.data;if(!d||!d.house){$("#bkerr").textContent="このアプリのデータではないようです。";return;}
      for(const k of DOCS)if(d[k]&&typeof d[k]==="object")S[k]=d[k];
      if(ctx.local)S.house.mode=1;
      if(!ctx.local&&S.house.members&&S.house.members.length<2)S.house.members.push({name:"",uid:""});
      for(const k of DOCS)save(k);closeSheet();UI.tab="tonight";render();toast("読み込みました。");};};
}

function resetCard(){return `<div class="card"><b>すべてリセット</b><p class="muted">冷蔵庫・買い物・食費の記録・設定を全部消して、最初からやり直します。</p><button class="dangerline" id="rs1" style="width:100%">すべてリセット</button></div>`;}
function bindReset(){
  const b=$("#rs1");if(!b)return;
  b.onclick=()=>{
    sheet(`<h2>本当にリセットしますか？</h2><p>冷蔵庫・買い物リスト・食費の記録・ごちそう帳・設定が、すべて消えます。</p>${!solo()&&!ctx.local?`<p class="muted">2人で使っている場合、相手の画面からも消えます。</p>`:""}<p class="muted">残しておきたいときは、先に「データの控え」の「書き出す」で控えてください。</p><button class="dangerline" id="rs2" style="width:100%">次へ（もう一度確認します）</button>`);
    $("#rs2").onclick=()=>{
      sheet(`<h2>最後の確認</h2><p><b>元に戻せません。</b>すべて消して、最初からにします。</p><button class="danger" id="rs3" style="width:100%">すべて消す</button><button id="rs0" style="width:100%;margin-top:8px">やめる</button>`);
      $("#rs0").onclick=closeSheet;
      $("#rs3").onclick=()=>{const d=JSON.parse(DEFAULT_STATE);for(const k of DOCS){S[k]=d[k];save(k);}
        if(ctx.local){S.house.mode=1;S.house.food=25000;S.house.eat=800;S.house.goods=3000;save("house");}
        UI.tab="tonight";UI.alt=0;UI.focus=[];closeSheet();render();toast("リセットしました。最初の設定から始めます。");};
    };
  };
}

/* ---------- 最初の設定（約10分） ---------- */
function renderSetup(step){
  const H=S.house;let h="";
  if(step===0)h=`${H.setup?`<div class="row" style="justify-content:space-between"><span class="muted">${ctx.local?"このスマホだけに保存中":""}</span><button class="link" id="logout">${ctx.local?"アカウントで使う（2人で共有）":"ログアウト"}</button></div>${H.mode===2&&!ctx.local?inviteCard():""}${backupCard()}`:""}<h1>はじめに</h1><p class="muted">3つだけ。あとから設定で変えられます。</p><h2>1. 何人で使う？</h2>
   <div class="grid2"><button class="${H.mode===1?"primary":""}" data-mode="1">1人</button><button class="${H.mode===2?"primary":""}" data-mode="2" ${ctx.local?"disabled":""}>2人</button></div>${ctx.local?`<p class="note">2人で使うには、アカウントを登録して使います（設定の「アカウントで使う」から）。</p>`:""}
   <div style="margin-top:10px">${(H.mode===1?[0]:[0,1]).map(i=>`<label>${H.mode===1?"呼び名":i===0?"1人目の呼び名":"2人目の呼び名"}<input data-name="${i}" value="${esc(H.members[i].name)}" placeholder="${i===0?"例: りゅう":"例: みき"}"></label>`).join("")}</div>`;
  if(step===1)h=`<h2>2. 食費の予算</h2><p class="muted">ざっくりでOK。あとから設定で変えられます。</p>
   <div class="grid2"><label>月の食費（円）<input inputmode="numeric" id="fd" value="${H.food}"></label><label>月の日用品（円）<input inputmode="numeric" id="gd" value="${H.goods}"></label></div>
   <label style="display:block;margin-top:8px">外で食べる1回の目安（円）<input inputmode="numeric" id="eat" value="${H.eat}"></label>
   <p class="note" id="perday">1日あたり ${yen(H.food/30)} くらいが目安になります。</p>`;
  if(step===2)h=`<h2>3. 支払い日のお知らせ（なくてもOK）</h2><p class="muted">家賃などを入れておくと、支払い日の前日に「あしたは家賃の日」と出ます。いらなければ空のままで。</p>${H.fixed.map((f,i)=>`<div class="grid2" style="margin-bottom:8px"><label>${esc(f.name)}（円）<input inputmode="numeric" data-fa="${i}" value="${f.amount||""}"></label><label>毎月の日<input inputmode="numeric" data-fd="${i}" value="${f.day}"></label></div>`).join("")}
   <p class="note">通知はありません。夕方に開いて「今夜どうする？」を見てください。ホーム画面に追加しておくと開きやすいです。</p>${H.mode===2&&!ctx.local?inviteCard():""}`;
  h+=`<div class="row" style="margin-top:16px">${step>0?`<button id="back">戻る</button>`:""}<button class="primary" id="next" style="flex:1">${step<2?"次へ":"はじめる"}</button></div><p class="note">${step+1} / 3</p>`;
  if(step===0&&H.setup)h+=`<div style="margin-top:40px">${resetCard()}</div>`;
  $("#app").innerHTML=h;
  const grab=()=>{document.querySelectorAll("[data-name]").forEach(i=>H.members[+i.dataset.name].name=i.value.trim());
    document.querySelectorAll("[data-fa]").forEach(i=>H.fixed[+i.dataset.fa].amount=parseInt(i.value)||0);
    document.querySelectorAll("[data-fd]").forEach(i=>H.fixed[+i.dataset.fd].day=Math.min(31,Math.max(1,parseInt(i.value)||1)));
    if($("#fd"))H.food=parseInt($("#fd").value)||H.food;if($("#gd"))H.goods=parseInt($("#gd").value)||H.goods;if($("#eat"))H.eat=parseInt($("#eat").value)||H.eat;};
  document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{grab();H.mode=+b.dataset.mode;if(!H.setup){H.food=H.mode===1?25000:40000;H.eat=H.mode===1?800:1500;H.goods=H.mode===1?3000:5000;}renderSetup(0);});
  if($("#fd"))$("#fd").oninput=()=>{const v=parseInt($("#fd").value)||0;$("#perday").textContent=`1日あたり ${yen(v/30)} くらいが目安になります。`;};
  if($("#logout"))$("#logout").onclick=()=>ctx.signOut();
  bindBackup();
  bindReset();
  bindInvite();
  if($("#back"))$("#back").onclick=()=>{grab();renderSetup(step-1);};
  $("#next").onclick=()=>{grab();if(step<2)return renderSetup(step+1);H.setup=true;save("house");UI.tab="tonight";render();};
}

/* ---------- 起動 ---------- */
let iv=null;
export async function start(opts){
  store=opts.store;ctx={invite:opts.invite||"",signOut:opts.signOut,local:!!opts.local};UI.me=opts.slot;
  const docs=await store.load();for(const k of DOCS)if(docs[k]&&Object.keys(docs[k]).length)S[k]=docs[k];
  if(ctx.local&&S.house.mode!==1){S.house.mode=1;if(!S.house.setup){S.house.food=25000;S.house.eat=800;S.house.goods=3000;}}
  if(S.house.mode===1)UI.me=0;
  render();
  store.subscribe((k,v)=>{if(DOCS.includes(k)&&v){S[k]=v;if(!$("#sheet").innerHTML)render();}});
  iv=setInterval(()=>{if(S.house.setup&&UI.tab==="tonight"&&!$("#sheet").innerHTML)render();},60000);
  return ()=>{clearInterval(iv);store.unsubscribe&&store.unsubscribe();};
}
