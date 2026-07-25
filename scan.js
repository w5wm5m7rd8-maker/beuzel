// De Identiteitsscan — 10 vragen, 10 archetypes
// Inhoud 1-op-1 overgenomen van de bestaande site (ingeborgbeuzel.nl/de-scan)

const scanQuestions = [
  { id: 1, question: "Er ontstaat een verhit conflict in een groep. Wat doe je?", options: [
    { text: "Ik probeer de vrede te bewaren en een compromis te vinden.", archetype: "bemiddelaar" },
    { text: "Ik neem direct de leiding om het op te lossen.", archetype: "heerser" },
    { text: "Ik voel me ongemakkelijk en trek me stilletjes terug.", archetype: "slachtoffer" },
    { text: "Ik wijs anderen op hun fouten en onlogische argumenten.", archetype: "criticus" },
  ]},
  { id: 2, question: "Je hebt een ambitieus doel niet gehaald. Wat denk je?", options: [
    { text: "“Ik heb ook nooit geluk, alles zit me altijd tegen.”", archetype: "slachtoffer" },
    { text: "“Dit is onacceptabel, ik had beter moeten presteren.”", archetype: "perfectionist" },
    { text: "“Ik dwing het de volgende keer gewoon af.”", archetype: "heerser" },
    { text: "“Laat me eerst analyseren waar het precies misging.”", archetype: "overdenker" },
  ]},
  { id: 3, question: "Iemand komt een belangrijke afspraak niet na. Hoe reageer je?", options: [
    { text: "Ik laat duidelijk merken dat ik dit niet accepteer.", archetype: "heerser" },
    { text: "Ik zeg dat het niet erg is om de sfeer goed te houden.", archetype: "bemiddelaar" },
    { text: "Ik los het probleem wel weer voor diegene op.", archetype: "redder" },
    { text: "Ik trek mijn eigen plan en ga mijn eigen weg.", archetype: "rebel" },
  ]},
  { id: 4, question: "Je komt ergens binnen en de sfeer is ijzig. Wat doe je?", options: [
    { text: "Ik zoek direct uit wie of wat de oorzaak is.", archetype: "criticus" },
    { text: "Ik houd me op de vlakte en observeer van een afstand.", archetype: "vermijder" },
    { text: "Ik maak een grapje om de spanning te breken.", archetype: "bemiddelaar" },
    { text: "Ik pas mijn houding direct aan de ander aan.", archetype: "pleaser" },
  ]},
  { id: 5, question: "Hoe kijk jij naar regels en structuren?", options: [
    { text: "Regels zijn nodig om de orde te bewaken.", archetype: "heerser" },
    { text: "Ik volg mijn eigen regels; ik haat beperkingen.", archetype: "rebel" },
    { text: "Alles moet exact volgens de hoogste standaard gebeuren.", archetype: "perfectionist" },
    { text: "Ik voel me vaak het mikpunt van oneerlijke regels.", archetype: "slachtoffer" },
  ]},
  { id: 6, question: "Wat is jouw grootste valkuil in samenwerkingen?", options: [
    { text: "Dat ik te veel ja knik om gedoe te voorkomen.", archetype: "bemiddelaar" },
    { text: "Dat ik het eigenlijk altijd beter denk te weten.", archetype: "criticus" },
    { text: "Dat ik alle taken op me neem zodat ik onmisbaar ben.", archetype: "redder" },
    { text: "Dat ik me aanpas aan wat de ander wil.", archetype: "pleaser" },
  ]},
  { id: 7, question: "Wanneer voel jij je het meest in je kracht?", options: [
    { text: "Als ik een foutloos en kwalitatief resultaat lever.", archetype: "perfectionist" },
    { text: "Als ik merk dat anderen me aardig en fijn vinden.", archetype: "pleaser" },
    { text: "Als ik volledig autonoom en vrij kan handelen.", archetype: "rebel" },
    { text: "Als ik een complex probleem volledig doorzie.", archetype: "overdenker" },
  ]},
  { id: 8, question: "Je krijgt onverwachte kritiek op je werk. Wat doe je?", options: [
    { text: "Ik betrek het op mezelf en voel me diep gekwetst.", archetype: "slachtoffer" },
    { text: "Ik ga direct in de tegenaanval met feiten.", archetype: "criticus" },
    { text: "Ik probeer het meteen goed te maken met de ander.", archetype: "pleaser" },
    { text: "Ik haal mijn schouders op; het raakt me niet echt.", archetype: "vermijder" },
  ]},
  { id: 9, question: "Hoe ga je om met je eigen onzekerheden?", options: [
    { text: "Ik werk keihard om ze te maskeren of te verbeteren.", archetype: "perfectionist" },
    { text: "Ik blijf erover malen om te begrijpen waar ze vandaan komen.", archetype: "overdenker" },
    { text: "Ik deel ze in de hoop dat iemand me steunt.", archetype: "slachtoffer" },
    { text: "Ik negeer ze en ga liever anderen helpen met hun problemen.", archetype: "redder" },
  ]},
  { id: 10, question: "Wat is voor jou het belangrijkste in het leven?", options: [
    { text: "Het hebben van zekerheid en grip op de zaak.", archetype: "overdenker" },
    { text: "Mijn eigen vrijheid en onafhankelijkheid.", archetype: "rebel" },
    { text: "Het gevoel dat ik nuttig en waardevol ben voor anderen.", archetype: "redder" },
    { text: "Een leven zonder gedoe, ruzie of zware emoties.", archetype: "vermijder" },
  ]},
];

