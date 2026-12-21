/* LUKE demo interactive layer: nav tabs + working widgets (sample data only) */
(function(){
"use strict";
var C=window.DEMO_CFG||{};
var yen=function(n){return "¥"+Number(n).toLocaleString("ja-JP")};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var css=[
".dm-nav{position:fixed;left:0;right:0;bottom:0;z-index:200;display:flex;align-items:center;gap:10px;background:rgba(17,17,20,.94);color:#fff;padding:12px 18px;font:16px/1.4 'Noto Sans CJK JP',sans-serif;box-shadow:0 -4px 24px rgba(0,0,0,.35)}",
".dm-nav a{color:#fff;text-decoration:none;padding:9px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.35);white-space:nowrap;cursor:pointer}",
".dm-nav a:hover{background:rgba(255,255,255,.16)}",
".dm-nav a.on{background:#fff;color:#111;font-weight:700;border-color:#fff}",
".dm-nav .sp{flex:1}",
".dm-open{background:#06c755!important;border-color:#06c755!important;font-weight:700}",
".dm-title{font-size:14px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:340px}",
".dm-drawer{position:fixed;top:0;right:0;bottom:64px;width:560px;max-width:92vw;z-index:190;background:#fff;color:#1c2430;font:17px/1.6 'Noto Sans CJK JP',sans-serif;box-shadow:-12px 0 40px rgba(0,0,0,.35);transform:translateX(105%);transition:transform .28s ease;display:flex;flex-direction:column}",
".dm-drawer.open{transform:none}",
".dm-head{padding:22px 26px 14px;border-bottom:1px solid #e6e9ee;display:flex;justify-content:space-between;align-items:flex-start;gap:12px}",
".dm-head h2{font-size:24px;margin:0}",
".dm-head p{margin:4px 0 0;color:#667;font-size:14px}",
".dm-x{border:0;background:#eef1f5;width:38px;height:38px;border-radius:50%;font-size:19px;cursor:pointer;flex:none}",
".dm-body{padding:20px 26px 30px;overflow-y:auto}",
".dm-body h3{font-size:16px;margin:20px 0 10px;color:#445}",
".dm-body h3:first-child{margin-top:0}",
".dm-chips{display:flex;flex-wrap:wrap;gap:9px}",
".dm-chip{border:1.5px solid #ccd4df;background:#fff;border-radius:999px;padding:9px 16px;font-size:16px;cursor:pointer}",
".dm-chip.on{background:#16233f;color:#fff;border-color:#16233f;font-weight:700}",
".dm-chip:disabled{opacity:.35;cursor:not-allowed;text-decoration:line-through}",
".dm-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 14px;border:1px solid #e6e9ee;border-radius:12px;margin-bottom:10px;background:#fbfcfe}",
".dm-row small{display:block;color:#778;font-size:13px}",
".dm-row .pr{font-weight:700;white-space:nowrap}",
".dm-add{border:0;background:#2563eb;color:#fff;border-radius:9px;padding:9px 15px;font-size:15px;cursor:pointer;white-space:nowrap}",
".dm-add.added{background:#16a34a}",
".dm-qty{display:flex;align-items:center;gap:10px}",
".dm-qty button{width:34px;height:34px;border-radius:50%;border:1.5px solid #ccd4df;background:#fff;font-size:18px;cursor:pointer}",
".dm-total{display:flex;justify-content:space-between;font-size:21px;font-weight:800;border-top:2px solid #16233f;padding-top:14px;margin-top:16px}",
".dm-btn{display:block;width:100%;border:0;background:#06c755;color:#fff;font-size:19px;font-weight:700;padding:16px;border-radius:12px;cursor:pointer;margin-top:18px}",
".dm-btn:disabled{background:#b9c2cc;cursor:not-allowed}",
".dm-in{width:100%;box-sizing:border-box;border:1.5px solid #ccd4df;border-radius:10px;padding:12px 14px;font-size:17px;margin-bottom:12px;background:#fff;color:#1c2430}",
"select.dm-in{appearance:auto}",
".dm-done{background:#ecfdf3;border:1.5px solid #16a34a;border-radius:14px;padding:20px;margin-top:18px}",
".dm-done b{font-size:20px;color:#15803d}",
".dm-err{color:#dc2626;font-size:14px;min-height:20px}",
".dm-faq{border:1px solid #e6e9ee;border-radius:12px;margin-bottom:10px;overflow:hidden}",
".dm-faq button{width:100%;text-align:left;border:0;background:#fbfcfe;padding:15px 16px;font-size:17px;font-weight:700;cursor:pointer;color:#1c2430}",
".dm-faq div{display:none;padding:0 16px 15px;color:#445}",
".dm-faq.open div{display:block}",
".dm-chat{display:flex;flex-direction:column;gap:10px;margin-bottom:14px}",
".dm-msg{max-width:85%;padding:11px 15px;border-radius:16px;background:#eef2f7;align-self:flex-start}",
".dm-msg.me{background:#06c755;color:#fff;align-self:flex-end}",
".dm-bar{height:14px;background:#e6e9ee;border-radius:99px;overflow:hidden;margin:8px 0 4px}",
".dm-bar i{display:block;height:100%;background:#2563eb;border-radius:99px;transition:width .3s}",
".dm-check{display:flex;gap:12px;align-items:flex-start;padding:13px 14px;border:1px solid #e6e9ee;border-radius:12px;margin-bottom:10px;cursor:pointer;background:#fbfcfe}",
".dm-check input{width:22px;height:22px;margin-top:2px;accent-color:#16a34a}",
".dm-check.done span{text-decoration:line-through;color:#889}",
".dm-status{border:0;border-radius:999px;padding:7px 14px;font-size:14px;font-weight:700;cursor:pointer;background:#fef3c7;color:#92400e;white-space:nowrap}",
".dm-status.s2{background:#dbeafe;color:#1d4ed8}.dm-status.s3{background:#dcfce7;color:#15803d}",
".dm-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}",
".dm-cell{border:1.5px solid #ccd4df;border-radius:10px;padding:12px 4px;text-align:center;cursor:pointer;background:#fff;font-size:15px}",
".dm-cell.on{background:#2563eb;color:#fff;border-color:#2563eb;font-weight:700}",
".dm-cell small{display:block;font-size:12px;opacity:.75}",
".dm-toast{position:fixed;left:50%;bottom:92px;transform:translateX(-50%) translateY(20px);z-index:300;background:#111;color:#fff;padding:14px 24px;border-radius:999px;font:16px sans-serif;opacity:0;pointer-events:none;transition:.25s}",
".dm-toast.show{opacity:1;transform:translateX(-50%)}",
"input[type=range].dm-in{padding:0;border:0;accent-color:#2563eb}",
".dm-big{font-size:38px;font-weight:800;color:#16233f}"
].join("\n");
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ---- nav ---- */
var nav=document.createElement("div");nav.className="dm-nav";
var tabs=(C.tabs||[]).map(function(t,i){
  return '<a href="'+esc(t[1])+'" class="'+(i===C.current?"on":"")+'">'+esc(t[0])+"</a>";
}).join("");
nav.innerHTML='<a href="../index.html">← 作品一覧</a><span class="dm-title">'+esc(C.work||"")+'</span>'+tabs+
 '<span class="sp"></span><a class="dm-open" id="dmOpen">▶ 実際に触ってみる</a>';
document.documentElement.appendChild(nav);
var toast=document.createElement("div");toast.className="dm-toast";document.documentElement.appendChild(toast);
var toastT;
function showToast(m){toast.textContent=m;toast.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){toast.classList.remove("show")},2600)}

