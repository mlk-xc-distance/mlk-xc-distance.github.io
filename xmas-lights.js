/* Holiday lights: a string of bulbs across the top of the page.
   Shows Nov 28 through Jan 6 on its own. Test any time with ?lights=on, or hide with ?lights=off.
   To remove for good: delete this file and the <script src=".../xmas-lights.js"> line from each page.
   A page can decide for itself: set window.XMAS_LIGHTS_MANUAL = true before this script, then call
   window.showXmasLights() when it wants them (signup.html does this while a holiday event is upcoming). */
(function () {
  var q = new URLSearchParams(location.search).get('lights');
  var manual = window.XMAS_LIGHTS_MANUAL === true;
  var d = new Date(), y = d.getFullYear();
  var inSeason = d >= new Date(y, 10, 28) || d <= new Date(y, 0, 6, 23, 59);
  if (q === 'off' || (!manual && q !== 'on' && !inSeason)) return;

  var colors = ['#ff4b4b', '#ffc83d', '#3ddc84', '#4aa8ff'], W = 90, SWAGS = 4, H = 32;
  var wire = '', bulbs = '';
  for (var s = 0; s < SWAGS; s++) {
    var x0 = s * W;
    wire += 'M' + x0 + ' 3Q' + (x0 + W / 2) + ' 21 ' + (x0 + W) + ' 3';
    [0.25, 0.5, 0.75].forEach(function (t, i) {
      var x = x0 + W * t, yw = Math.pow(1 - t, 2) * 3 + 2 * t * (1 - t) * 21 + t * t * 3;
      var c = colors[(s * 3 + i) % colors.length], by = yw + 2;
      bulbs +=
        '<circle cx="' + x + '" cy="' + (by + 7) + '" r="9" fill="' + c + '" opacity=".22"/>' +
        '<rect x="' + (x - 2) + '" y="' + (by - 1) + '" width="4" height="4" rx="1" fill="#1d3b2a"/>' +
        '<path d="M' + (x - 3.6) + ' ' + (by + 2.5) + 'Q' + (x - 4.6) + ' ' + (by + 10) + ' ' + x + ' ' + (by + 13.5) +
        'Q' + (x + 4.6) + ' ' + (by + 10) + ' ' + (x + 3.6) + ' ' + (by + 2.5) + 'Z" fill="' + c + '"/>' +
        '<ellipse cx="' + (x - 1.3) + '" cy="' + (by + 6) + '" rx="1" ry="2.2" fill="#fff" opacity=".55"/>';
    });
  }
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W * SWAGS + '" height="' + H + '" viewBox="0 0 ' + W * SWAGS + ' ' + H + '">' +
    '<path d="' + wire + '" fill="none" stroke="#2f8f57" stroke-width="1.6" stroke-linecap="round"/>' + bulbs + '</svg>';

  var added = false;
  function add() {
    if (added) return; added = true;
    var el = document.createElement('div');
    el.id = 'xmasLights';
    el.setAttribute('aria-hidden', 'true');
    var hdr = document.querySelector('header');
    var bg = hdr ? getComputedStyle(hdr).backgroundColor : '';
    if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = '#0f1d4a';
    el.style.cssText = 'height:' + H + 'px;width:100%;pointer-events:none;background-color:' + bg +
      ';background-image:url("data:image/svg+xml;utf8,' + encodeURIComponent(svg) + '");background-repeat:repeat-x;background-position:left top;';
    var st = document.createElement('style');
    st.textContent = '@media print{#xmasLights{display:none!important}}';
    document.head.appendChild(st);
    document.body.insertBefore(el, hdr || document.body.firstChild);
  }
  if (manual) { window.showXmasLights = function () { if (document.body) add(); else document.addEventListener('DOMContentLoaded', add); }; return; }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
