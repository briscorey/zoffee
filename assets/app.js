/* Zoffee — shared site behaviour (no external libraries) */
(function () {
  "use strict";

  /* ---------- Word bank (English · 中文 · meaning) ---------- */
  var W = {
    smell: ["smell", "气味", "What your nose detects when particles from something reach it."],
    particle: ["particle", "粒子", "A tiny piece of matter, far too small to see."],
    diffusion: ["diffusion", "扩散", "Particles spreading out from where there are many to where there are few."],
    water: ["water", "水", "The liquid that makes up about 98–99% of a cup of coffee."],
    dissolved: ["dissolved", "溶解的", "Broken up into particles so small they mix completely into a liquid."],
    dissolve: ["dissolve", "溶解", "When a solid breaks into tiny particles and mixes completely into a liquid."],
    flavour: ["flavour", "味道", "The taste of a food or drink."],
    settling: ["settling", "沉降", "Heavy solid pieces sinking to the bottom of a liquid."],
    decanting: ["decanting", "倾析", "Carefully pouring the liquid off the top, leaving the solids behind."],
    grounds: ["grounds", "咖啡渣", "The small pieces of ground coffee that are left after brewing."],
    "filter paper": ["filter paper", "滤纸", "Paper with tiny gaps between its fibres; it lets liquid through but traps solids."],
    property: ["property", "性质", "A feature of a material, e.g. size, magnetic, soluble, absorbent, has tiny holes."],
    patent: ["patent", "专利", "An official record saying an invention belongs to the person who made it."],
    equator: ["equator", "赤道", "The imaginary line around the middle of the Earth."],
    tropics: ["tropics", "热带", "The warm band of the Earth between the Tropic of Cancer and the Tropic of Capricorn."],
    climate: ["climate", "气候", "The usual weather of a place over many years."],
    seed: ["seed", "种子", "The part of a plant that can grow into a new plant. Coffee 'beans' are seeds!"],
    skin: ["skin", "果皮", "The thin outer layer of a fruit."],
    pulp: ["pulp", "果肉", "The soft, juicy flesh of a fruit."],
    separation: ["separation", "分离", "Pulling a mixture apart into its different parts."],
    evaporate: ["evaporate", "蒸发", "When a liquid turns into a gas, e.g. water drying in the sun."],
    evaporation: ["evaporation", "蒸发", "Heating a solution so the water turns to gas and the dissolved solid is left behind."],
    "chemical change": ["chemical change", "化学变化", "A change that makes new substances. It usually can't be undone."],
    irreversible: ["irreversible", "不可逆的", "Cannot be undone or changed back."],
    roast: ["roast", "烘焙", "To cook with dry heat. Roasting turns green coffee seeds brown."],
    mass: ["mass", "质量", "How much matter something has, measured in grams (g)."],
    caffeine: ["caffeine", "咖啡因", "A natural chemical in coffee that makes people feel awake. It dissolves in water."],
    bitter: ["bitter", "苦", "A sharp, strong taste, like very dark chocolate."],
    insect: ["insect", "昆虫", "A small animal with six legs, e.g. an ant or a beetle."],
    mixture: ["mixture", "混合物", "Two or more substances mixed together but not chemically joined."],
    soluble: ["soluble", "可溶的", "Able to dissolve in a liquid."],
    insoluble: ["insoluble", "不溶的", "Not able to dissolve in a liquid."],
    bloom: ["bloom", "闷蒸", "When hot water first hits fresh coffee and carbon dioxide gas bubbles out."],
    "carbon dioxide": ["carbon dioxide (CO₂)", "二氧化碳", "A gas. Roasted coffee traps it inside."],
    gas: ["gas", "气体", "A state of matter that spreads out to fill any space."],
    solvent: ["solvent", "溶剂", "The liquid that does the dissolving. In coffee, the solvent is hot water."],
    solute: ["solute", "溶质", "The substance that gets dissolved, e.g. flavour and caffeine."],
    solution: ["solution", "溶液", "A solvent with solutes dissolved in it. Clear (see-through), even if it is coloured."],
    extraction: ["extraction", "萃取", "Using a solvent to pull soluble substances out of a solid."],
    filtrate: ["filtrate", "滤液", "The liquid that passes through a filter. In a coffee maker, it's the coffee!"],
    residue: ["residue", "滤渣", "The solid left behind in the filter, e.g. wet coffee grounds."],
    filter: ["filter", "过滤 / 过滤器", "Something with tiny holes that lets small particles through and traps big ones."],
    filtration: ["filtration", "过滤", "Separating an insoluble solid from a liquid by passing it through a filter."],
    grind: ["grind", "研磨", "To crush into small pieces."],
    fine: ["fine", "细", "Made of very small pieces, like flour."],
    coarse: ["coarse", "粗", "Made of bigger pieces, like sea salt."],
    sieving: ["sieving", "筛分", "Separating solid pieces of different sizes using a mesh."],
    pressure: ["pressure", "压力", "A pushing force spread over an area."],
    layer: ["layer", "层", "One level of something stacked on another."],
    "carbon filter": ["carbon filter", "活性炭", "A filter made of special carbon that can trap certain molecules, e.g. caffeine."],
    loop: ["loop", "循环", "Something that goes round and round and comes back to the start."],
    "fair test": ["fair test", "公平测试", "An experiment where you change only ONE thing and keep everything else the same."],
    "physical change": ["physical change","物理变化","A change where no new substance is made, e.g. grinding, drying, dissolving."],
    density: ["density","密度","How much mass is packed into a space. Density = mass ÷ volume. Denser things sink in water."],
    pollination: ["pollination","授粉","Moving pollen between flowers so they can make fruit and seeds."],
    seedling: ["seedling","幼苗","A very young plant that has just grown from a seed."],
    fairtrade: ["Fairtrade","公平贸易","A system that makes sure farmers are paid a fair minimum price."],
    "climate change": ["climate change","气候变化","Long-term changes in Earth's weather, such as getting warmer."],
    distillation: ["distillation","蒸馏","Boiling a solution and cooling the steam back into a liquid, to collect the pure liquid."],
    "magnetic separation": ["magnetic separation","磁选","Using a magnet to pull magnetic metals (iron, steel) out of a mixture."],
    chromatography: ["chromatography","色谱法","Separating dissolved colours (dyes) as they travel up paper at different speeds."],
    sedimentation: ["sedimentation","沉淀","Letting heavy solid bits sink to the bottom of a liquid (settling)."],
    coagulation: ["coagulation","混凝","Adding a chemical that makes tiny dirt particles stick together into bigger clumps."],
    disinfection: ["disinfection","消毒","Killing germs, e.g. by adding a little chlorine to drinking water."],
    criteria: ["criteria","标准","The things a good design must do, used to judge it."],
    clog: ["clog","堵塞","To block the holes of a filter so liquid can't flow through."],
    evidence: ["evidence","证据","Facts or information that show whether something is true."],
    "primary source": ["primary source","原始资料","Something made at the time by people who were there, e.g. a letter, diary or patent."],
    "secondary source": ["secondary source","二手资料","Something made later by someone studying the past, e.g. a textbook or website."],
    legend: ["legend","传说","An old story passed on for years with no evidence from the time."],
    altitude: ["altitude","海拔","How high a place is above sea level, measured in metres (m)."],
    rainfall: ["rainfall","降雨量","How much rain falls in a place, measured in millimetres (mm)."],
    frost: ["frost","霜冻","Ice that forms when the temperature drops to about 0 °C. It can kill coffee plants."],
    temperature: ["temperature","温度","How hot or cold something is, measured in °C."],
    hazard: ["hazard","危险","Something that could cause harm, e.g. hot water."],
    risk: ["risk","风险","How likely it is that a hazard will hurt someone, and how badly."],
    control: ["control (safety)","安全措施","An action that makes a hazard safer, e.g. only the teacher pours hot water."],
    "independent variable": ["independent variable","自变量","The ONE thing you change in an experiment."],
    "dependent variable": ["dependent variable","因变量","The thing you measure in an experiment."],
    "controlled variable": ["controlled variable","控制变量","Things you keep the same so the test is fair."],
    hypothesis: ["hypothesis","假设","A prediction with a scientific reason: If… then… because…"],
    reliable: ["reliable","可靠的","Results are reliable when repeating the test gives similar results."],
    ratio: ["ratio","比例","A way to compare two amounts, e.g. 15 g coffee : 250 mL water."],
    suspension: ["suspension","悬浊液","A cloudy mixture where solid bits are spread through a liquid; they settle if you wait and a filter can trap them."],
    colloid: ["colloid","胶体","A cloudy mixture with tiny drops or bits that don't settle and pass through a filter, e.g. milk."],
    "surface area": ["surface area","表面积","The total area of all the outside faces of an object."],
    "particle model": ["particle model","粒子模型","A way of explaining matter by imagining it is made of tiny moving particles."],
    "conservation of mass": ["conservation of mass","质量守恒","Mass is never lost or made: the total mass stays the same during a change."],
    "water vapour": ["water vapour","水蒸气","Water in its gas state."],
    melting: ["melting","熔化","When a solid turns into a liquid because it is heated."],
    observation: ["observation","观察","Something you notice directly with your senses or measure."],
    inference: ["inference","推断","An explanation or guess you make using your observations and what you already know."],
    solid: ["solid","固体","A state of matter: particles packed close in a pattern that only vibrate."],
    liquid: ["liquid","液体","A state of matter: particles close together that can slide past each other."],
    "pure substance": ["pure substance","纯净物","Made of only one kind of substance, e.g. pure water, salt, sugar."],
    funnel: ["funnel","漏斗","A cone with a thin tube. It holds the filter paper and guides liquid into a container."],
    beaker: ["beaker","烧杯","A glass container with straight sides, used to hold and measure liquids in the lab."],
    pore: ["pore (gap)","孔隙","A tiny hole in a filter. Particles smaller than the pores pass through; bigger ones are trapped."],
    prediction: ["prediction","预测","What you think will happen, and why, before you do the experiment."],
    cloudy: ["cloudy","浑浊","Not clear: tiny undissolved bits are floating in the liquid, so light can't pass straight through."],
    dye: ["dye","染料","A coloured substance that dissolves. Inks and food colourings are made of dyes."],
    pigment: ["pigment","色素","A substance that gives something its colour."],
    baseline: ["baseline","起始线","The pencil line where you put the ink dot before chromatography."],
    "solvent front": ["solvent front","溶剂前沿","How far the solvent has climbed up the chromatography paper."],
    chromatogram: ["chromatogram","色谱图","The paper with separated colours after chromatography. Like a fingerprint for an ink."],
    crystallisation: ["crystallisation","结晶","Forming solid crystals as a solvent evaporates from a solution."],
    crystal: ["crystal","晶体","A solid whose particles are arranged in a neat, repeating pattern, like salt or sugar grains."],
    saturated: ["saturated","饱和","A solution that cannot dissolve any more solute."],
    condenser: ["condenser","冷凝器","A cooled tube that turns vapour back into liquid during distillation."],
    condense: ["condense","冷凝","To change from a gas into a liquid when cooled."],
    distillate: ["distillate","馏出液","The pure liquid collected at the end of distillation."],
    "boiling point": ["boiling point","沸点","The temperature at which a liquid boils. Pure water boils at 100 °C."],
    decaffeinated: ["decaffeinated (decaf)","脱咖啡因","Coffee with almost all of its caffeine removed (at least 97%)."],
    magnet: ["magnet","磁铁","An object that attracts iron and steel. Used to separate magnetic materials."]
  };
  window.ZOFFEE_WORDS = W;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  window.zStore = store;

  /* ---------- mobile nav ---------- */
  var mb = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  if (mb && nav) mb.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o);
  });

  /* ---------- visited stamps ---------- */
  var page = document.body.getAttribute("data-page");
  if (page) store("zoffee-visited-" + page, "1");

  /* ---------- word bank boxes + drawer ---------- */
  function defHTML(k) {
    var w = W[k]; if (!w) return "";
    return '<div class="def"><strong>' + w[0] + '</strong> · <span class="zh" lang="zh-CN">' + w[1] + '</span><br><span>' + w[2] + "</span></div>";
  }
  document.querySelectorAll("[data-wordbank]").forEach(function (el) {
    var keys = el.getAttribute("data-wordbank").split(",").map(function (s) { return s.trim(); });
    var h = "<b>Word bank · 词汇</b>";
    keys.forEach(function (k) { if (W[k]) h += '<div><button type="button" data-w="' + k + '">' + W[k][0] + '</button><span class="zh" lang="zh-CN">' + W[k][1] + "</span></div>"; });
    el.classList.add("wordbank"); el.innerHTML = h;
  });
  var pageWords = document.body.getAttribute("data-words");
  if (pageWords) {
    var fab = document.createElement("button");
    fab.className = "wb-fab no-print"; fab.type = "button"; fab.textContent = "📖 Word bank 词汇";
    var dr = document.createElement("aside");
    dr.className = "drawer"; dr.setAttribute("aria-label", "Word bank");
    dr.id = "wbDrawer"; fab.setAttribute("aria-controls", "wbDrawer"); fab.setAttribute("aria-expanded", "false");
    var dh = '<button class="x" type="button" aria-label="Close">✕</button><h3>Word bank · 词汇</h3><p style="font-size:.9rem">Tap a word anywhere on the page to see what it means.</p>';
    pageWords.split(",").forEach(function (k) { dh += defHTML(k.trim()); });
    dh += '<p><a href="glossary.html">See every word →</a></p>';
    dr.innerHTML = dh;
    document.body.appendChild(fab); document.body.appendChild(dr);
    var drX = dr.querySelector(".x");
    function drOpen(o) {
      dr.classList.toggle("open", o); fab.setAttribute("aria-expanded", o ? "true" : "false");
      if (o) setTimeout(function () { drX.focus(); }, 50); else fab.focus();
    }
    fab.addEventListener("click", function () { drOpen(!dr.classList.contains("open")); });
    drX.addEventListener("click", function () { drOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dr.classList.contains("open")) drOpen(false); });
  }
  /* tooltips for any [data-w] */
  var tip = null;
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-w]");
    if (tip) { tip.remove(); tip = null; }
    if (!t) return;
    var w = W[t.getAttribute("data-w")]; if (!w) return;
    tip = document.createElement("div"); tip.className = "tip"; tip.setAttribute("role", "status");
    tip.innerHTML = "<strong>" + w[0] + '</strong> · <span class="zh" lang="zh-CN" style="opacity:1">' + w[1] + "</span><br>" + w[2];
    document.body.appendChild(tip);
    var r = t.getBoundingClientRect();
    var x = Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - 280);
    tip.style.left = Math.max(8, x) + "px"; tip.style.top = (window.scrollY + r.bottom + 8) + "px";
    e.stopPropagation();
  });
  document.querySelectorAll("span[data-w],b[data-w],strong[data-w]").forEach(function (s) {
    s.style.cursor = "help"; s.style.borderBottom = "2px dotted currentColor"; s.setAttribute("tabindex", "0"); s.setAttribute("role", "button");
    s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); s.click(); } });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && tip) { tip.remove(); tip = null; } });

  /* ---------- reveal answers ---------- */
  document.querySelectorAll("[data-reveal]").forEach(function (b) {
    b.addEventListener("click", function () {
      var a = document.getElementById(b.getAttribute("data-reveal"));
      if (!a) return;
      var s = a.classList.toggle("show");
      if (b.dataset.label === undefined) b.dataset.label = b.textContent;
      b.textContent = s ? "Hide answer" : b.dataset.label;
    });
  });

  /* ---------- flip cards ---------- */
  document.querySelectorAll(".flip").forEach(function (f) {
    f.setAttribute("tabindex", "0"); f.setAttribute("role", "button");
    function go() { f.classList.toggle("on"); }
    f.addEventListener("click", go);
    f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });

  /* ---------- sentence starters (saved on this device) ---------- */
  document.querySelectorAll(".starter textarea").forEach(function (ta, i) {
    var key = "zoffee-" + page + "-ta-" + (ta.id || i);
    var v = store(key); if (v) ta.value = v;
    ta.addEventListener("input", function () { store(key, ta.value); });
  });

  /* ---------- multiple-choice checks: .mcq[data-answer] > .opt[data-v] ---------- */
  document.querySelectorAll(".mcq").forEach(function (q) {
    var ans = q.getAttribute("data-answer"), fb = q.querySelector(".feedback");
    q.querySelectorAll(".opt").forEach(function (o) {
      o.addEventListener("click", function () {
        q.querySelectorAll(".opt").forEach(function (x) { x.classList.remove("right", "wrong"); });
        var good = o.getAttribute("data-v") === ans;
        o.classList.add(good ? "right" : "wrong");
        if (fb) { fb.className = "feedback " + (good ? "ok" : "no"); fb.innerHTML = good ? (q.getAttribute("data-yes") || "✅ Correct!") : (q.getAttribute("data-noo") || "❌ Not quite — try again!"); }
        if (good) q.dispatchEvent(new CustomEvent("solved"));
      });
    });
  });

  /* feedback lines are read out by screen readers */
  document.querySelectorAll(".feedback").forEach(function (f) { if (!f.hasAttribute("aria-live")) f.setAttribute("aria-live", "polite"); });

  /* ---------- ordering games: ul.order-list[data-order] ---------- */
  window.zOrder = function (ul, btn, fb) {
    function draw() {
      ul.querySelectorAll("li").forEach(function (li, i) {
        li.classList.remove("good", "bad");
        li.querySelector(".pos").textContent = i + 1;
      });
    }
    ul.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var li = b.closest("li");
      if (b.dataset.d === "up" && li.previousElementSibling) ul.insertBefore(li, li.previousElementSibling);
      if (b.dataset.d === "down" && li.nextElementSibling) ul.insertBefore(li.nextElementSibling, li);
      draw(); fb.textContent = "";
    });
    // shuffle
    var items = Array.prototype.slice.call(ul.children);
    for (var i = items.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = items[i]; items[i] = items[j]; items[j] = t; }
    items.forEach(function (li) { ul.appendChild(li); });
    draw();
    btn.addEventListener("click", function () {
      var right = 0, lis = ul.querySelectorAll("li");
      lis.forEach(function (li, i) { var ok = +li.dataset.n === i + 1; li.classList.add(ok ? "good" : "bad"); if (ok) right++; });
      fb.className = "feedback " + (right === lis.length ? "ok" : "no");
      fb.textContent = right === lis.length ? "🏆 Perfect order! You are a coffee historian." : right + " of " + lis.length + " in the right place. Swap the red ones and check again.";
    });
  };

  /* ---------- scroll reveal ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".rise").forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll(".rise").forEach(function (el) { el.classList.add("in"); });

  /* ---------- seg buttons helper ---------- */
  window.zSeg = function (seg, cb) {
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      seg.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      cb(b.getAttribute("data-v"));
    });
  };

  /* ===================== v2 components ===================== */
  /* scroll progress bar */
  var sb = document.createElement("div"); sb.className = "scrollbar no-print"; document.body.appendChild(sb);
  window.addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - innerHeight; sb.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
  }, { passive: true });

  /* confetti: zConfetti(x, y) in viewport px (defaults to centre) */
  var COLS = ["#E8553B", "#4FB3A3", "#FFD166", "#5AA9E6", "#F7A1B5", "#A9D68C", "#9B8AE0"];
  window.zConfetti = function (x, y, n) {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    x = x == null ? innerWidth / 2 : x; y = y == null ? innerHeight / 2 : y; n = n || 36;
    for (var i = 0; i < n; i++) (function () {
      var d = document.createElement("i"); d.className = "confetti-bit";
      d.style.background = COLS[i % COLS.length]; d.style.left = x + "px"; d.style.top = y + "px";
      document.body.appendChild(d);
      var a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 7, vx = Math.cos(a) * v, vy = Math.sin(a) * v - 5, r = 0, t = 0, px = x, py = y;
      (function f() { t++; vy += 0.35; px += vx; py += vy; r += 12; d.style.transform = "translate(" + (px - x) + "px," + (py - y) + "px) rotate(" + r + "deg)"; d.style.opacity = 1 - t / 70;
        if (t < 70) requestAnimationFrame(f); else d.remove(); })();
    })();
  };
  /* celebrate whenever any .feedback turns "ok" */
  var lastC = 0;
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      var el = m.target; if (!el.classList || !el.classList.contains("feedback")) return;
      if (el.classList.contains("ok") && Date.now() - lastC > 900) { lastC = Date.now(); var r = el.getBoundingClientRect(); zConfetti(r.left + Math.min(r.width, 300) / 2, r.top, 28); }
    });
  }).observe(document.body, { attributes: true, attributeFilter: ["class"], subtree: true });

  /* tabs: .tabs > .tab-btns > button[data-t] + .tab-panel[data-t] */
  document.querySelectorAll(".tabs").forEach(function (tb) {
    var btns = tb.querySelectorAll(":scope > .tab-btns button"), pans = tb.querySelectorAll(":scope > .tab-panel");
    function go(t) { btns.forEach(function (b) { b.classList.toggle("on", b.dataset.t === t); b.setAttribute("aria-pressed", b.dataset.t === t ? "true" : "false"); }); pans.forEach(function (p) { p.classList.toggle("on", p.dataset.t === t); }); }
    btns.forEach(function (b) { b.addEventListener("click", function () { go(b.dataset.t); }); });
    if (btns[0]) go(btns[0].dataset.t);
  });

  /* learning goals checkboxes saved */
  document.querySelectorAll(".goals input[type=checkbox]").forEach(function (cb, i) {
    var k = "zoffee-" + page + "-goal-" + i; cb.checked = store(k) === "1";
    cb.addEventListener("change", function () { store(k, cb.checked ? "1" : "0"); if (cb.checked) { var r = cb.getBoundingClientRect(); zConfetti(r.left, r.top, 16); } });
  });

  /* Check-your-understanding: <div class="cyu"><script type="application/json">[{"q":"..","o":["a","b"],"a":0,"e":"why"}]</script></div> */
  document.querySelectorAll(".cyu").forEach(function (box) {
    var js = box.querySelector('script[type="application/json"]'); if (!js) return;
    var Q; try { Q = JSON.parse(js.textContent); } catch (e) { return; }
    var title = box.getAttribute("data-title") || "Check your understanding ✅";
    var h = '<h3 style="margin-top:6px">' + title + '</h3><p class="score" aria-live="polite">Score: <span>0</span> / ' + Q.length + "</p>";
    Q.forEach(function (q, i) {
      h += '<div class="q" data-i="' + i + '"><b>' + (i + 1) + ". " + q.q + '</b><div class="opts">' +
        q.o.map(function (o, k) { return '<button class="opt" type="button" data-k="' + k + '">' + o + "</button>"; }).join("") +
        '</div><div class="ex" aria-live="polite"></div></div>';
    });
    box.insertAdjacentHTML("beforeend", h);
    var score = 0, done = 0;
    box.querySelectorAll(".q").forEach(function (qd) {
      var q = Q[+qd.dataset.i];
      qd.querySelectorAll(".opt").forEach(function (o) {
        o.addEventListener("click", function () {
          if (qd.classList.contains("done")) return;
          qd.classList.add("done"); done++;
          var ok = +o.dataset.k === q.a; o.classList.add(ok ? "right" : "wrong");
          qd.querySelector('.opt[data-k="' + q.a + '"]').classList.add("right");
          qd.querySelector(".ex").innerHTML = (ok ? "✅ " : "❌ ") + (q.e || "");
          if (ok) { score++; var r = o.getBoundingClientRect(); zConfetti(r.left + r.width / 2, r.top, 18); }
          box.querySelector(".score span").textContent = score;
          if (done === Q.length) {
            try { var pk = "zoffee-cyu-" + document.body.getAttribute("data-page"), prev = (store(pk) || "0/1").split("/"); if (score / Q.length >= prev[0] / prev[1]) store(pk, score + "/" + Q.length); } catch (e) {}
            var p = document.createElement("p"); p.className = "feedback " + (score === Q.length ? "ok" : "no");
            p.textContent = score === Q.length ? "🏆 Perfect score! You've mastered this section." : "Good effort! Read the explanations and try the ones you missed again.";
            var again = document.createElement("button"); again.className = "btn sm light"; again.type = "button"; again.textContent = "↺ Try again";
            again.onclick = function () { score = 0; done = 0; box.querySelectorAll(".q").forEach(function (x) { x.classList.remove("done"); x.querySelectorAll(".opt").forEach(function (y) { y.classList.remove("right", "wrong"); }); }); box.querySelector(".score span").textContent = 0; p.remove(); again.remove(); };
            box.appendChild(p); box.appendChild(again);
          }
        });
      });
    });
  });

  /* a11y names for form controls (also covers ones made by page scripts) */
  function nameControls() {
    document.querySelectorAll("select:not([aria-label]),textarea:not([aria-label]),input[type=text]:not([aria-label]),input[type=number]:not([aria-label]),input:not([type]):not([aria-label])").forEach(function (el) {
      if (el.id && document.querySelector('label[for="' + el.id + '"]')) return;
      if (el.closest("label") || el.getAttribute("aria-labelledby") || el.title) return;
      var st = el.closest(".starter"), sp = st && st.querySelector("span");
      el.setAttribute("aria-label", sp ? sp.textContent.trim() : (el.tagName === "SELECT" ? "Choose an answer" : "Your answer"));
    });
  }
  nameControls(); setTimeout(nameControls, 800);

  /* hi-dpi canvas helper */
  window.zCanvas = function (cv, h) {
    var d = window.devicePixelRatio || 1, w = cv.clientWidth || 600;
    cv.width = w * d; cv.height = h * d; cv.style.height = h + "px";
    var c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
    return { c: c, w: w, h: h };
  };
})();