/* ---- drawer ---- */
var dr=document.createElement("div");dr.className="dm-drawer";dr.id="dmDrawer";
dr.innerHTML='<div class="dm-head"><div><h2>'+esc(C.head||"デモ操作")+'</h2><p>'+esc(C.sub||"サンプルデータで実際に動きます。送信・保存はされません。")+'</p></div><button class="dm-x" id="dmClose">×</button></div><div class="dm-body" id="dmBody"></div>';
document.documentElement.appendChild(dr);
function openDr(){dr.classList.add("open")}
function closeDr(){dr.classList.remove("open")}
document.getElementById("dmOpen").addEventListener("click",openDr);
document.getElementById("dmClose").addEventListener("click",closeDr);
var B=document.getElementById("dmBody");
function doneBox(title,lines){
  return '<div class="dm-done"><b>✓ '+esc(title)+'</b><br>'+lines.map(esc).join("<br>")+'<br><small>※デモのため実際の送信・保存はされていません</small></div>';
}
function chips(id,items,sel){
  return '<div class="dm-chips" id="'+id+'">'+items.map(function(x,i){
    var dis=x[1]?" disabled":"";
    return '<button type="button" class="dm-chip'+(i===sel?" on":"")+'" data-v="'+esc(x[0])+'"'+dis+">"+esc(x[0])+"</button>";
  }).join("")+"</div>";
}
function chipWire(id,cb){
  var el=document.getElementById(id);if(!el)return;
  el.addEventListener("click",function(e){
    var b=e.target.closest(".dm-chip");if(!b||b.disabled)return;
    el.querySelectorAll(".dm-chip").forEach(function(x){x.classList.remove("on")});
    b.classList.add("on");cb&&cb(b.dataset.v);
  });
}
function chipVal(id){var el=document.querySelector("#"+id+" .dm-chip.on");return el?el.dataset.v:""}

