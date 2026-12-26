const $ = (i) => document.getElementById(i), store = { get: (k, d) => {
  var _a;
  try {
    return (_a = JSON.parse(localStorage.getItem("jumbo2." + k))) != null ? _a : d;
  } catch (e) {
    return d;
  }
}, set: (k, v) => {
  try {
    localStorage.setItem("jumbo2." + k, JSON.stringify(v));
  } catch (e) {
  }
} };
const PADPERKS = { beans: ["Bean curry", "Jump again in the air. Smelly."], bottom: ["Big bottom", "Belly flops hit twice as far."], sticky: ["Sticky trunk", "Grab from further. Throw harder."], long: ["Longer stick", "Reach rivals from much further away."], skin: ["Thick skin", "Its temper rises half as fast."], feet: ["Quick feet", "A little faster, all the time."], heavy: ["Second lunch", "Harder to push. You push harder."], crack: ["Firecracker stick", "Perfect whacks drop a lit firework."], peel: ["Banana habit", "Every whack drops a peel behind you."], mouse: ["Mouse in the pocket", "Rivals near you panic and slow down."], wind: ["Second chance", "Once a round, you bounce back."], coin: ["Lucky coin", "Three extra points every round."] };
