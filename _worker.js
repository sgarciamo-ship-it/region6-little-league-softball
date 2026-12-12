export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const type = response.headers.get("content-type") || "";
    if (!type.includes("text/html")) return response;

    const css = `
      .r6-route-wrap{margin-top:26px}
      .r6-route-flow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:24px;align-items:center}
      .r6-route-step{background:#111944;color:#fff;border:2px solid #d6e52c;border-radius:18px;padding:24px 12px;text-align:center;min-height:112px;display:flex;flex-direction:column;justify-content:center;gap:12px;box-shadow:0 12px 28px #10194418}
      .r6-route-step small{color:#d6e52c;font-weight:900;letter-spacing:.14em;font-size:11px}
      .r6-route-step strong{font-size:17px;line-height:1.2}
      .r6-route-step.final{border-color:#ed4b91}.r6-route-step.final small{color:#f49ac4}
      .r6-route-caption{text-align:center;color:#667085;font-size:13px;line-height:1.6;margin:18px auto 0;max-width:900px}
      .r6phase-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin:24px 0}
      .r6phase-card{background:#111944;color:#fff;border:1px solid #d6e52c;border-radius:16px;padding:20px 15px;min-height:145px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:12px;scroll-margin-top:100px}
      .r6phase-card small{color:#d6e52c;font-weight:900;letter-spacing:.14em;font-size:10px}
      .r6phase-card strong{font-size:17px;line-height:1.2}
      .r6phase-card a{color:#9fe7ff;font-size:11px;font-weight:800;text-decoration:none}
      .r6phase-card a:focus-visible{outline:2px solid #fff;outline-offset:3px}
      .r6cal-intro{max-width:900px}
      .r6cal-legend{display:flex;flex-wrap:wrap;gap:10px 18px;margin:22px 0}
      .r6cal-legend span{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:#536078;font-weight:700}
      .r6dot{width:9px;height:9px;border-radius:50%;display:inline-block}
      .r6months{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
      .r6month{background:#fff;border:1px solid #e1e6ef;border-radius:17px;padding:17px;box-shadow:0 8px 24px #1019440a;min-width:0}
      .r6month h3{font-size:15px;letter-spacing:.06em;color:#111944;margin:0 0 13px}
      .r6days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
      .r6days span{min-width:0;text-align:center;padding:7px 1px;font-size:11px}
      .r6days .dow{font-size:9px;font-weight:900;color:#7a8498;letter-spacing:.04em}
      .r6days .day{background:#f5f7fb;border-radius:7px;color:#26324e;min-height:30px;display:grid;place-items:center;font-size:11px}
      .r6days .blank{background:transparent}
      .r6cal-note{margin-top:18px;color:#68748a;font-size:12px}
      .r6cal-status{margin:0 0 18px;padding:12px 15px;border-left:4px solid #239dd1;background:#f2f6fb;border-radius:0 10px 10px 0;color:#536078;font-size:12px}
      @media(max-width:850px){.r6phase-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.r6months{grid-template-columns:repeat(2,minmax(0,1fr))}.r6-route-flow{grid-template-columns:1fr;gap:10px}.r6-route-step{min-height:78px}.r6-route-step:not(:last-child):after{content:"↓";color:#a2b35a;font-size:20px}}
      @media(max-width:520px){.r6phase-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.r6phase-card{padding:13px;min-height:118px}.r6phase-card strong{font-size:14px}.r6months{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.r6month{padding:8px}.r6month h3{font-size:12px;margin-bottom:8px}.r6days{gap:2px}.r6days .dow{font-size:8px;padding:4px 0}.r6days .day{min-height:25px;font-size:10px;border-radius:5px}}
    `;

    const routePhases = [
      { number: "01", name: "Serie Distrital" },
      { number: "02", name: "Serie Regional" },
      { number: "03", name: "Serie Nacional" },
      { number: "04", name: "Serie Latino" },
      { number: "05", name: "Serie Mundial" }
    ];

    const pathHtml = `
      <div class="eyebrow">05 · Ruta oficial de clasificación · Región 6</div>
      <h2>Las fases del camino.</h2>
      <p class="lead">La ruta competitiva de Little League Softball para Región 6 se organiza en cinco fases consecutivas. El catálogo de fases y esta ruta comparten una sola secuencia oficial.</p>
      <div class="r6-route-wrap">
        <div class="r6-route-flow" aria-label="Ruta oficial 2027: Distrital, Regional, Nacional, Latino y Mundial">
          ${routePhases.map(phase => '<div class="r6-route-step' + (phase.number === "05" ? ' final' : '') + '" id="fase-' + phase.number + '"><small>FASE ' + phase.number + '</small><strong>' + phase.name.toUpperCase() + '</strong></div>').join('')}
        </div>
        <p class="r6-route-caption">Orden oficial: Serie Distrital → Serie Regional → Serie Nacional → Serie Latino → Serie Mundial. Cada avance depende de la clasificación correspondiente; las fechas y sedes se publicarán en el Calendario 2027 cuando sean confirmadas.</p>
      </div>
      <div class="route-actions"><a class="btn" href="#phases">Ver catálogo de fases</a><a class="btn" href="#calendar">Consultar Calendario 2027</a></div>`;

    const calendarHtml = `
      <div class="eyebrow">12 · Calendario competitivo</div>
      <h2>Calendario 2027.</h2>
      <p class="lead r6cal-intro">Calendario anual de Región 6 Little League Softball. Aquí concentraremos las fechas de cada etapa competitiva conforme sean confirmadas oficialmente.</p>
      <div class="r6cal-status">Vista anual completa: se muestran todos los días de los 12 meses de 2027. Las fechas de competencia se publicarán aquí cuando estén confirmadas oficialmente.</div>
      <div class="r6months" id="r6months" aria-label="Calendario mensual de 2027"></div>
      <p class="r6cal-note">Las fechas de competencia se agregarán cuando sean confirmadas por las autoridades correspondientes. La cuadrícula muestra todos los días de cada mes, de lunes a domingo.</p>
      <script>
      (() => {
        const root = document.getElementById('r6months');
        if (!root || root.dataset.ready) return;
        root.dataset.ready = '1';
        const months = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
        const days = ['LUN','MAR','MIÉ','JUE','VIE','SÁB','DOM'];
        root.innerHTML = months.map((name, month) => {
          const first = (new Date(Date.UTC(2027, month, 1)).getUTCDay() + 6) % 7;
          const count = new Date(Date.UTC(2027, month + 1, 0)).getUTCDate();
          const cells = days.map(d => '<span class="dow">' + d + '</span>').join('');
          const blanks = Array(first).fill('<span class="day blank"></span>').join('');
          const nums = Array.from({length: count}, (_, i) => '<span class="day">' + (i + 1) + '</span>').join('');
          const used = first + count;
          const trailing = Array((7 - used % 7) % 7).fill('<span class="day blank"></span>').join('');
          return '<article class="r6month"><h3>' + name + ' 2027</h3><div class="r6days">' + cells + blanks + nums + trailing + '</div></article>';
        }).join('');
      })();
      </script>`;


    const phaseCatalogHtml = `
      <div class="eyebrow">06 · Catálogo oficial de fases</div>
      <h2>Catálogo de fases.</h2>
      <p class="lead">Este catálogo concentra la referencia de cada fase. La ruta anterior muestra la secuencia completa; ambas secciones utilizan el mismo orden oficial.</p>
      <div class="r6phase-grid">
        <article class="r6phase-card" id="fase-catalogo-01"><small>FASE 01</small><strong>Serie Distrital</strong><a href="#fase-01">Ubicar en la ruta ↑</a></article>
        <article class="r6phase-card" id="fase-catalogo-02"><small>FASE 02</small><strong>Serie Regional</strong><a href="#fase-02">Ubicar en la ruta ↑</a></article>
        <article class="r6phase-card" id="fase-catalogo-03"><small>FASE 03</small><strong>Serie Nacional</strong><a href="#fase-03">Ubicar en la ruta ↑</a></article>
        <article class="r6phase-card" id="fase-catalogo-04"><small>FASE 04</small><strong>Serie Latino</strong><a href="#fase-04">Ubicar en la ruta ↑</a></article>
        <article class="r6phase-card" id="fase-catalogo-05"><small>FASE 05</small><strong>Serie Mundial</strong><a href="#fase-05">Ubicar en la ruta ↑</a></article>
      </div>
      <p class="r6cal-note">Las fechas, sedes y requisitos se publicarán en el Calendario 2027 cuando estén confirmados oficialmente. No se agregan datos tentativos.</p>
      <div class="route-actions"><a class="btn" href="#calendar">Consultar Calendario 2027</a></div>`;
    return new HTMLRewriter()
      .on("head", { element(el) { el.append("<style>" + css + "</style>", { html: true }); } })
      .on("section#path", { element(el) {
        el.setInnerContent(pathHtml, { html: true });
        el.after('<section class="page section" id="phases" tabindex="-1">' + phaseCatalogHtml + '</section>', { html: true });
      } })
      .on("nav.mainnav", { element(el) {
        el.append('<a href="#phases">Catálogo de fases</a>', { html: true });
      } })
      .on('a[href="#path"]', { element(el) {
        el.setInnerContent("Ruta de clasificación 2027");
      } })
      .on("a[href=\"#calendar\"]", { element(el) {
        el.setInnerContent("Calendario 2027");
      } })
      .on("section#calendar", { element(el) { el.setInnerContent(calendarHtml, { html: true }); } })
      .transform(response);
  }
};