/* ---- widgets ---- */
var W={};
W.booking=function(){
  var menus=C.items||[["カット",5500],["カラー",8800],["トリートメント",4400]];
  B.innerHTML="<h3>1. メニューを選ぶ</h3>"+chips("bkMenu",menus.map(function(m){return[m[0]+" "+yen(m[1])]}),0)+
   "<h3>2. 日時を選ぶ（×は満席）</h3>"+chips("bkDay",[["今日"],["明日"],["明後日"]],1)+
   '<div style="height:10px"></div>'+chips("bkTime",[["10:00"],["11:30",1],["13:00"],["15:00"],["17:30"],["19:00",1]],2)+
   '<h3>3. お名前</h3><input class="dm-in" id="bkName" placeholder="例：山田 花子">'+
   '<div class="dm-err" id="bkErr"></div><button class="dm-btn" id="bkGo">この内容で予約する</button><div id="bkOut"></div>';
  chipWire("bkMenu");chipWire("bkDay");chipWire("bkTime");
  document.getElementById("bkGo").addEventListener("click",function(){
    var n=document.getElementById("bkName").value.trim();
    if(!n){document.getElementById("bkErr").textContent="お名前を入力してください";return}
    document.getElementById("bkErr").textContent="";
    document.getElementById("bkOut").innerHTML=doneBox("予約を受け付けました",
      [n+" 様",chipVal("bkMenu"),chipVal("bkDay")+" "+chipVal("bkTime")+"〜","前日にリマインドをお送りします"]);
    showToast("予約完了（デモ）");
  });
};
W.menu=function(){
  var items=C.items||[];
  var cats=["すべて"];items.forEach(function(i){if(cats.indexOf(i[2])<0)cats.push(i[2])});
  var picked={};
  B.innerHTML="<h3>カテゴリで絞り込み</h3>"+chips("mnCat",cats.map(function(c){return[c]}),0)+
   '<h3>メニュー（タップで追加）</h3><div id="mnList"></div>'+
   '<div class="dm-total"><span>合計</span><span id="mnTotal">¥0</span></div>'+
   '<button class="dm-btn" id="mnGo" disabled>選択内容で申し込む</button><div id="mnOut"></div>';
  function render(cat){
    document.getElementById("mnList").innerHTML=items.map(function(it,i){
      if(cat!=="すべて"&&it[2]!==cat)return"";
      return '<div class="dm-row"><div>'+esc(it[0])+"<small>"+esc(it[2])+(it[3]?" ／ "+esc(it[3]):"")+'</small></div><span class="pr">'+yen(it[1])+'</span><button class="dm-add'+(picked[i]?" added":"")+'" data-i="'+i+'">'+(picked[i]?"追加済み ✓":"追加")+"</button></div>";
    }).join("")||"<p>該当なし</p>";
  }
  function total(){
    var t=0,n=0;Object.keys(picked).forEach(function(i){if(picked[i]){t+=items[i][1];n++}});
    document.getElementById("mnTotal").textContent=yen(t);
    document.getElementById("mnGo").disabled=!n;
    return[t,n];
  }
  render("すべて");
  chipWire("mnCat",render);
  document.getElementById("mnList").addEventListener("click",function(e){
    var b=e.target.closest(".dm-add");if(!b)return;
    var i=b.dataset.i;picked[i]=!picked[i];
    b.classList.toggle("added",picked[i]);b.textContent=picked[i]?"追加済み ✓":"追加";total();
  });
  document.getElementById("mnGo").addEventListener("click",function(){
    var r=total(),names=Object.keys(picked).filter(function(i){return picked[i]}).map(function(i){return items[i][0]});
    document.getElementById("mnOut").innerHTML=doneBox("お申し込みを受け付けました",[names.join("、"),"合計 "+yen(r[0])]);
    showToast("申込完了（デモ）");
  });
};
W.cart=function(){
  var items=(C.items||[]).map(function(i){return{name:i[0],price:i[1],cat:i[2]||"",qty:0}});
  if(items[0])items[0].qty=1;
  B.innerHTML='<h3>商品（数量を変更できます）</h3><div id="ctList"></div>'+
   '<div class="dm-total"><span>合計（税込）</span><span id="ctTotal"></span></div>'+
   '<p style="color:#778;font-size:14px">送料：¥5,000以上で無料（現在 <span id="ctShip"></span>）</p>'+
   '<button class="dm-btn" id="ctGo">注文を確定する</button><div id="ctOut"></div>';
  function render(){
    document.getElementById("ctList").innerHTML=items.map(function(it,i){
      return '<div class="dm-row"><div>'+esc(it.name)+"<small>"+esc(it.cat)+'</small></div><span class="pr">'+yen(it.price)+'</span><span class="dm-qty"><button data-i="'+i+'" data-d="-1">−</button><b>'+it.qty+'</b><button data-i="'+i+'" data-d="1">＋</button></span></div>';
    }).join("");
    var t=items.reduce(function(s,i){return s+i.price*i.qty},0);
    var ship=t===0?0:(t>=5000?0:550);
    document.getElementById("ctTotal").textContent=yen(t+ship);
    document.getElementById("ctShip").textContent=t===0?"—":(ship===0?"無料":yen(ship));
    document.getElementById("ctGo").disabled=t===0;
  }
  render();
  document.getElementById("ctList").addEventListener("click",function(e){
    var b=e.target.closest("button[data-i]");if(!b)return;
    var it=items[b.dataset.i];it.qty=Math.max(0,Math.min(9,it.qty+Number(b.dataset.d)));render();
  });
  document.getElementById("ctGo").addEventListener("click",function(){
    var lines=items.filter(function(i){return i.qty}).map(function(i){return i.name+" × "+i.qty});
    document.getElementById("ctOut").innerHTML=doneBox("ご注文ありがとうございました",lines.concat(["注文番号 #SAMPLE-10483","発送通知をメールでお送りします"]));
    showToast("注文完了（デモ）");
  });
};
W.faq=function(){
  var faqs=C.faq||[];
  B.innerHTML="<h3>よくある質問（タップで開閉）</h3>"+faqs.map(function(f){
    return '<div class="dm-faq"><button type="button">Q. '+esc(f[0])+"</button><div>"+esc(f[1])+"</div></div>";
  }).join("")+
  '<h3>無料相談の申込</h3><input class="dm-in" id="fqName" placeholder="お名前">'+
  '<input class="dm-in" id="fqTel" placeholder="電話番号（例：090-0000-0000）">'+
  '<div class="dm-err" id="fqErr"></div><button class="dm-btn" id="fqGo">相談を申し込む</button><div id="fqOut"></div>';
  B.querySelectorAll(".dm-faq button").forEach(function(b){
    b.addEventListener("click",function(){b.parentElement.classList.toggle("open")});
  });
  document.getElementById("fqGo").addEventListener("click",function(){
    var n=document.getElementById("fqName").value.trim(),t=document.getElementById("fqTel").value.trim();
    if(!n||t.replace(/[^0-9]/g,"").length<10){document.getElementById("fqErr").textContent="お名前と電話番号（10桁以上）を入力してください";return}
    document.getElementById("fqErr").textContent="";
    document.getElementById("fqOut").innerHTML=doneBox("お申し込みを受け付けました",[n+" 様","担当者より折り返しご連絡します"]);
    showToast("申込完了（デモ）");
  });
};
W.form=function(){
  var opts=C.items||[["まずは相談したい",0],["見積もりがほしい",0]];
  B.innerHTML='<h3>ご希望の内容</h3><select class="dm-in" id="fmSel">'+opts.map(function(o,i){
    return '<option value="'+i+'">'+esc(o[0])+(o[1]?"（"+yen(o[1])+"〜）":"")+"</option>"}).join("")+"</select>"+
   '<div id="fmFee" style="font-weight:700;margin-bottom:12px"></div>'+
   '<input class="dm-in" id="fmName" placeholder="お名前">'+
   '<input class="dm-in" id="fmMail" placeholder="メールアドレス">'+
   '<textarea class="dm-in" id="fmMsg" rows="3" placeholder="ご相談内容（任意）"></textarea>'+
   '<div class="dm-err" id="fmErr"></div><button class="dm-btn" id="fmGo">送信する</button><div id="fmOut"></div>';
  function fee(){
    var o=opts[document.getElementById("fmSel").value];
    document.getElementById("fmFee").textContent=o[1]?"目安料金："+yen(o[1])+"〜（初回相談は無料）":"初回相談は無料です";
  }
  fee();document.getElementById("fmSel").addEventListener("change",fee);
  document.getElementById("fmGo").addEventListener("click",function(){
    var n=document.getElementById("fmName").value.trim(),m=document.getElementById("fmMail").value.trim();
    if(!n||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){document.getElementById("fmErr").textContent="お名前と正しいメールアドレスを入力してください";return}
    document.getElementById("fmErr").textContent="";
    var o=opts[document.getElementById("fmSel").value];
    document.getElementById("fmOut").innerHTML=doneBox("送信しました",[n+" 様",o[0],"確認メールを "+m+" へお送りしました"]);
    showToast("送信完了（デモ）");
  });
};
W.chat=function(){
  var qa=C.qa||[["料金を教えて","料金は内容により異なります。まずは無料相談でお見積もりします。"],["納期は？","標準で2〜4週間です。お急ぎの場合はご相談ください。"],["対応エリアは？","全国オンライン対応です。"]];
  B.innerHTML='<div class="dm-chat" id="chLog"><div class="dm-msg">こんにちは。ご質問をどうぞ。下のボタンからも選べます。</div></div>'+
   chips("chQ",qa.map(function(q){return[q[0]]}),-1)+
   '<div style="display:flex;gap:9px;margin-top:16px"><input class="dm-in" id="chIn" placeholder="質問を入力" style="margin:0"><button class="dm-add" id="chGo" style="flex:none">送信</button></div>';
  var log=document.getElementById("chLog");
  function add(text,me){
    var d=document.createElement("div");d.className="dm-msg"+(me?" me":"");d.textContent=text;log.appendChild(d);
    B.scrollTop=B.scrollHeight;
  }
  function ask(q){
    add(q,true);
    var hit=qa.filter(function(x){return q.indexOf(x[0].replace(/[？?]/g,""))>=0||x[0]===q})[0];
    var ans=hit?hit[1]:(/料金|値段|費用/.test(q)?qa[0][1]:/納期|期間|いつ/.test(q)?qa[1][1]:"ありがとうございます。担当者が確認してご回答します。お急ぎの場合はお電話ください。");
    setTimeout(function(){add(ans)},450);
  }
  document.getElementById("chQ").addEventListener("click",function(e){
    var b=e.target.closest(".dm-chip");if(b)ask(b.dataset.v);
  });
  function send(){var v=document.getElementById("chIn").value.trim();if(!v)return;document.getElementById("chIn").value="";ask(v)}
  document.getElementById("chGo").addEventListener("click",send);
  document.getElementById("chIn").addEventListener("keydown",function(e){if(e.key==="Enter")send()});
};
W.table=function(){
  var rows=(C.rows||[]).map(function(r){return{name:r[0],sub:r[1]||"",amount:r[2]||0,status:r[3]||0}});
  var statuses=C.statuses||["未対応","対応中","完了"];
  B.innerHTML='<input class="dm-in" id="tbQ" placeholder="キーワードで検索">'+
   chips("tbF",[["すべて"]].concat(statuses.map(function(s){return[s]})),0)+
   '<p style="color:#667;font-size:14px;margin:12px 0">状態ボタンを押すと次の状態へ進みます</p><div id="tbList"></div>'+
   '<div class="dm-total"><span id="tbCount"></span><span id="tbSum"></span></div>';
  var filter="すべて";
  function render(){
    var q=document.getElementById("tbQ").value.trim();
    var shown=rows.filter(function(r){
      return (filter==="すべて"||statuses[r.status]===filter)&&(!q||(r.name+r.sub).indexOf(q)>=0);
    });
    document.getElementById("tbList").innerHTML=shown.map(function(r){
      var i=rows.indexOf(r);
      return '<div class="dm-row"><div>'+esc(r.name)+"<small>"+esc(r.sub)+'</small></div>'+
       (r.amount?'<span class="pr">'+yen(r.amount)+"</span>":"")+
       '<button class="dm-status s'+(r.status+1)+'" data-i="'+i+'">'+esc(statuses[r.status])+" →</button></div>";
    }).join("")||"<p>該当するデータがありません</p>";
    document.getElementById("tbCount").textContent="表示 "+shown.length+"件";
    var sum=shown.reduce(function(s,r){return s+r.amount},0);
    document.getElementById("tbSum").textContent=sum?yen(sum):"";
  }
  render();
  document.getElementById("tbQ").addEventListener("input",render);
  chipWire("tbF",function(v){filter=v;render()});
  document.getElementById("tbList").addEventListener("click",function(e){
    var b=e.target.closest(".dm-status");if(!b)return;
    var r=rows[b.dataset.i];r.status=(r.status+1)%statuses.length;render();
    showToast(r.name+"："+statuses[r.status]+"に更新（デモ）");
  });
};
W.checklist=function(){
  var items=(C.items||[]).map(function(i){return{label:i[0],sub:i[1]||"",done:!!i[2]}});
  B.innerHTML='<div class="dm-big" id="ckPct"></div><div class="dm-bar"><i id="ckBar"></i></div><p id="ckCnt" style="color:#667"></p>'+
   '<div id="ckList"></div>'+
   '<div style="display:flex;gap:9px;margin-top:6px"><input class="dm-in" id="ckIn" placeholder="項目を追加" style="margin:0"><button class="dm-add" id="ckAdd" style="flex:none">追加</button></div><div id="ckOut"></div>';
  function render(){
    document.getElementById("ckList").innerHTML=items.map(function(it,i){
      return '<label class="dm-check'+(it.done?" done":"")+'"><input type="checkbox" data-i="'+i+'"'+(it.done?" checked":"")+'><span>'+esc(it.label)+(it.sub?"<small style='display:block;color:#889'>"+esc(it.sub)+"</small>":"")+"</span></label>";
    }).join("");
    var d=items.filter(function(i){return i.done}).length;
    var pct=items.length?Math.round(d/items.length*100):0;
    document.getElementById("ckPct").textContent=pct+"%";
    document.getElementById("ckBar").style.width=pct+"%";
    document.getElementById("ckCnt").textContent=d+" / "+items.length+" 件完了";
    document.getElementById("ckOut").innerHTML=(items.length&&d===items.length)?doneBox("すべて完了しました",["お疲れさまでした"]):"";
  }
  render();
  document.getElementById("ckList").addEventListener("change",function(e){
    var c=e.target.closest("input[type=checkbox]");if(!c)return;
    items[c.dataset.i].done=c.checked;render();
  });
  function add(){
    var v=document.getElementById("ckIn").value.trim();if(!v)return;
    items.push({label:v,sub:"",done:false});document.getElementById("ckIn").value="";render();
  }
  document.getElementById("ckAdd").addEventListener("click",add);
  document.getElementById("ckIn").addEventListener("keydown",function(e){if(e.key==="Enter")add()});
};
W.calc=function(){
  var a=C.calc||{label:"1日あたりの手作業時間",unit:"時間",min:1,max:20,val:6,label2:"対象人数",unit2:"人",min2:1,max2:50,val2:10,rate:2000,cut:0.6};
  B.innerHTML="<h3>"+esc(a.label)+"：<b id='clV1'></b>"+esc(a.unit)+"</h3>"+
   '<input type="range" class="dm-in" id="clR1" min="'+a.min+'" max="'+a.max+'" value="'+a.val+'">'+
   "<h3>"+esc(a.label2)+"：<b id='clV2'></b>"+esc(a.unit2)+"</h3>"+
   '<input type="range" class="dm-in" id="clR2" min="'+a.min2+'" max="'+a.max2+'" value="'+a.val2+'">'+
   '<div class="dm-row"><div>月間の削減時間（自動化率'+Math.round(a.cut*100)+'%想定）</div><span class="pr" id="clHours"></span></div>'+
   '<div class="dm-row"><div>月間の削減コスト目安</div><span class="pr" id="clCost"></span></div>'+
   '<div class="dm-row"><div>年間の削減コスト目安</div><span class="pr" id="clYear"></span></div>'+
   '<button class="dm-btn" id="clGo">この条件で相談する</button><div id="clOut"></div>';
  function render(){
    var v1=Number(document.getElementById("clR1").value),v2=Number(document.getElementById("clR2").value);
    document.getElementById("clV1").textContent=v1;document.getElementById("clV2").textContent=v2;
    var hours=v1*v2*20*a.cut, cost=hours*a.rate;
    document.getElementById("clHours").textContent=Math.round(hours)+"時間";
    document.getElementById("clCost").textContent=yen(Math.round(cost));
    document.getElementById("clYear").textContent=yen(Math.round(cost*12));
    return[cost,hours];
  }
  render();
  document.getElementById("clR1").addEventListener("input",render);
  document.getElementById("clR2").addEventListener("input",render);
  document.getElementById("clGo").addEventListener("click",function(){
    var r=render();
    document.getElementById("clOut").innerHTML=doneBox("ご相談を受け付けました",["月間 約"+Math.round(r[1])+"時間／"+yen(Math.round(r[0]))+" の削減見込みで試算しました"]);
  });
};
W.features=function(){
  var feats=C.items||[];
  var sel={};
  B.innerHTML="<h3>必要な機能を選ぶ（見積もりが変わります）</h3><div id='ftList'>"+
   feats.map(function(f,i){
     return '<label class="dm-check"><input type="checkbox" data-i="'+i+'"'+(i<2?" checked":"")+'><span>'+esc(f[0])+"<small style='display:block;color:#889'>"+esc(f[2]||"")+"</small></span><span class='pr' style='margin-left:auto'>"+yen(f[1])+"〜</span></label>";
   }).join("")+"</div>"+
   '<div class="dm-total"><span>概算見積もり</span><span id="ftTotal"></span></div>'+
   '<p style="color:#778;font-size:14px" id="ftPeriod"></p>'+
   '<button class="dm-btn" id="ftGo">この構成で相談する</button><div id="ftOut"></div>';
  function render(){
    var t=0,n=0;
    B.querySelectorAll("#ftList input").forEach(function(c){
      sel[c.dataset.i]=c.checked;
      if(c.checked){t+=feats[c.dataset.i][1];n++}
      c.closest(".dm-check").classList.toggle("done",false);
    });
    document.getElementById("ftTotal").textContent=yen(t)+"〜";
    document.getElementById("ftPeriod").textContent=n?"選択 "+n+"機能／制作期間目安 "+(2+n)+"週間〜":"機能を選択してください";
    document.getElementById("ftGo").disabled=!n;
    return[t,n];
  }
  render();
  document.getElementById("ftList").addEventListener("change",render);
  document.getElementById("ftGo").addEventListener("click",function(){
    var r=render();
    var names=feats.filter(function(f,i){return sel[i]}).map(function(f){return f[0]});
    document.getElementById("ftOut").innerHTML=doneBox("ご相談を受け付けました",[names.join("、"),"概算 "+yen(r[0])+"〜"]);
  });
};
W.steps=function(){
  var steps=C.steps||[["友だち追加","リッチメニューから空き状況を確認"],["メニューを選ぶ","所要時間と料金が事前に分かります"],["日時を選ぶ","空き枠だけが表示されます"],["予約完了","前日にリマインドが届きます"]];
  var cur=0;
  B.innerHTML='<div id="stBox"></div><div class="dm-bar"><i id="stBar"></i></div>'+
   '<div style="display:flex;gap:10px;margin-top:16px"><button class="dm-chip" id="stPrev">← 前へ</button><button class="dm-btn" id="stNext" style="margin:0">次へ →</button></div><div id="stOut"></div>';
  function render(){
    document.getElementById("stBox").innerHTML='<p style="color:#889">STEP '+(cur+1)+" / "+steps.length+'</p><div class="dm-big" style="font-size:30px">'+esc(steps[cur][0])+'</div><p>'+esc(steps[cur][1])+"</p>";
    document.getElementById("stBar").style.width=((cur+1)/steps.length*100)+"%";
    document.getElementById("stPrev").disabled=cur===0;
    document.getElementById("stNext").textContent=cur===steps.length-1?"完了する":"次へ →";
  }
  render();
  document.getElementById("stPrev").addEventListener("click",function(){if(cur>0){cur--;render()}});
  document.getElementById("stNext").addEventListener("click",function(){
    if(cur<steps.length-1){cur++;render()}
    else{document.getElementById("stOut").innerHTML=doneBox("最後まで確認できました",["この流れをLINE公式アカウントに実装できます"])}
  });
};
W.attendance=function(){
  var logs=[["田中 美咲","09:02 出勤"],["佐藤 健","09:15 出勤（遅刻アラート）"]];
  B.innerHTML='<h3>打刻（あなたの名前で試せます）</h3><input class="dm-in" id="atName" placeholder="名前" value="松田 玲音">'+
   '<div style="display:flex;gap:10px"><button class="dm-btn" id="atIn" style="margin:0">出勤</button><button class="dm-btn" id="atOut" style="margin:0;background:#16233f">退勤</button></div>'+
   '<h3>本日の打刻一覧</h3><div id="atList"></div>'+
   '<div class="dm-total"><span>出勤者数</span><span id="atCnt"></span></div>';
  function render(){
    document.getElementById("atList").innerHTML=logs.map(function(l){
      return '<div class="dm-row"><div>'+esc(l[0])+'</div><span class="pr">'+esc(l[1])+"</span></div>";
    }).join("");
    document.getElementById("atCnt").textContent=logs.filter(function(l){return l[1].indexOf("出勤")>=0}).length+"人";
  }
  render();
  function punch(kind){
    var n=document.getElementById("atName").value.trim()||"ゲスト";
    var d=new Date(),hh=("0"+d.getHours()).slice(-2),mm=("0"+d.getMinutes()).slice(-2);
    logs.unshift([n,hh+":"+mm+" "+kind]);render();showToast(kind+"を記録しました（デモ）");
  }
  document.getElementById("atIn").addEventListener("click",function(){punch("出勤")});
  document.getElementById("atOut").addEventListener("click",function(){punch("退勤")});
};
W.shift=function(){
  var staff=C.staff||["田中","佐藤","鈴木","高橋","伊藤"];
  var days=["月","火","水","木","金"];
  var on={};
  staff.forEach(function(s,i){days.forEach(function(d,j){on[i+"-"+j]=(i+j)%3!==0})});
  B.innerHTML='<p style="color:#667">セルをタップして出勤／休みを切り替えます。1日3人未満は不足アラートが出ます。</p><div id="shBox"></div><div id="shOut" style="margin-top:14px"></div>';
  function render(){
    var html='<div class="dm-grid" style="margin-bottom:8px"><div></div>'+days.map(function(d){return '<div style="text-align:center;font-weight:700">'+d+"</div>"}).join("")+"</div>";
    staff.forEach(function(s,i){
      html+='<div class="dm-grid" style="margin-bottom:8px"><div style="align-self:center;font-weight:700">'+esc(s)+"</div>"+
       days.map(function(d,j){
         var v=on[i+"-"+j];
         return '<button type="button" class="dm-cell'+(v?" on":"")+'" data-k="'+i+"-"+j+'">'+(v?"出勤":"休み")+"<small>"+(v?"9-18":"—")+"</small></button>";
       }).join("")+"</div>";
    });
    document.getElementById("shBox").innerHTML=html;
    var lack=days.map(function(d,j){
      var n=staff.filter(function(s,i){return on[i+"-"+j]}).length;
      return n<3?d+"曜（"+n+"人）":null;
    }).filter(Boolean);
    document.getElementById("shOut").innerHTML=lack.length?
      '<div class="dm-done" style="background:#fef2f2;border-color:#dc2626"><b style="color:#dc2626">⚠ 人員不足</b><br>'+esc(lack.join("、"))+" が3人未満です</div>":
      doneBox("全日3人以上を確保できています",["不足アラートはありません"]);
  }
  render();
  document.getElementById("shBox").addEventListener("click",function(e){
    var b=e.target.closest(".dm-cell");if(!b)return;
    on[b.dataset.k]=!on[b.dataset.k];render();
  });
};
W.report=function(){
  var logs=(C.rows||[]).map(function(r){return[r[0],r[1]]});
  B.innerHTML='<h3>日報を入力</h3><input class="dm-in" id="rpSite" placeholder="現場名" value="A現場">'+
   chips("rpProg",[["進捗 25%"],["進捗 50%"],["進捗 75%"],["完了"]],1)+
   '<textarea class="dm-in" id="rpMsg" rows="3" placeholder="作業内容・連絡事項" style="margin-top:12px"></textarea>'+
   '<label class="dm-check"><input type="checkbox" id="rpPhoto"><span>写真を添付する（デモ）</span></label>'+
   '<button class="dm-btn" id="rpGo">報告を送信</button>'+
   '<h3>送信済みの報告</h3><div id="rpList"></div>';
  chipWire("rpProg");
  function render(){
    document.getElementById("rpList").innerHTML=logs.map(function(l){
      return '<div class="dm-row"><div>'+esc(l[0])+"<small>"+esc(l[1])+"</small></div></div>";
    }).join("");
  }
  render();
  document.getElementById("rpGo").addEventListener("click",function(){
    var site=document.getElementById("rpSite").value.trim()||"現場";
    var msg=document.getElementById("rpMsg").value.trim();
    logs.unshift([site+"／"+chipVal("rpProg")+(document.getElementById("rpPhoto").checked?"／写真あり":""),msg||"（連絡事項なし）"]);
    document.getElementById("rpMsg").value="";render();
    showToast("報告を送信しました（デモ）");
  });
};
W.meal=function(){
  var meals=C.items||[];
  var picked={};
  B.innerHTML="<h3>今週の献立を選ぶ</h3><div id='mlList'>"+meals.map(function(m,i){
    return '<label class="dm-check"><input type="checkbox" data-i="'+i+'"><span>'+esc(m[0])+"<small style='display:block;color:#889'>"+esc(m[2]||"")+"</small></span></label>";
  }).join("")+'</div><button class="dm-btn" id="mlGo" disabled>買い物リストを作る</button><div id="mlOut"></div>';
  document.getElementById("mlList").addEventListener("change",function(e){
    var c=e.target.closest("input");if(!c)return;picked[c.dataset.i]=c.checked;
    document.getElementById("mlGo").disabled=!Object.keys(picked).some(function(i){return picked[i]});
  });
  document.getElementById("mlGo").addEventListener("click",function(){
    var ings=[];
    meals.forEach(function(m,i){if(picked[i])(m[3]||[]).forEach(function(x){if(ings.indexOf(x)<0)ings.push(x)})});
    document.getElementById("mlOut").innerHTML=doneBox("買い物リストを作成しました",ings.map(function(x){return "・"+x}));
  });
};