/* ===== v3 · easier browsing: chapters menu, tab bar, jump bar, progress ===== */
(function () {
  var S = window.zStore || function () { return null; };
  var page = document.body.getAttribute("data-page");
  var seen = function (p) { return S("zoffee-visited-" + p) === "1"; };

  /* ticks on chapter tiles + path dots */
  var tiles = document.querySelectorAll(".dd-grid a[data-p]"), n = 0;
  tiles.forEach(function (a) { if (seen(a.dataset.p)) { a.classList.add("seen"); n++; } });
  var cnt = document.querySelector(".dd-count");
  if (cnt && tiles.length) cnt.textContent = n + " / " + tiles.length + " done";
  document.querySelectorAll(".pd[data-p]").forEach(function (a) { if (seen(a.dataset.p)) a.classList.add("seen"); });

  /* chapters dropdown */
  var dd = document.querySelector(".dd"), ddb = document.querySelector(".dd-btn");
  function setDD(o) { if (!dd) return; dd.classList.toggle("open", o); ddb.setAttribute("aria-expanded", o); }
  if (ddb) ddb.addEventListener("click", function (e) { e.stopPropagation(); setDD(!dd.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (dd && !dd.contains(e.target)) setDD(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setDD(false); var nv = document.querySelector(".nav.open"); if (nv) { nv.classList.remove("open"); var mb = document.querySelector(".menu-btn"); if (mb) { mb.setAttribute("aria-expanded", "false"); mb.focus(); } } }
  });

  /* tab bar "Chapters" opens the menu */
  var tb = document.querySelector(".tb-ch");
  if (tb) tb.addEventListener("click", function () {
    var nv = document.querySelector(".nav"), mb = document.querySelector(".menu-btn");
    if (!nv) return;
    var o = nv.classList.toggle("open"); if (mb) mb.setAttribute("aria-expanded", o);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* remember where the student got to */
  var h1 = document.querySelector("main h1");
  if (page && page !== "index" && page !== "404" && h1) {
    S("zoffee-last", JSON.stringify({ p: page, t: h1.textContent.trim().slice(0, 60) }));
  }

  /* on-this-page jump bar */
  var secs = [].slice.call(document.querySelectorAll("main > section")).filter(function (s) {
    return !s.classList.contains("page-hero") && !s.classList.contains("home-hero") && s.querySelector("h2");
  });
  if (secs.length >= 3 && page !== "index") {
    var bar = document.createElement("nav"); bar.className = "toc"; bar.setAttribute("aria-label", "On this page");
    var w = document.createElement("div"); w.className = "wrap";
    w.innerHTML = '<span class="lbl">On this page ↓</span>';
    var links = [];
    secs.forEach(function (s, i) {
      var h = s.querySelector("h2"); if (!s.id) s.id = "s" + (i + 1);
      var t = h.textContent.replace(/\s+/g, " ").replace(/[·:].*$/, "").trim();
      if (t.length > 30) t = t.slice(0, 28).replace(/\s\S*$/, "") + "…";
      var a = document.createElement("a"); a.href = "#" + s.id; a.textContent = t; w.appendChild(a); links.push(a);
    });
    bar.appendChild(w);
    var hero = document.querySelector("main > .page-hero");
    if (hero) hero.after(bar); else document.querySelector("main").prepend(bar);
    if ("IntersectionObserver" in window) {
      var cur = null;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          var i = secs.indexOf(en.target); if (i < 0 || links[i] === cur) return;
          if (cur) cur.classList.remove("on"); cur = links[i]; cur.classList.add("on");
          var bx = w.getBoundingClientRect(), lx = cur.getBoundingClientRect();
          if (lx.left < bx.left || lx.right > bx.right) w.scrollBy({ left: lx.left - bx.left - 60, behavior: "smooth" });
        });
      }, { rootMargin: "-35% 0px -60% 0px" });
      secs.forEach(function (s) { io.observe(s); });
    }
  }
})();

