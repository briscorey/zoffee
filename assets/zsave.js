/* Zoffee game save helper: asks the browser to keep saves, remembers which keys a game writes,
   and tells the play page every time the game saves. Works for any game hosted on zoffee.org. */
(function () {
  var me = document.currentScript, slug = (me && me.getAttribute("data-game")) || "game";
  var origin = location.origin, LS = null;
  try { LS = window.localStorage; LS.setItem("zoffee-test", "1"); LS.removeItem("zoffee-test"); } catch (e) { LS = null; }
  function tell(msg) { try { if (window.parent && window.parent !== window) window.parent.postMessage(msg, origin); } catch (e) {} }
  if (!LS) { tell({ zoffee: "nostorage", game: slug }); return; }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  var set = Storage.prototype.setItem, KEYS = "zoffee-keys-" + slug;
  Storage.prototype.setItem = function (k, v) {
    set.call(this, k, v);
    if (this !== LS || String(k).indexOf("zoffee-") === 0) return;
    try {
      var ks = JSON.parse(LS.getItem(KEYS) || "[]");
      if (ks.indexOf(k) < 0) { ks.push(k); set.call(LS, KEYS, JSON.stringify(ks)); }
      set.call(LS, "zoffee-saved-" + slug, String(Date.now()));
    } catch (e) {}
    tell({ zoffee: "saved", game: slug, t: Date.now() });
  };
})();