const scanResults = {
  overdenker: { title: "De Overdenker", subtitle: "Veiligheid door analyse",
    kern: "Je hoofd draait overuren. Je analyseert, twijfelt en zoekt naar 100% zekerheid voordat je handelt.",
    kracht: "Je bent scherp, intellectueel en ziet risico's die anderen over het hoofd zien.",
    schaduw: "Je raakt gevangen in 'paralysis by analysis'. Je intellectuele pantser beschermt je tegen fouten, maar houdt je ook gevangen in besluiteloosheid.",
    inzichtvraag: "Wat zou je doen als je wist dat je niet kon falen?" },
  pleaser: { title: "De Pleaser", subtitle: "Veiligheid door aanpassing",
    kern: "Je bent een meester in het peilen van de behoeften van anderen. Je zegt ja terwijl je nee voelt, puur om de verbinding niet te verliezen.",
    kracht: "Je bent empathisch, zorgzaam en kunt groepen harmoniseren.",
    schaduw: "Je verliest je eigen identiteit en behoeften uit het oog. Je cijfert jezelf weg tot er een gevoel van leegte of wrok ontstaat.",
    inzichtvraag: "Wie ben jij als je niemand meer tevreden hoeft te stellen?" },
  slachtoffer: { title: "Het Slachtoffer", subtitle: "Veiligheid door onschuld",
    kern: "Je hebt vaak het gevoel dat het leven je overkomt. Je ervaart een diepe machteloosheid en voelt je snel oneerlijk behandeld door de omstandigheden of anderen.",
    kracht: "Je bent zeer gevoelig en kunt de pijn in de wereld feilloos aanvoelen.",
    schaduw: "Je legt de verantwoordelijkheid voor jouw geluk buiten jezelf. Hierdoor blijf je steken in klagen in plaats van creëren.",
    inzichtvraag: "Welk klein deel van deze situatie kun jij wél beïnvloeden?" },
  heerser: { title: "De Heerser", subtitle: "Veiligheid door macht",
    kern: "Jij houdt de touwtjes graag strak in handen. Je schept orde in chaos en bepaalt de koers om te voorkomen dat dingen misgaan.",
    kracht: "Je bent daadkrachtig, verantwoordelijk en een natuurlijke leider.",
    schaduw: "Je controle kan verstikkend werken voor je omgeving. Achter de behoefte aan macht schuilt vaak angst om kwetsbaar of afhankelijk te zijn.",
    inzichtvraag: "Wat zou er gebeuren als je de controle eens volledig loslaat?" },
  rebel: { title: "De Rebel", subtitle: "Veiligheid door autonomie",
    kern: "Je zet je af tegen verwachtingen en regels. Voor jou is vrijheid heilig; zodra iemand druk op je uitoefent, gaan je hakken in het zand.",
    kracht: "Je bent authentiek, moedig en durft buiten de gebaande paden te treden.",
    schaduw: "Soms ben je 'tegen' om het tegen zijn, waardoor je kansen mist die eigenlijk goed voor je waren. Je onafhankelijkheid kan omslaan in isolatie.",
    inzichtvraag: "Vecht je voor je eigen vrijheid, of vecht je alleen tegen die van een ander?" },
  bemiddelaar: { title: "De Bemiddelaar", subtitle: "Veiligheid door harmonie",
    kern: "Conflict is jouw grootste vijand. Je bent constant bezig met het sussen van brandjes en het zoeken naar het midden om de vrede te bewaren.",
    kracht: "Je bent diplomatiek, geduldig en kunt tegenstellingen overbruggen.",
    schaduw: "Door confrontaties te mijden, blijven onderliggende problemen groeien. Je bent zo druk met de 'lieve vrede' dat de waarheid vaak onbesproken blijft.",
    inzichtvraag: "Welk conflict ben je nu aan het vermijden dat eigenlijk uitgesproken moet worden?" },
  criticus: { title: "De Criticus", subtitle: "Veiligheid door oordeel",
    kern: "Je ziet direct wat er niet klopt. Je bent streng voor jezelf en nog strenger voor de wereld om je heen. Alles moet aan een hoge standaard voldoen.",
    kracht: "Je hebt een feilloos oog voor kwaliteit en bent zeer integer.",
    schaduw: "Je oordeel werkt verlammend. Het doodt de creativiteit en spontaniteit, zowel bij jezelf als bij de mensen met wie je werkt.",
    inzichtvraag: "Kun je kijken naar wat er wél goed is, zonder direct de fout te benoemen?" },
  perfectionist: { title: "De Perfectionist", subtitle: "Veiligheid door foutloosheid",
    kern: "Je legt de lat extreem hoog. Alleen het allerbeste is goed genoeg; fouten voelen als persoonlijk falen.",
    kracht: "Uitmuntendheid, precisie en een enorme gedrevenheid.",
    schaduw: "Een constante innerlijke druk die leidt tot uitstelgedrag (uit angst dat het niet perfect wordt) of burn-out.",
    inzichtvraag: "Wat zou er gebeuren als je vandaag iets zou doen dat 'goed genoeg' is in plaats van perfect?" },
  vermijder: { title: "De Vermijder", subtitle: "Veiligheid door afstand",
    kern: "Als het spannend, emotioneel of confronterend wordt, trek jij je terug. Je houdt het liever luchtig of stelt moeilijke keuzes uit.",
    kracht: "Je kunt objectief blijven, bent onafhankelijk en raakt niet snel betrokken bij onnodig drama.",
    schaduw: "Een gebrek aan diepgang in relaties. Door weg te kijken van problemen, los je ze nooit echt op.",
    inzichtvraag: "Waar kijk je op dit moment het liefst van weg, en wat kost dat negeren je eigenlijk?" },
  redder: { title: "De Redder", subtitle: "Veiligheid door nuttigheid",
    kern: "Je bent altijd bezig de problemen van anderen op te lossen. Je voelt je pas veilig en waardevol als je onmisbaar bent voor iemand anders.",
    kracht: "Je bent actiegericht, behulpzaam en ziet direct wat er moet gebeuren.",
    schaduw: "Je houdt anderen onbewust klein door hun taken over te nemen. Ondertussen gebruik je het zorgen voor een ander als afleiding voor je eigen pijn.",
    inzichtvraag: "Wie ben jij nog als er even helemaal niemand is die jouw hulp nodig heeft?" },
};