/* ===== v4 · Zoffee passport: stamps, points and levels (shared by the passport page, the menu badge and the leaderboard) ===== */
(function () {
  function S(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var LEVELS = [[0, "Green Bean", "🌱"], [80, "Little Roaster", "🔥"], [180, "Brewer", "☕"], [300, "Barista", "⭐"], [450, "Coffee Scientist", "🔬"], [620, "Zoffee Master", "🏆"]];
  function isoWeek(d) { d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); var day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - day); var y0 = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return d.getUTCFullYear() + "-W" + String(Math.ceil(((d - y0) / 864e5 + 1) / 7)).padStart(2, "0"); }
  function compute() {
    var out = [], P = window.ZPATH || [], G = window.ZGAMES || [];
    P.forEach(function (p) {
      if (p[0] === "quiz") return;
      var seen = S("zoffee-visited-" + p[0]) === "1", c = (S("zoffee-cyu-" + p[0]) || "").split("/"), gold = c.length === 2 && +c[1] > 0 && +c[0] === +c[1];
      out.push({ id: "ch-" + p[0], group: "Chapters", icon: p[4], label: p[1] + " · " + p[2], color: p[3], href: p[0] + ".html", got: seen, gold: gold, pts: (seen ? 10 : 0) + (gold ? 15 : 0), how: gold ? "" : seen ? "Get a perfect score in this chapter's quiz for a gold stamp" : "Visit this chapter" });
    });
    var qr = {}; try { qr = JSON.parse(S("zoffee-quiz-results") || "{}") || {}; } catch (e) {}
    var quizOK = Object.keys(qr).some(function (k) { var v = qr[k]; return v && v[1] && v[0] / v[1] >= 0.8; });
    out.push({ id: "quiz", group: "Labs & challenges", icon: "🎓", label: "Quiz champion", color: "#C8246F", href: "quiz.html", got: quizOK, pts: quizOK ? 30 : 0, how: "Score 80% or more in any round of the big quiz" });
    var labs = [
      ["filter", "🫖", "Filter scientist", "#33B5AE", "filter.html", (+S("zoffee-filter-trials") || 0) >= 3, 20, "Run 3 pours in the Filter Lab simulator"],
      ["mystery", "🕵️", "Ink detective", "#C8246F", "chromatography.html#mystery", S("zoffee-chroma-mystery") === "1", 20, "Solve “Who wrote the note?”"],
      ["evap", "💎", "Crystal grower", "#FFCC33", "evaporation.html#puzzle", S("zoffee-evap-puzzle") === "1", 20, "Solve the iron, sand and salt puzzle"],
      ["decaf", "😴", "Decaf expert", "#6B3A1E", "distill.html#decaf", S("zoffee-decaf-done") === "1", 10, "Follow the decaf story to the end"],
      ["methods", "🛠️", "Method master", "#1F5EFF", "distill.html#match", S("zoffee-methods-done") === "1", 20, "Choose the right method for all 6 mixtures"]
    ];
    var allG = G.length && G.every(function (g) { return S("zoffee-visited-game-" + g[0]) === "1"; });
    labs.push(["explorer", "🏅", "Game explorer", "#A9D68C", "games.html", allG, 20, "Play all 11 games"]);
    labs.forEach(function (l) { out.push({ id: "lab-" + l[0], group: "Labs & challenges", icon: l[1], label: l[2], color: l[3], href: l[4], got: l[5], pts: l[5] ? l[6] : 0, how: l[7] }); });
    var wk = isoWeek(new Date()), wDone = S("zoffee-weekly-" + wk);
    if (window.ZHAS_CHALLENGE) out.push({ id: "weekly", group: "Labs & challenges", icon: "🏆", label: "This week's challenge", color: "#F7A1B5", href: "challenge.html", got: !!wDone, pts: wDone ? 25 : 0, how: "Complete this week's challenge" });
    G.forEach(function (g) { var got = S("zoffee-visited-game-" + g[0]) === "1"; out.push({ id: "game-" + g[0], group: "Games", icon: g[2], label: g[1], color: g[3], href: "games/" + g[0] + "/", got: got, pts: got ? 15 : 0, how: "Play " + g[1] }); });
    var missions = 0; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf("zoffee-mission-") === 0 && localStorage.getItem(k) === "1") missions++; } } catch (e) {}
    var pts = out.reduce(function (a, s) { return a + s.pts; }, 0) + missions * 5;
    var lv = 0; LEVELS.forEach(function (L, i) { if (pts >= L[0]) lv = i; });
    var next = LEVELS[lv + 1];
    return { stamps: out, missions: missions, points: pts, level: { n: lv + 1, name: LEVELS[lv][1], icon: LEVELS[lv][2], from: LEVELS[lv][0], to: next ? next[0] : null, nextName: next ? next[1] : null }, got: out.filter(function (s) { return s.got; }).length, total: out.length, week: wk };
  }
  window.zPassport = compute;
  window.zIsoWeek = isoWeek;
  /* points badge on the Passport link in the menu */
  try {
    var p = compute(), a = document.querySelector('.top .bp-post') || document.querySelector('.nav .tl[href="passport.html"]');
    if (a && p.points > 0) { var b = document.createElement("span"); b.className = "pts"; b.textContent = p.points; b.title = p.points + " points"; a.appendChild(b); }
  } catch (e) {}
})();

