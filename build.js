// Build My Desk: each list is in priority order; items are added while they fit the budget.
(() => {
  const KEY = 'deskobs-cart';
  const PLANS = { study: [9,2,3,4,1,5], work: [3,6,1,9,7,2], gaming: [1,13,3,10,5,8] };
  const $ = s => document.querySelector(s);
  const rs = n => '₹' + n.toLocaleString('en-IN');
  let picks = [];
  function draw() {
    let left = +$('#budget').value;
    $('#bval').textContent = rs(left);
    picks = PLANS[$('#use').value]
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter(p => p && p.stock !== 0 && p.price <= left && (left -= p.price, true));
    $('#picks').innerHTML = picks.map(p =>
      '<a href="product.html?id=' + p.id + '"><img src="' + p.image + '" alt="' + p.name + '" loading="lazy" style="width:100%;aspect-ratio:1;object-fit:cover"><h3>' + p.name + '</h3><p>' + rs(p.price) + '</p></a>').join('');
    const total = picks.reduce((s, p) => s + p.price, 0);
    $('#sum').textContent = picks.length ? picks.length + ' items, total ' + rs(total) + ' (before delivery)' : 'Nothing fits. Raise the budget.';
    $('#addall').disabled = !picks.length;
  }
  $('#use').onchange = $('#budget').oninput = draw;
  $('#addall').onclick = () => {
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
    picks.forEach(p => { if (!cart.some(i => i.id === p.id)) cart.push({ id: p.id, qty: 1 }); });
    try { localStorage.setItem(KEY, JSON.stringify(cart)); location.href = 'cart.html'; }
    catch (e) { $('#sum').textContent = 'Your browser blocked saving the bag.'; }
  };
  draw();
})();
