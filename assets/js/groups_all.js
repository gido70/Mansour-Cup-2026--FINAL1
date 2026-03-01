(function(){
  // ضمان وجود الكائن العام
  const CupApp = window.CupApp = window.CupApp || {};

  function qs(id){ return document.getElementById(id); }

  function showError(msg){
    const el = qs("loadError");
    if(!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function hideError(){
    const el = qs("loadError");
    if(!el) return;
    el.textContent = "";
    el.classList.add("hidden");
  }

  function fillGroupTable(groupCode, rows){
    const card = qs("grp_"+groupCode);
    if(!card) return;
    const tbody = card.querySelector("tbody");
    if(!tbody) return;
    tbody.innerHTML = "";

    // عدّاد أعلى البطاقة
    const badge = card.querySelector(".badge");
    if(badge) badge.textContent = String(rows.length || 0);

    rows.forEach(r=>{
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${r.rank ?? ""}</td>
        <td>${r.team ?? ""}</td>
        <td>${r.played ?? 0}</td>
        <td>${r.win ?? 0}</td>
        <td>${r.draw ?? 0}</td>
        <td>${r.loss ?? 0}</td>
        <td>${r.gf ?? 0}</td>
        <td>${r.ga ?? 0}</td>
        <td>${r.gd ?? 0}</td>
        <td>${r.pts ?? 0}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  CupApp.initGroupsAll = async function(){
    hideError();
    try{
      // مصدر واحد واضح: standings.json (مُشتق من ملف الإكسل)
      const res = await fetch("data/standings.json", {cache:"no-store"});
      if(!res.ok) throw new Error("تعذر تحميل data/standings.json");
      const data = await res.json();
      const groups = (data && data.groups) ? data.groups : {};

      ["A","B","C","D"].forEach(g=>{
        fillGroupTable(g, groups[g] || []);
      });
    }catch(e){
      console.error(e);
      showError("حدث خطأ أثناء تحميل ترتيب المجموعات. تأكد من وجود ملف data/standings.json داخل المستودع.");
    }
  };

  document.addEventListener("DOMContentLoaded", ()=>CupApp.initGroupsAll());
})();