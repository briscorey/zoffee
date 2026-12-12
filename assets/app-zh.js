/* Zoffee — shared site behaviour (no external libraries) */
(function () {
  "use strict";

  /* ---------- Word bank (English · 中文 · meaning) ---------- */
  var W = {
    smell: ["smell", "气味", "当某样东西的粒子到达鼻子时，你的鼻子感觉到的东西。"],
    particle: ["particle", "粒子", "一小块物质，小得根本看不见。"],
    diffusion: ["diffusion", "扩散", "粒子从多的地方散开到少的地方。"],
    water: ["water", "水", "占一杯咖啡约 98–99% 的液体。"],
    dissolved: ["dissolved", "溶解的", "分解成非常小的粒子，完全混进液体里。"],
    dissolve: ["dissolve", "溶解", "固体分解成微小的粒子，完全混进液体里的过程。"],
    flavour: ["flavour", "味道", "食物或饮料的味道。"],
    settling: ["settling", "沉降", "重的固体颗粒沉到液体底部。"],
    decanting: ["decanting", "倾析", "小心地把上面的液体倒出来，把固体留在后面。"],
    grounds: ["grounds", "咖啡渣", "冲煮后剩下的小颗粒咖啡粉。"],
    "filter paper": ["filter paper", "滤纸", "纤维之间有微小缝隙的纸；它让液体通过，但留住固体。"],
    property: ["property", "性质", "材料的一种特征，例如大小、磁性、可溶、吸水、有小孔。"],
    patent: ["patent", "专利", "一份官方记录，说明一项发明属于发明它的人。"],
    equator: ["equator", "赤道", "环绕地球中间的一条假想线。"],
    tropics: ["tropics", "热带", "地球上北回归线和南回归线之间的温暖地带。"],
    climate: ["climate", "气候", "一个地方多年来通常的天气。"],
    seed: ["seed", "种子", "植物能长成新植物的部分。咖啡“豆”就是种子！"],
    skin: ["skin", "果皮", "水果薄薄的外层。"],
    pulp: ["pulp", "果肉", "水果柔软多汁的果肉。"],
    separation: ["separation", "分离", "把混合物拆分成不同的部分。"],
    evaporate: ["evaporate", "蒸发", "液体变成气体，例如水在太阳下变干。"],
    evaporation: ["evaporation", "蒸发", "加热溶液，让水变成气体，把溶解的固体留下来。"],
    "化学变化": ["化学变化", "化学变化", "产生新物质的变化。通常不能恢复原样。"],
    irreversible: ["irreversible", "不可逆的", "不能恢复，也不能变回去。"],
    roast: ["roast", "烘焙", "用干热加热食物。烘焙把绿色的咖啡种子变成棕色。"],
    mass: ["mass", "质量", "一样东西含有多少物质，用克（g）来测量。"],
    caffeine: ["caffeine", "咖啡因", "咖啡里的一种天然化学物质，让人感觉清醒。它能溶解在水里。"],
    bitter: ["bitter", "苦", "一种强烈刺激的味道，像很黑的巧克力。"],
    insect: ["insect", "昆虫", "有六条腿的小动物，例如蚂蚁或甲虫。"],
    mixture: ["mixture", "混合物", "两种或两种以上的物质混在一起，但没有发生化学结合。"],
    soluble: ["soluble", "可溶的", "能够溶解在液体里。"],
    insoluble: ["insoluble", "不溶的", "不能溶解在液体里。"],
    bloom: ["bloom", "闷蒸", "热水刚冲到新鲜咖啡上时，二氧化碳气体冒出泡泡的现象。"],
    "carbon dioxide": ["carbon dioxide (CO₂)", "二氧化碳", "一种气体。烘焙过的咖啡会把它困在里面。"],
    gas: ["gas", "气体", "物质的一种状态，会散开充满任何空间。"],
    solvent: ["solvent", "溶剂", "负责溶解的液体。在咖啡里，溶剂是热水。"],
    solute: ["solute", "溶质", "被溶解的物质，例如风味和咖啡因。"],
    solution: ["solution", "溶液", "溶解了溶质的溶剂。即使有颜色，也是透明的。"],
    extraction: ["extraction", "萃取", "用溶剂把可溶的物质从固体里拉出来。"],
    filtrate: ["filtrate", "滤液", "穿过过滤器的液体。在咖啡机里，它就是咖啡！"],
    residue: ["residue", "滤渣", "留在过滤器上的固体，例如湿咖啡渣。"],
    filter: ["filter", "过滤 / 过滤器", "有微小孔洞的东西，让小颗粒通过，留住大颗粒。"],
    filtration: ["filtration", "过滤", "让混合物穿过过滤器，把不溶的固体和液体分开。"],
    grind: ["grind", "研磨", "压碎成小块。"],
    fine: ["fine", "细", "由非常小的颗粒组成，像面粉一样。"],
    coarse: ["coarse", "粗", "由较大的颗粒组成，像海盐一样。"],
    sieving: ["sieving", "筛分", "用网把大小不同的固体颗粒分开。"],
    pressure: ["pressure", "压力", "分布在一个面上的推力。"],
    layer: ["layer", "层", "叠在另一层上面的一层。"],
    "carbon filter": ["carbon filter", "活性炭", "用特殊的碳做成的过滤器，能留住某些分子，例如咖啡因。"],
    loop: ["loop", "循环", "一圈又一圈地转，又回到起点的东西。"],
    "fair test": ["fair test", "公平测试", "只改变一样东西、其他所有东西都保持不变的实验。"],
    "physical change": ["physical change","物理变化","没有产生新物质的变化，例如研磨、干燥、溶解。"],
    density: ["density","密度","一个空间里装了多少质量。密度 = 质量 ÷ 体积。密度比水大的东西会沉。"],
    pollination: ["pollination","授粉","把花粉在花朵之间传递，让它们能结出果实和种子。"],
    seedling: ["seedling","幼苗","刚从种子里长出来的很小的植物。"],
    fairtrade: ["Fairtrade","公平贸易","一种保证农民得到公平最低价格的制度。"],
    "climate change": ["climate change","气候变化","地球天气的长期变化，比如变暖。"],
    distillation: ["distillation","蒸馏","把溶液煮沸，再把蒸汽冷却成液体，收集纯净的液体。"],
    "磁选": ["磁选","磁选","用磁铁把有磁性的金属（铁、钢）从混合物里吸出来。"],
    chromatography: ["chromatography","色谱法","让溶解的颜色（染料）以不同的速度在纸上往上走，从而把它们分开。"],
    sedimentation: ["sedimentation","沉淀","让重的固体颗粒沉到液体底部（沉降）。"],
    coagulation: ["coagulation","混凝","加入一种化学物质，让微小的泥土颗粒粘在一起，变成更大的团块。"],
    disinfection: ["disinfection","消毒","杀死细菌，例如在饮用水里加一点氯。"],
    criteria: ["criteria","标准","好的设计必须做到的事情，用来评价设计。"],
    clog: ["clog","堵塞","堵住过滤器的孔，让液体流不过去。"],
    evidence: ["evidence","证据","能说明某件事是不是真的事实或信息。"],
    "primary source": ["primary source","原始资料","当时在场的人在那个时候留下的东西，例如信、日记或专利。"],
    "secondary source": ["secondary source","二手资料","研究过去的人在后来制作的东西，例如教科书或网站。"],
    legend: ["legend","传说","流传多年、当时没有任何证据的老故事。"],
    altitude: ["altitude","海拔","一个地方比海平面高多少，用米（m）来测量。"],
    rainfall: ["rainfall","降雨量","一个地方下了多少雨，用毫米（mm）来测量。"],
    frost: ["frost","霜冻","温度降到约 0 °C 时形成的冰。它会冻死咖啡树。"],
    temperature: ["temperature","温度","一样东西有多热或多冷，用 °C 来测量。"],
    hazard: ["hazard","危险","可能造成伤害的东西，例如热水。"],
    risk: ["risk","风险","危险源伤害到人的可能性有多大，以及会伤得多严重。"],
    control: ["control (safety)","安全措施","让危险源变得更安全的做法，例如只有老师倒热水。"],
    "independent variable": ["independent variable","自变量","实验中你改变的那一样东西。"],
    "dependent variable": ["dependent variable","因变量","实验中你测量的东西。"],
    "controlled variable": ["controlled variable","控制变量","为了让测试公平而保持不变的东西。"],
    hypothesis: ["hypothesis","假设","带有科学理由的预测：如果……那么……因为……"],
    reliable: ["reliable","可靠的","重复测试得到相近的结果时，结果就是可靠的。"],
    ratio: ["ratio","比例","比较两个量的一种方法，例如 15 g 咖啡 : 250 mL 水。"],
    suspension: ["suspension","悬浊液","一种浑浊的混合物，固体颗粒散布在液体里；等一会儿它们会沉淀，过滤器能留住它们。"],
    colloid: ["colloid","胶体","一种浑浊的混合物，里面的微小液滴或颗粒不会沉淀，还能穿过过滤器，例如牛奶。"],
    "surface area": ["surface area","表面积","一个物体所有外表面的总面积。"],
    "particle model": ["particle model","粒子模型","把物质想象成由微小的、不断运动的粒子组成，以此来解释物质的方法。"],
    "conservation of mass": ["conservation of mass","质量守恒","质量既不会消失也不会凭空产生：在变化过程中，总质量保持不变。"],
    "water vapour": ["water vapour","水蒸气","气态的水。"],
    melting: ["melting","熔化","固体因为受热而变成液体。"],
    observation: ["observation","观察","你直接用感官注意到或测量到的东西。"],
    inference: ["inference","推断","根据你的观察和已有的知识做出的解释或猜测。"],
    solid: ["solid","固体","物质的一种状态：粒子按规律紧密排列，只能振动。"],
    liquid: ["liquid","液体","物质的一种状态：粒子靠得很近，可以互相滑动。"],
    "纯净物": ["纯净物","纯净物","只由一种物质组成，例如纯水、盐、糖。"],
    funnel: ["funnel","漏斗","一个带细管的锥形器具。它放滤纸，并把液体引进容器里。"],
    beaker: ["beaker","烧杯","一种直边的玻璃容器，在实验室里用来装液体和量液体。"],
    pore: ["pore (gap)","孔隙","过滤器上的微小孔洞。比孔小的颗粒能穿过去；比孔大的会被留住。"],
    prediction: ["prediction","预测","在做实验之前，你认为会发生什么，以及为什么。"],
    cloudy: ["cloudy","浑浊","不透明：液体里漂着没有溶解的微小颗粒，所以光不能直接穿过。"],
    dye: ["dye","染料","一种能溶解的有色物质。墨水和食用色素都是由染料做成的。"],
    pigment: ["pigment","色素","使东西有颜色的物质。"],
    baseline: ["baseline","起始线","做色谱实验前，点墨水点的那条铅笔线。"],
    "solvent front": ["solvent front","溶剂前沿","溶剂在色谱纸上爬了多远。"],
    chromatogram: ["chromatogram","色谱图","色谱实验后，颜色被分开的那张纸。就像墨水的指纹。"],
    crystallisation: ["crystallisation","结晶","溶剂从溶液中蒸发时，形成固体晶体的过程。"],
    crystal: ["crystal","晶体","粒子按整齐、重复的图案排列的固体，比如盐粒或糖粒。"],
    saturated: ["saturated","饱和","不能再溶解更多溶质的溶液。"],
    condenser: ["condenser","冷凝器","在蒸馏中把水蒸气变回液体的冷却管。"],
    condense: ["condense","冷凝","冷却时从气体变成液体。"],
    distillate: ["distillate","馏出液","蒸馏最后收集到的纯净液体。"],
    "沸点": ["沸点","沸点","液体沸腾时的温度。纯水在 100 °C 沸腾。"],
    decaffeinated: ["decaffeinated (decaf)","脱咖啡因","几乎去掉了所有咖啡因的咖啡（至少去掉 97%）。"],
    magnet: ["magnet","磁铁","能吸引铁和钢的物体。用来分离有磁性的材料。"]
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
    var h = "<b>词汇表 · Word bank</b>";
    keys.forEach(function (k) { if (W[k]) h += '<div><button type="button" data-w="' + k + '">' + W[k][0] + '</button><span class="zh" lang="zh-CN">' + W[k][1] + "</span></div>"; });
    el.classList.add("wordbank"); el.innerHTML = h;
  });
  var pageWords = document.body.getAttribute("data-words");
  if (pageWords) {
    var fab = document.createElement("button");
    fab.className = "wb-fab no-print"; fab.type = "button"; fab.textContent = "📖 词汇表 Word bank";
    var dr = document.createElement("aside");
    dr.className = "drawer"; dr.setAttribute("aria-label", "词汇表");
    dr.id = "wbDrawer"; fab.setAttribute("aria-controls", "wbDrawer"); fab.setAttribute("aria-expanded", "false");
    var dh = '<button class="x" type="button" aria-label="Close">✕</button><h3>词汇表 · Word bank</h3><p style="font-size:.9rem">点击页面上任何一个词，看看它是什么意思。</p>';
    pageWords.split(",").forEach(function (k) { dh += defHTML(k.trim()); });
    dh += '<p><a href="glossary.html">查看所有词汇 →</a></p>';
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
      b.textContent = s ? "隐藏答案" : b.dataset.label;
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
        if (fb) { fb.className = "feedback " + (good ? "ok" : "no"); fb.innerHTML = good ? (q.getAttribute("data-yes") || "✅ 正确！") : (q.getAttribute("data-noo") || "❌ 不太对，再试一次！"); }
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
      fb.textContent = right === lis.length ? "🏆 顺序完全正确！你是一位咖啡历史学家。" : right + " of " + lis.length + " 个在正确的位置。把红色的换一换，再检查一次。";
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
    var title = box.getAttribute("data-title") || "检查你的理解 ✅";
    var h = '<h3 style="margin-top:6px">' + title + '</h3><p class="score" aria-live="polite">得分：<span>0</span> / ' + Q.length + "</p>";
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
            p.textContent = score === Q.length ? "🏆 满分！你已经掌握了这一部分。" : "很努力！读一读解释，再试试你答错的题。";
            var again = document.createElement("button"); again.className = "btn sm light"; again.type = "button"; again.textContent = "↺ 再试一次";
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
      el.setAttribute("aria-label", sp ? sp.textContent.trim() : (el.tagName === "SELECT" ? "选择一个答案" : "你的答案"));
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

  /* tab bar "章节" opens the menu */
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
    var bar = document.createElement("nav"); bar.className = "toc"; bar.setAttribute("aria-label", "本页内容");
    var w = document.createElement("div"); w.className = "wrap";
    w.innerHTML = '<span class="lbl">本页内容 ↓</span>';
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
  var LEVELS = [[0, "生咖啡豆", "🌱"], [80, "小小烘焙师", "🔥"], [180, "冲煮师", "☕"], [300, "咖啡师", "⭐"], [450, "咖啡科学家", "🔬"], [620, "Zoffee 大师", "🏆"]];
  function isoWeek(d) { d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); var day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - day); var y0 = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return d.getUTCFullYear() + "-W" + String(Math.ceil(((d - y0) / 864e5 + 1) / 7)).padStart(2, "0"); }
  function compute() {
    var out = [], P = window.ZPATH || [], G = window.ZGAMES || [];
    P.forEach(function (p) {
      if (p[0] === "quiz") return;
      var seen = S("zoffee-visited-" + p[0]) === "1", c = (S("zoffee-cyu-" + p[0]) || "").split("/"), gold = c.length === 2 && +c[1] > 0 && +c[0] === +c[1];
      out.push({ id: "ch-" + p[0], group: "章节", icon: p[4], label: p[1] + " · " + p[2], color: p[3], href: p[0] + ".html", got: seen, gold: gold, pts: (seen ? 10 : 0) + (gold ? 15 : 0), how: gold ? "" : seen ? "在本章的检查题里拿满分，获得金印章" : "访问这一章" });
    });
    var qr = {}; try { qr = JSON.parse(S("zoffee-quiz-results") || "{}") || {}; } catch (e) {}
    var quizOK = Object.keys(qr).some(function (k) { var v = qr[k]; return v && v[1] && v[0] / v[1] >= 0.8; });
    out.push({ id: "quiz", group: "实验与挑战", icon: "🎓", label: "测验冠军", color: "#C8246F", href: "quiz.html", got: quizOK, pts: quizOK ? 30 : 0, how: "在大测验的任意一轮中得分 80% 或以上" });
    var labs = [
      ["filter", "🫖", "过滤科学家", "#33B5AE", "filter.html", (+S("zoffee-filter-trials") || 0) >= 3, 20, "在过滤实验室模拟器里倒 3 次"],
      ["mystery", "🕵️", "墨水侦探", "#C8246F", "chromatography.html#mystery", S("zoffee-chroma-mystery") === "1", 20, "破解“纸条是谁写的？”"],
      ["evap", "💎", "晶体培养师", "#FFCC33", "evaporation.html#puzzle", S("zoffee-evap-puzzle") === "1", 20, "解开铁、沙子和盐的谜题"],
      ["decaf", "😴", "脱咖啡因专家", "#6B3A1E", "distill.html#decaf", S("zoffee-decaf-done") === "1", 10, "把脱咖啡因的故事看完"],
      ["methods", "🛠️", "方法大师", "#1F5EFF", "distill.html#match", S("zoffee-methods-done") === "1", 20, "为全部 6 种混合物选对方法"]
    ];
    var allG = G.length && G.every(function (g) { return S("zoffee-visited-game-" + g[0]) === "1"; });
    labs.push(["explorer", "🏅", "游戏探险家", "#A9D68C", "games.html", allG, 20, "把 11 个游戏都玩一遍"]);
    labs.forEach(function (l) { out.push({ id: "lab-" + l[0], group: "实验与挑战", icon: l[1], label: l[2], color: l[3], href: l[4], got: l[5], pts: l[5] ? l[6] : 0, how: l[7] }); });
    var wk = isoWeek(new Date()), wDone = S("zoffee-weekly-" + wk);
    if (window.ZHAS_CHALLENGE) out.push({ id: "weekly", group: "实验与挑战", icon: "🏆", label: "本周挑战", color: "#F7A1B5", href: "challenge.html", got: !!wDone, pts: wDone ? 25 : 0, how: "完成本周挑战" });
    G.forEach(function (g) { var got = S("zoffee-visited-game-" + g[0]) === "1"; out.push({ id: "game-" + g[0], group: "游戏", icon: g[2], label: g[1], color: g[3], href: "../games/" + g[0] + "/", got: got, pts: got ? 15 : 0, how: "玩 " + g[1] }); });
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