(W[C.type]||W.form)();

/* ---- make in-page pseudo buttons & table rows respond ---- */
var cta=/予約する|申し込|申込|相談する|購入|注文|問い合わせ|お問い合わせ|LINEで|友だち追加|応募|送信|登録|始める|体験/;
document.querySelectorAll("body *").forEach(function(el){
  if(el.closest(".dm-nav,.dm-drawer"))return;
  if(el.children.length===0&&cta.test(el.textContent||"")&&(el.textContent||"").trim().length<=24){
    var target=el;
    for(var i=0;i<3&&target.parentElement;i++){
      var p=target.parentElement;
      if(p.children.length<=2&&(p.textContent||"").trim().length<=30)target=p;else break;
    }
    target.style.cursor="pointer";target.title="タップでデモ操作が開きます";
    target.addEventListener("click",function(e){e.preventDefault();openDr()});
  }
});
var statusWords=["発送待ち","発送済み","入金確認中","未対応","対応中","完了","確認中","承認済み"];
document.querySelectorAll("tr").forEach(function(tr){
  var cells=tr.querySelectorAll("td");
  cells.forEach(function(td){
    if(statusWords.indexOf(td.textContent.trim())>=0){
      td.style.cursor="pointer";td.title="クリックで状態が変わります";
      td.addEventListener("click",function(){
        var cur=statusWords.indexOf(td.textContent.trim());
        td.textContent=statusWords[(cur+1)%statusWords.length];
        showToast("状態を「"+td.textContent+"」に更新（デモ）");
      });
    }
  });
});
if(location.hash==="#demo")openDr();
})();