/* ===== v5 · class board: join a class, sync passport points, weekly scores ===== */
(function () {
  var API = window.ZAPI || (function () { try { return localStorage.getItem("zoffee-api"); } catch (e) { return null; } })() || "https://api.zoffee.org";
  function S(k, v) { return window.zStore ? zStore(k, v) : null; }
  function call(method, path, body) {
    var ctl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    return fetch(API + path, { method: method, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { clearTimeout(to); return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "Error " + r.status); return j; }); });
  }
  var B = {
    api: API, call: call,
    joined: function () { return !!(S("zoffee-class") && S("zoffee-nick")); },
    sync: function (force) {
      if (!B.joined() || !window.zPassport) return Promise.resolve(false);
      var p = zPassport(), sig = p.points + "|" + p.got + "|" + S("zoffee-nick") + "|" + S("zoffee-class"), last = S("zoffee-sync") || "";
      var lastT = +S("zoffee-sync-t") || 0;
      if (!force && sig === last && Date.now() - lastT < 6 * 3600e3) return Promise.resolve(false);
      return call("POST", "/score", { class: S("zoffee-class"), nick: S("zoffee-nick"), points: p.points, level: p.level.icon + " " + p.level.name, stamps: p.got })
        .then(function () { S("zoffee-sync", sig); S("zoffee-sync-t", String(Date.now())); return true; });
    },
    weekly: function (week, score, ms) { return call("POST", "/weekly", { class: S("zoffee-class"), nick: S("zoffee-nick"), week: week, score: score, time_ms: ms }); }
  };
  window.zBoard = B;
  if (B.joined()) setTimeout(function () { B.sync(false).catch(function () {}); }, 1500);
})();

/* ===== v5 · remember the chosen language ===== */
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest(".lang-sw");
  if (a) {
    try { localStorage.setItem("zoffee-lang", a.getAttribute("data-lang")); } catch (x) {}
    if (location.search || location.hash) { e.preventDefault(); location.href = a.getAttribute("href") + location.search + location.hash; }
  }
});
