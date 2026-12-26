// Genereert public/embed/uk-airport-delays.html uit data/airport-delays-2026.json.
// Gebruik: node scripts/build-embed-airport-delays.mjs
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync("data/airport-delays-2026.json", "utf8"));
const base = fs.readFileSync("public/embed/eu261.html", "utf8").replace(/\r\n/g, "\n");
const head = base.slice(0, base.indexOf("</style>") + 8);
const rows = d.airports.map((a) => {
  const flights = a.arrivals.flights + a.departures.flights;
  const cancelled = a.arrivals.cancelled + a.departures.cancelled;
  const late3h = a.arrivals.late3h + a.departures.late3h;
  return {
    s: a.slug, n: a.name, f: flights,
    avg: +((a.arrivals.avgDelayMin * a.arrivals.flights + a.departures.avgDelayMin * a.departures.flights) / flights).toFixed(1),
    c: +(cancelled / flights * 100).toFixed(2),
    l: +(late3h / flights * 100).toFixed(2),
  };
}).sort((x, y) => x.n.localeCompare(y.n));
const html = `${head.replace("EU261 flight compensation calculator", "UK airport delay statistics " + d.year)}
</head>
<body>
<main class="card">
  <h1>How often is your UK airport late?</h1>
  <p class="sub">${d.period ?? d.year} figures from the UK Civil Aviation Authority punctuality data. Arrivals and departures combined.</p>
  <label for="ap">Airport</label>
  <select id="ap"></select>
  <div class="result" id="out" aria-live="polite"></div>
  <a class="cta" id="cta" href="https://amiowedcompensation.com/uk-airport-delays/" target="_blank" rel="noopener">See the full airport page</a>
  <p class="hint" style="margin-top:12px">Source: UK CAA punctuality statistics, ${d.period ?? d.year}. Averages weighted by flights. Statistics, not legal advice.</p>
  <p class="hint">Powered by <a href="https://amiowedcompensation.com" target="_blank" rel="noopener">AmIOwed</a></p>
</main>
<script>
(function(){
  var D = ${JSON.stringify(rows)};
  var ap=document.getElementById("ap"), out=document.getElementById("out"), cta=document.getElementById("cta");
  D.forEach(function(r,i){var o=document.createElement("option");o.value=i;o.textContent=r.n;ap.appendChild(o);});
  function n(x){return x.toLocaleString("en-GB");}
  function show(){
    var r=D[ap.value], one=Math.max(1,Math.round(100/(r.l+r.c)));
    out.className="result good";
    out.innerHTML='<p class="amount good">'+r.avg+' min</p><p class="verdict">average delay at '+r.n+'</p>'+
      '<p>'+r.c+'% of flights cancelled, '+r.l+'% more than 3 hours late. Roughly 1 flight in '+one+' is cancelled or over 3 hours late.</p>'+
      '<p class="caveat">Based on '+n(r.f)+' flights, ${d.period ?? d.year}.</p>';
    cta.href="https://amiowedcompensation.com/uk-airport-delays/"+r.s+"/";
    send();
  }
  function send(){if(window.parent===window)return;var h=document.body.scrollHeight;try{window.parent.postMessage({amiowedWidget:"uk-airport-delays",height:h},"*");}catch(e){}}
  ap.addEventListener("change",show);addEventListener("load",send);show();
})();
</script>
</body>
</html>
`;
fs.writeFileSync("public/embed/uk-airport-delays.html", html);
console.log("airports:", rows.length);
