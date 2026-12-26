const SELFIE = (() => {
  let box = null, v, go_, again, last, skip, pick, msg, pv, st = null, done = null, shot = null, isOn = false;
  const ZM = 1.3;
  function ui() {
    box = document.createElement("div");
    box.id = "selfie";
    box.innerHTML = `<style>#selfie{position:fixed;top:0;right:0;bottom:0;left:0;z-index:10;display:grid;place-items:center;background:#2a0818;color:#fff1d6;font:500 17px/1.35 Mukta,system-ui,sans-serif;overflow-y:auto;touch-action:pan-y;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom))}#selfie[hidden],#selfie [hidden]{display:none!important}
#selfie>div{display:grid;gap:12px;justify-items:center;width:min(360px,100%)}#selfie h2{font:400 34px/1 "Rozha One",Georgia,serif;margin:0}#selfie p{margin:0;text-align:center;min-height:23px}
#selfie .fr{position:relative;width:min(300px,78vw,calc(56vh*.815));aspect-ratio:300/368;border-radius:26px;overflow:hidden;background:#1c0510;box-shadow:0 0 0 5px #ffb21a}#selfie video,#selfie canvas{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:cover}#selfie video{transform:scale(-${ZM},${ZM})}#selfie canvas{transform:scaleX(-1)}#selfie svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;pointer-events:none}
#selfie .fl{position:absolute;top:0;right:0;bottom:0;left:0;background:#fff;opacity:0;pointer-events:none}#selfie .fl.on{animation:sf .45s}@keyframes sf{0%{opacity:.95}100%{opacity:0}}
#selfie button{min-height:50px;border:0;border-radius:999px;font:700 17px Mukta,sans-serif;background:#fff1d626;color:#fff1d6;cursor:pointer;padding:0 20px;touch-action:manipulation}#selfie button.go{font:400 25px "Rozha One",Georgia,serif;background:#ffb21a;color:#3a0b22;box-shadow:0 5px 0 #a85f08;width:100%;min-height:58px;padding:4px 20px 0}#selfie button.go:active{transform:translateY(4px);box-shadow:0 1px 0 #a85f08}#selfie button:disabled{opacity:.5}#selfie .r{display:flex;gap:10px;width:100%;flex-wrap:wrap}#selfie .r button{flex:1;white-space:nowrap}#selfie .lt{display:flex;align-items:center;justify-content:center;gap:9px}#selfie .lt img{width:30px;height:37px;border-radius:50%;object-fit:cover;margin:4px 0}#selfie small{font-size:14px;opacity:.85;text-align:center}
@media(max-height:560px) and (orientation:landscape){#selfie>div{width:min(700px,100%);grid-template-columns:auto 1fr;gap:10px 24px}#selfie .fr{grid-row:1/9;width:calc(82vh*.815)}#selfie h2{font-size:28px}}</style>
<div role="dialog" aria-label="Take a selfie"><h2>Selfie time</h2><div class="fr"><video playsinline muted autoplay></video><canvas width="300" height="368" hidden></canvas><svg viewBox="0 0 300 368" aria-hidden="true"><path fill="#2a0818" fill-opacity=".62" fill-rule="evenodd" d="M0 0h300v368H0zM150 34a118 150 0 1 0 .1 0z"/><ellipse cx="150" cy="184" rx="118" ry="150" fill="none" stroke="#ffb21a" stroke-width="4"/><path class="ln" d="M56 160H244" stroke="#ffb21a" stroke-width="2" stroke-dasharray="7 7"/></svg><div class="fl"></div></div><p role="status"></p><button class="go"></button><div class="r"><button class="ag">Take again</button><button class="lt"><img alt="">Use my last one</button><button class="pk">Choose a photo</button><button class="sk">Skip</button></div><small>Your face goes on the rider. Only the people you play with see it.</small></div>`;
    document.body.append(box);
    const q = (s) => box.querySelector(s);
    v = q("video");
    pv = q("canvas");
    go_ = q(".go");
    again = q(".ag");
    last = q(".lt");
    skip = q(".sk");
    pick = q(".pk");
    msg = q("p");
    go_.onclick = () => {
      if (shot) return finish(shot);
      if (st) snap();
    };
    again.onclick = () => {
      shot = null;
      live();
    };
    skip.onclick = () => finish(null);
    last.onclick = () => finish("last");
    pick.onclick = () => FACE.pick((d) => {
      if (d) finish(d);
      else if (d === null) msg.textContent = "That file is not a photo this browser can open.";
    });
  }
  const stop = () => {
    if (st) for (const t of st.getTracks()) t.stop();
    st = null;
    if (v) v.srcObject = null;
  };
  const face = (d) => {
    pv.hidden = !d;
    v.hidden = !!d;
    box.querySelector(".ln").style.display = d ? "none" : "";
  };
  async function live() {
    var _a;
    face(0);
    again.hidden = true;
    pick.hidden = true;
    go_.hidden = false;
    go_.disabled = true;
    go_.textContent = "Take the selfie";
    msg.textContent = "Say yes when your browser asks for the camera.";
    skip.hidden = false;
    last.hidden = !store.get("face", null);
    const my = done;
    if (st && ((_a = st.getTracks()[0]) == null ? void 0 : _a.readyState) == "ended") stop();
    if (!st) {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } } });
        if (done !== my || !isOn) {
          for (const t of s.getTracks()) t.stop();
          return;
        }
        st = s;
        v.srcObject = s;
        try {
          await v.play();
        } catch (e) {
        }
      } catch (e) {
        if (done !== my || !isOn) return;
        go_.hidden = true;
        pick.hidden = false;
        msg.textContent = (e == null ? void 0 : e.name) == "NotAllowedError" ? "The camera is blocked here. You can choose a photo instead." : "No camera found here. You can choose a photo instead.";
        return;
      }
    }
    for (let i = 0; i < 60 && !v.videoWidth; i++) await new Promise((r) => setTimeout(r, 50));
    if (!isOn) return;
    go_.disabled = false;
    msg.textContent = "Eyes on the line, chin at the bottom of the oval.";
  }
  function snap() {
    var _a;
    const w = v.videoWidth, h = v.videoHeight;
    if (!w) return;
    const f = box.querySelector(".fl");
    f.classList.remove("on");
    void f.offsetWidth;
    f.classList.add("on");
    shot = FACE.from(v, w, h, ZM, pv);
    face(1);
    msg.textContent = "Ready to ride?";
    go_.textContent = "Use this one";
    again.hidden = false;
    last.hidden = true;
    skip.hidden = true;
    try {
      (_a = navigator.vibrate) == null ? void 0 : _a.call(navigator, 30);
    } catch (e) {
    }
  }
  function finish(r) {
    const d = done;
    done = null;
    isOn = false;
    stop();
    shot = null;
    box.hidden = true;
    d == null ? void 0 : d(r);
  }
  function ask() {
    if (isOn) finish(null);
    if (!box) ui();
    box.hidden = false;
    isOn = true;
    shot = null;
    const s = store.get("faces", null);
    if (s) box.querySelector(".lt img").src = s;
    return new Promise((ok) => {
      done = ok;
      live();
      go_.focus({ preventScroll: true });
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isOn && !shot) stop();
    else if (!document.hidden && isOn && !shot && !st) live();
  });
  return { ask, close: () => {
    if (isOn) finish("last");
  }, get on() {
    return isOn;
  } };
})();