(function () {
  const app = document.getElementById("scan-app");
  if (!app) return;

  let current = 0;
  let answers = [];

  function renderIntro() {
    app.innerHTML = `
      <div class="scan-intro">
        <div class="scan-intro-icon">✦</div>
        <h1>De Identiteitsscan</h1>
        <div style="margin-top:28px;">
          <p class="lede" style="max-width:none;">Ieder mens ontwikkelt onbewuste overlevingsstrategieën. Patronen die je ooit beschermden, maar die nu misschien in de weg staan. In de psychologie noemen we dit <strong style="color:var(--text);">archetypen</strong>: terugkerende rollen die je automatisch aanneemt in je dagelijks leven.</p>
          <p class="lede" style="max-width:none;">Deze scan bestaat uit <strong style="color:var(--text);">10 eerlijke situatievragen</strong>. Er zijn geen goede of foute antwoorden, alleen herkenning. Kies telkens het antwoord dat het dichtst bij jouw <em>eerste impuls</em> ligt, niet bij wat je zou willen kiezen.</p>
          <p class="lede" style="max-width:none;">Na afloop ontvang je inzicht in jouw <strong style="color:var(--text);">dominante archetype</strong>: de onbewuste rol die jouw gedrag, relaties en keuzes het meest stuurt, inclusief de kracht én de schaduwkant ervan.</p>
        </div>
        <button class="btn btn-primary btn-arrow" id="scan-start" style="margin-top:12px;">Start de Identiteitsscan</button>
        <p class="form-note">± 3 minuten · volledig gratis · geen account nodig</p>
      </div>
    `;
    document.getElementById("scan-start").addEventListener("click", () => {
      current = 0;
      answers = [];
      renderQuestion();
    });
  }

  function renderQuestion() {
    const q = scanQuestions[current];
    const percent = Math.round(((current + 1) / scanQuestions.length) * 100);
    const letters = ["A", "B", "C", "D"];

    app.innerHTML = `
      <div class="scan-progress-row">
        <span>Vraag ${current + 1} van ${scanQuestions.length}</span>
        <span>${percent}%</span>
      </div>
      <div class="scan-progress-track"><div class="scan-progress-fill" style="transform:scaleX(${percent / 100});"></div></div>
      <div class="scan-question reveal in">
        <h2>${q.question}</h2>
        <div class="scan-options">
          ${q.options.map((opt, i) => `
            <button class="scan-option" data-archetype="${opt.archetype}">
              <span class="scan-option-letter">${letters[i]}</span>
              <span>${opt.text}</span>
            </button>
          `).join("")}
        </div>
        ${current > 0 ? '<button class="btn btn-ghost scan-back" id="scan-prev">← Vorige vraag</button>' : ""}
      </div>
    `;

    app.querySelectorAll(".scan-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.querySelectorAll(".scan-option").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        setTimeout(() => {
          answers[current] = btn.dataset.archetype;
          if (current < scanQuestions.length - 1) {
            current += 1;
            renderQuestion();
          } else {
            renderResult();
          }
        }, 300);
      });
    });

    const prevBtn = document.getElementById("scan-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        current -= 1;
        renderQuestion();
      });
    }

    window.scrollTo({ top: app.offsetTop - 100, behavior: "smooth" });
  }

  function computeResult() {
    const counts = {};
    answers.forEach((a) => { counts[a] = (counts[a] || 0) + 1; });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const dominant = sorted[0][0];
    const secondary = sorted.length > 1 && sorted[0][1] === sorted[1][1] ? sorted[1][0] : null;
    return { dominant, secondary };
  }

  function renderResult() {
    const { dominant, secondary } = computeResult();
    const result = scanResults[dominant];

    app.innerHTML = `
      <div class="scan-result-header reveal in">
        <div class="scan-intro-icon">✓</div>
        <div class="scan-result-eyebrow">Jouw dominante archetype</div>
        <h2>${result.title}</h2>
        <p class="scan-result-subtitle">"${result.subtitle}"</p>
        ${secondary ? `<p class="scan-result-secondary">Mengvorm met: <strong style="color:var(--text);">${scanResults[secondary].title}</strong></p>` : ""}
      </div>

      <div class="scan-result-card reveal in">
        <div class="scan-result-block">
          <h4>De kern</h4>
          <p style="color:var(--text-muted);">${result.kern}</p>
        </div>
        <div class="scan-result-split">
          <div class="kracht">
            <h4>Jouw kracht</h4>
            <p>${result.kracht}</p>
          </div>
          <div>
            <h4>De schaduwkant</h4>
            <p style="color:var(--text-muted);">${result.schaduw}</p>
          </div>
        </div>
        <div class="scan-insight">
          <div class="label">Inzichtvraag</div>
          <p>${result.inzichtvraag}</p>
        </div>
      </div>

      <div class="scan-upsell reveal in">
        <p>Wil je dieper graven in je patronen?</p>
        <p>De online cursus Schaduwwerk helpt je jouw archetype te transformeren.</p>
        <div class="scan-upsell-actions">
          <a href="cursussen.html" class="btn btn-primary btn-arrow">Bekijk de cursus Schaduwwerk</a>
          <button class="btn btn-ghost" id="scan-restart">Opnieuw doen</button>
        </div>
      </div>
    `;

    document.getElementById("scan-restart").addEventListener("click", () => {
      current = 0;
      answers = [];
      renderIntro();
      window.scrollTo({ top: app.offsetTop - 100, behavior: "smooth" });
    });

    window.scrollTo({ top: app.offsetTop - 100, behavior: "smooth" });
  }

  renderIntro();
})();
