// Ekrani aplikacije
const welcomeScreen = document.getElementById('welcome-screen');
const currentCupScreen = document.getElementById('current-cup-screen');
const ageDashboardScreen = document.getElementById('age-dashboard-screen');
const subPageScreen = document.getElementById('sub-page-screen');
const historyScreen = document.getElementById('history-screen');
const trophyRoomScreen = document.getElementById('trophy-room-screen');

const mainTitleYear = document.getElementById('main-title-year');
const currentYearPlaceholders = document.querySelectorAll('.current-year-placeholder');

const ageSelect = document.getElementById('age-select');
const dashboardTitle = document.getElementById('dashboard-title');
const subPageTitle = document.getElementById('sub-page-title');

const btnCurrentCup = document.getElementById('nav-current-cup');
const btnHistory = document.getElementById('nav-history');
const btnTrophyRoom = document.getElementById('nav-trophy-room');

const btnBackHome1 = document.getElementById('back-to-home-1');
const btnBackHome2 = document.getElementById('back-to-home-2');
const btnBackHome3 = document.getElementById('back-to-home-3');
const btnBackToAgeSelect = document.getElementById('back-to-age-select');
const btnBackToDashboard = document.getElementById('back-to-dashboard');

const btnUnosEkipa = document.getElementById('btn-unos-ekipa');
const btnGrupnaFaza = document.getElementById('btn-grupna-faza');
const btnTabela = document.getElementById('btn-tabela');
const btnEliminacionaFaza = document.getElementById('btn-eliminaciona-faza');

// KONTEJNERI PODSTRANICA
const teamsManagerContainer = document.getElementById('teams-manager-container');
const groupsManagerContainer = document.getElementById('groups-manager-container');
const resultsTablesContainer = document.getElementById('results-tables-container');
const bracketContainer = document.getElementById('bracket-container');

// KONTROLE ZA UNOS EKIPA
const teamNameInput = document.getElementById('team-name-input');
const teamCityInput = document.getElementById('team-city-input');
const btnSaveNewTeam = document.getElementById('btn-save-new-team');
const teamsTableBody = document.getElementById('teams-table-body');
const noTeamsPlaceholder = document.getElementById('no-teams-placeholder');

// KONTROLE ZA UPRAVLJANJE GRUPAMA
const groupCountSelect = document.getElementById('group-count-select');
const teamsPerGroupInput = document.getElementById('teams-per-group-input');
const btnGenerateGroups = document.getElementById('btn-generate-groups');
const btnSaveGroupsStructure = document.getElementById('btn-save-groups-structure');
const groupsDisplayWrapper = document.getElementById('groups-display-wrapper');

// KONTROLE ZA RASPODELU UTAKMICA
const groupMatchesManagementBox = document.getElementById('group-matches-management-box');
const matchesByGroupsContainer = document.getElementById('matches-by-groups-container');
const btnResetMatches = document.getElementById('btn-reset-matches');
const btnSaveAllResults = document.getElementById('btn-save-all-results');

const editTeamModal = document.getElementById('edit-team-modal');
const editTeamNameInput = document.getElementById('edit-team-name-input');
const editTeamCityInput = document.getElementById('edit-team-city-input');
const btnEditCancel = document.getElementById('btn-edit-cancel');
const btnEditConfirm = document.getElementById('btn-edit-confirm');

// ISTORIJA, ARHIVA I KANTA ZA SMEĆE
const historyItemsContainer = document.getElementById('history-items-container');
const adminTrashBinPanel = document.getElementById('admin-trash-bin-panel');
const trashItemsContainer = document.getElementById('trash-items-container');
const adminArchivePanel = document.getElementById('admin-archive-panel');
const newCupYearInput = document.getElementById('new-cup-year-input');
const btnArchiveSeason = document.getElementById('btn-archive-season');

const historyViewModal = document.getElementById('history-view-modal');
const historyModalTitle = document.getElementById('history-modal-title');
const historyModalContent = document.getElementById('history-modal-content');
const btnHistoryModalClose = document.getElementById('btn-history-modal-close');

// PROMENLJIVE ZA RUČNI UNOS ISTORIJE
const manualOldYearInput = document.getElementById('manual-old-year-input');
const btnManualHistoryTrigger = document.getElementById('btn-manual-history-trigger');
const manualHistoryModal = document.getElementById('manual-history-modal');
const lblManualModalYear = document.getElementById('lbl-manual-modal-year');
const manualTeamName = document.getElementById('manual-team-name');
const manualTeamCity = document.getElementById('manual-team-city');
const manualTeamAge = document.getElementById('manual-team-age');
const btnManualAddTeamList = document.getElementById('btn-manual-add-team-list');
const manualTemporaryTeamsList = document.getElementById('manual-temporary-teams-list');
const btnManualModalCancel = document.getElementById('btn-manual-modal-cancel');
const btnManualModalSave = document.getElementById('btn-manual-modal-save');

const btnAdminLoginTrigger = document.getElementById('btn-admin-login-trigger');
const adminLockIcon = document.getElementById('admin-lock-icon');
const adminLockText = document.getElementById('admin-lock-text');
const loginModal = document.getElementById('login-modal');
const adminPasswordInput = document.getElementById('admin-password-input');
const btnModalCancel = document.getElementById('btn-modal-cancel');
const btnModalConfirm = document.getElementById('btn-modal-confirm');

// --- BAZE PODATAKA ---
let tekuciKupGodina = localStorage.getItem('tekuciKupGodina') || "2026";

if (!localStorage.getItem('sveEkipeBaza')) {
  localStorage.setItem('sveEkipeBaza', JSON.stringify([]));
}

let istorijaKupovaBaza = JSON.parse(localStorage.getItem('istorijaKupovaBaza')) || [];
let kantaKupovaBaza = JSON.parse(localStorage.getItem('kantaKupovaBaza')) || [];
let sveEkipeBaza = JSON.parse(localStorage.getItem('sveEkipeBaza'));
let grupeBaza = JSON.parse(localStorage.getItem('grupeBaza')) || [];
let utakmiceGrupneBaza = JSON.parse(localStorage.getItem('utakmiceGrupneBaza')) || [];

let jeAdminPrijavljen = false; 
let trenutnoSelektovanoGodiste = "";
let idEkipeZaIzmenu = null;

let privremeneEkipeZaStariKup = [];
let godinaStarogKupaZaUnos = null;
let lokalniRasporedGrupa = []; 

// Pomoćne generacije
function popuniGeneracije(selectElement, maksimalnaGodina) {
  selectElement.innerHTML = "";
  const defaultOpt = document.createElement('option');
  defaultOpt.value = ""; defaultOpt.disabled = true; defaultOpt.selected = true;
  defaultOpt.innerText = "-- Izaberi generaciju --";
  selectElement.appendChild(defaultOpt);

  const krajnjaGodina = parseInt(maksimalnaGodina);
  for (let god = 2010; god <= krajnjaGodina; god++) {
    const opt = document.createElement('option');
    opt.value = god.toString();
    opt.innerText = `${god}. godište`;
    selectElement.appendChild(opt);
  }
}

function osveziPrikazGodina() {
  mainTitleYear.innerText = tekuciKupGodina;
  currentYearPlaceholders.forEach(el => el.innerText = tekuciKupGodina);
  localStorage.setItem('tekuciKupGodina', tekuciKupGodina);
  popuniGeneracije(ageSelect, tekuciKupGodina);
}

function sacuvajEkipeULocalStorage() {
  localStorage.setItem('sveEkipeBaza', JSON.stringify(sveEkipeBaza));
}

function osveziDugmadPoStatusu() {
  const adminButtons = document.querySelectorAll('.admin-only');
  if (!jeAdminPrijavljen) {
    btnAdminLoginTrigger.classList.remove('unlocked-status');
    adminLockIcon.innerText = "🔐"; adminLockText.innerText = "Admin Prijava";
    adminArchivePanel.classList.add('hidden'); adminTrashBinPanel.classList.add('hidden');
    adminButtons.forEach(btn => btn.classList.add('hidden'));
  } else {
    btnAdminLoginTrigger.classList.add('unlocked-status');
    adminLockIcon.innerText = "🔓"; adminLockText.innerText = "Odjavi se";
    adminArchivePanel.classList.remove('hidden');
    if (kantaKupovaBaza.length > 0) adminTrashBinPanel.classList.remove('hidden');
    else adminTrashBinPanel.classList.add('hidden');
    adminButtons.forEach(btn => btn.classList.remove('hidden'));
  }
}

function sakriSveEkrane() {
  welcomeScreen.classList.add('hidden'); currentCupScreen.classList.add('hidden');
  ageDashboardScreen.classList.add('hidden'); subPageScreen.classList.add('hidden');
  historyScreen.classList.add('hidden'); trophyRoomScreen.classList.add('hidden');
  teamsManagerContainer.classList.add('hidden'); groupsManagerContainer.classList.add('hidden');
  resultsTablesContainer.classList.add('hidden'); bracketContainer.classList.add('hidden');
}

function prikaziEkipeZaSelektovanoGodiste() {
  const filtriraneEkipe = sveEkipeBaza.filter(ekipa => ekipa.godiste === trenutnoSelektovanoGodiste);
  teamsTableBody.innerHTML = "";
  if (filtriraneEkipe.length === 0) {
    noTeamsPlaceholder.classList.remove('hidden');
  } else {
    noTeamsPlaceholder.classList.add('hidden');
    filtriraneEkipe.forEach(ekipa => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${ekipa.ime}</strong></td>
        <td>${ekipa.mesto}</td>
        <td><span style="background: #ffcc00; color:#000; padding:2px 6px; font-weight:bold; border-radius:4px;">${ekipa.godiste}.</span></td>
        <td style="text-align: center;">
          <button class="action-btn edit" onclick="otvoriModalZaIzmenu(${ekipa.id})" title="Izmeni ekipu">📝</button>
          <button class="action-btn delete" onclick="obrisiEkipuIzBaze(${ekipa.id})" title="Obriši ekipu">❌</button>
        </td>
      `;
      teamsTableBody.appendChild(tr);
    });
  }
}

btnSaveNewTeam.addEventListener('click', () => {
  const ime = teamNameInput.value.trim(); const mesto = teamCityInput.value.trim();
  if (!ime || !mesto) { alert("Greška! Polja ne smeju biti prazna."); return; }
  sveEkipeBaza.push({ id: Date.now(), ime, mesto, godiste: trenutnoSelektovanoGodiste });
  sacuvajEkipeULocalStorage();
  teamNameInput.value = ""; teamCityInput.value = ""; teamNameInput.focus();
  prikaziEkipeZaSelektovanoGodiste();
});

window.obrisiEkipuIzBaze = function(id) {
  if (confirm("Da li ste sigurni da želite da obrišete ovu ekipu sa turnira?")) {
    sveEkipeBaza = sveEkipeBaza.filter(ekipa => ekipa.id !== id);
    sacuvajEkipeULocalStorage();
    grupeBaza.forEach(g => { if(g.godiste === trenutnoSelektovanoGodiste) g.raspored = g.raspored.filter(r => r.ekipaId !== id); });
    localStorage.setItem('grupeBaza', JSON.stringify(grupeBaza));
    utakmiceGrupneBaza = utakmiceGrupneBaza.filter(u => u.domacinId !== id && u.gostId !== id);
    localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
    prikaziEkipeZaSelektovanoGodiste();
  }
};

window.otvoriModalZaIzmenu = function(id) {
  const ekipa = sveEkipeBaza.find(e => e.id === id);
  if (ekipa) {
    idEkipeZaIzmenu = id; editTeamNameInput.value = ekipa.ime; editTeamCityInput.value = ekipa.mesto;
    editTeamModal.classList.remove('hidden');
  }
};

btnEditCancel.addEventListener('click', () => { editTeamModal.classList.add('hidden'); idEkipeZaIzmenu = null; });
btnEditConfirm.addEventListener('click', () => {
  const novoIme = editTeamNameInput.value.trim(); const novoMesto = editTeamCityInput.value.trim();
  if (!novoIme || !novoMesto) { alert("Polja ne smeju biti prazna!"); return; }
  const ekipaIndex = sveEkipeBaza.findIndex(e => e.id === idEkipeZaIzmenu);
  if (ekipaIndex !== -1) {
    sveEkipeBaza[ekipaIndex].ime = novoIme; sveEkipeBaza[ekipaIndex].mesto = novoMesto;
    sacuvajEkipeULocalStorage(); editTeamModal.classList.add('hidden'); idEkipeZaIzmenu = null;
    prikaziEkipeZaSelektovanoGodiste(); 
  }
});

// --- LOGIKA ZA RAD SA GRUPAMA I ŽREBANJEM ---
function ucitajStrukturuGrupaIzBaze() {
  const podaciZaGodiste = grupeBaza.find(g => g.godiste === trenutnoSelektovanoGodiste);
  const aktivneEkipe = sveEkipeBaza.filter(e => e.godiste === trenutnoSelektovanoGodiste);
  lokalniRasporedGrupa = [];

  if (podaciZaGodiste) {
    groupCountSelect.value = podaciZaGodiste.konfiguracija.brojGrupa;
    teamsPerGroupInput.value = podaciZaGodiste.konfiguracija.maksEkipa;
    aktivneEkipe.forEach(ekipa => {
      const nadjenRaspored = podaciZaGodiste.raspored.find(r => r.ekipaId === ekipa.id);
      lokalniRasporedGrupa.push({ ekipaId: ekipa.id, ime: ekipa.ime, mesto: ekipa.mesto, grupa: nadjenRaspored ? nadjenRaspored.grupa : "NERASPOREĐENO" });
    });
  } else {
    aktivneEkipe.forEach(ekipa => { lokalniRasporedGrupa.push({ ekipaId: ekipa.id, ime: ekipa.ime, mesto: ekipa.mesto, grupa: "NERASPOREĐENO" }); });
  }
  isrtajGrupeUPanelu(); prikaziUtakmiceGrupneFaze();
}

btnGenerateGroups.addEventListener('click', () => {
  const brojGrupa = parseInt(groupCountSelect.value); const maksPoGrupi = parseInt(teamsPerGroupInput.value);
  let ekipeZaMesanje = lokalniRasporedGrupa.map(e => ({...e, grupa: "NERASPOREĐENO"}));
  if (ekipeZaMesanje.length === 0) { alert("Nema unetih ekipa za ovo godište!"); return; }

  for (let i = ekipeZaMesanje.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ekipeZaMesanje[i], ekipeZaMesanje[j]] = [ekipeZaMesanje[j], ekipeZaMesanje[i]];
  }

  const slovaGrupa = [];
  for (let g = 0; g < brojGrupa; g++) slovaGrupa.push(String.fromCharCode(65 + g));

  let brojaciGrupa = {}; slovaGrupa.forEach(s => brojaciGrupa[s] = 0);
  let tekuciIndeksGrupe = 0;

  ekipeZaMesanje.forEach(ekipa => {
    let dodeljeno = false; let pokusaji = 0;
    while (!dodeljeno && pokusaji < slovaGrupa.length) {
      let potencijalnaGrupa = slovaGrupa[tekuciIndeksGrupe];
      if (brojaciGrupa[potencijalnaGrupa] < maksPoGrupi) {
        ekipa.grupa = potencijalnaGrupa; brojaciGrupa[potencijalnaGrupa]++; dodeljeno = true;
      }
      tekuciIndeksGrupe = (tekuciIndeksGrupe + 1) % slovaGrupa.length; pokusaji++;
    }
  });
  lokalniRasporedGrupa = ekipeZaMesanje; isrtajGrupeUPanelu();
});

window.promeniGrupuEkipiRucno = function(ekipaId, novaGrupa) {
  const maksPoGrupi = parseInt(teamsPerGroupInput.value);
  if (novaGrupa !== "NERASPOREĐENO") {
    const brojTrenutnih = lokalniRasporedGrupa.filter(e => e.grupa === novaGrupa && e.ekipaId !== ekipaId).length;
    if (brojTrenutnih >= maksPoGrupi) { alert(`Grupa ${novaGrupa} je puna!`); isrtajGrupeUPanelu(); return; }
  }
  const index = lokalniRasporedGrupa.findIndex(e => e.ekipaId === ekipaId);
  if (index !== -1) lokalniRasporedGrupa[index].grupa = novaGrupa;
  isrtajGrupeUPanelu();
};

function isrtajGrupeUPanelu() {
  groupsDisplayWrapper.innerHTML = "";
  const brojGrupa = parseInt(groupCountSelect.value);
  const slovaGrupa = [];
  for (let g = 0; g < brojGrupa; g++) slovaGrupa.push(String.fromCharCode(65 + g));

  slovaGrupa.forEach(slovo => {
    const card = document.createElement('div'); card.className = "group-panel-card"; card.innerHTML = `<h4>Grupa ${slovo}</h4>`;
    const listContainer = document.createElement('div'); listContainer.className = "group-teams-list-box";
    const ekipeUGrupi = lokalniRasporedGrupa.filter(e => e.grupa === slovo);
    
    if (ekipeUGrupi.length === 0) {
      listContainer.innerHTML = `<p class="empty-table-text" style="padding:5px 0;">Nema ekipa.</p>`;
    } else {
      ekipeUGrupi.forEach(e => {
        const row = document.createElement('div'); row.className = "group-team-row-item";
        row.innerHTML = `
          <span><strong>${e.ime}</strong> <small>(${e.mesto})</small></span>
          <select class="group-selector-inline" onchange="promeniGrupuEkipiRucno(${e.ekipaId}, this.value)">
            ${slovaGrupa.map(s => `<option value="${s}" ${s === slovo ? 'selected' : ''}>Grupa ${s}</option>`).join('')}
            <option value="NERASPOREĐENO">Izbaci</option>
          </select>
        `;
        listContainer.appendChild(row);
      });
    }
    card.appendChild(listContainer); groupsDisplayWrapper.appendChild(card);
  });
}

btnSaveGroupsStructure.addEventListener('click', () => {
  const brojGrupa = parseInt(groupCountSelect.value); const maksPoGrupi = parseInt(teamsPerGroupInput.value);
  const noviPodaci = { godiste: trenutnoSelektovanoGodiste, konfiguracija: { brojGrupa, maksEkipa: maksPoGrupi }, raspored: lokalniRasporedGrupa.map(e => ({ ekipaId: e.ekipaId, grupa: e.grupa })) };

  grupeBaza = grupeBaza.filter(g => g.godiste !== trenutnoSelektovanoGodiste); grupeBaza.push(noviPodaci);
  localStorage.setItem('grupeBaza', JSON.stringify(grupeBaza));
  utakmiceGrupneBaza = utakmiceGrupneBaza.filter(u => u.godiste !== trenutnoSelektovanoGodiste);

  const slovaGrupa = [];
  for (let g = 0; g < brojGrupa; g++) slovaGrupa.push(String.fromCharCode(65 + g));

  slovaGrupa.forEach(slovo => {
    const ekipeUGrupi = lokalniRasporedGrupa.filter(e => e.grupa === slovo);
    if (ekipeUGrupi.length < 2) return;

    let listaEkipa = [...ekipeUGrupi];
    if (listaEkipa.length % 2 !== 0) listaEkipa.push({ ekipaId: "slobodan", ime: "Slobodan", mesto: "-" });

    const brojKola = listaEkipa.length - 1;
    for (let kolo = 0; kolo < brojKola; kolo++) {
      for (let i = 0; i < listaEkipa.length / 2; i++) {
        const domacin = listaEkipa[i]; const gost = listaEkipa[listaEkipa.length - 1 - i];
        if (domacin.ekipaId !== "slobodan" && gost.ekipaId !== "slobodan") {
          utakmiceGrupneBaza.push({
            id: `meč-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, godiste: trenutnoSelektovanoGodiste, grupa: slovo, kolo: kolo + 1,
            domacinId: domacin.ekipaId, domacinIme: domacin.ime, gostId: gost.ekipaId, gostIme: gost.ime,
            goloviDomacin: null, goloviGost: null, odigrano: false, satnica: "", teren: "Teren 1"
          });
        }
      }
      listaEkipa.splice(1, 0, listaEkipa.pop());
    }
  });

  localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
  alert("Grupe sačuvane i mečevi generisani!"); prikaziUtakmiceGrupneFaze();
});

function prikaziUtakmiceGrupneFaze() {
  const trenutneUtakmice = utakmiceGrupneBaza.filter(u => u.godiste === trenutnoSelektovanoGodiste);
  matchesByGroupsContainer.innerHTML = "";
  if (trenutneUtakmice.length === 0) { groupMatchesManagementBox.classList.add('hidden'); return; }

  groupMatchesManagementBox.classList.remove('hidden');
  const grupeSet = [...new Set(trenutneUtakmice.map(u => u.grupa))].sort();

  grupeSet.forEach(gSlovo => {
    const grupaBox = document.createElement('div'); grupaBox.style.marginBottom = "25px";
    grupaBox.innerHTML = `<h3 style="color:#ffcc00; margin-bottom:10px; border-bottom:1px solid #ffcc00; padding-bottom:5px;">GRUPA ${gSlovo}</h3>`;
    const ekipeUAsocijaciji = lokalniRasporedGrupa.filter(e => e.grupa === gSlovo);
    const utakmiceUGrupi = trenutneUtakmice.filter(u => u.grupa === gSlovo);
    const maksKolo = Math.max(...utakmiceUGrupi.map(u => u.kolo));

    for (let k = 1; k <= maksKolo; k++) {
      const meceviKola = utakmiceUGrupi.filter(u => u.kolo === k); if (meceviKola.length === 0) continue;
      const koloBox = document.createElement('div'); koloBox.className = "table-wrapper"; koloBox.style.marginBottom = "15px";
      koloBox.innerHTML = `<h4 style="color:#aaa; margin:0 0 10px 0; font-size:13px;">📅 KOLO ${k}</h4>`;

      meceviKola.forEach(u => {
        const valD = u.goloviDomacin !== null ? u.goloviDomacin : ""; const valG = u.goloviGost !== null ? u.goloviGost : "";
        const satnicaVrednost = u.satnica ? u.satnica : ""; const terenVrednost = u.teren ? u.teren : "Teren 1";

        const mecKontejner = document.createElement('div'); mecKontejner.className = "admin-match-row-box";
        mecKontejner.style.background = "rgba(0,0,0,0.5)"; mecKontejner.style.borderRadius = "6px"; mecKontejner.style.padding = "8px"; mecKontejner.style.marginBottom = "8px"; mecKontejner.style.border = "1px solid rgba(255, 204, 0, 0.1)";

        mecKontejner.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; padding-bottom:4px; border-bottom:1px dashed rgba(255,255,255,0.1);">
            <div style="display:flex; align-items:center; gap:5px;">
              <span style="color:#aaa; font-size:11px;">🕒 Sat:</span>
              <input type="text" class="match-time-field" data-match-id="${u.id}" value="${satnicaVrednost}" placeholder="10:30" style="width:70px; padding:3px; background:#000; color:#fff; border:1px solid #ffcc00; border-radius:4px; font-size:11px; text-align:center;">
            </div>
            <div style="display:flex; align-items:center; gap:5px;">
              <span style="color:#aaa; font-size:11px;">📍</span>
              <select class="match-court-field" data-match-id="${u.id}" style="padding:2px; background:#000; color:#ffcc00; border:1px solid #ffcc00; border-radius:4px; font-size:11px; font-weight:bold;">
                <option value="Teren 1" ${terenVrednost === "Teren 1" ? "selected" : ""}>Teren 1</option>
                <option value="Teren 2" ${terenVrednost === "Teren 2" ? "selected" : ""}>Teren 2</option>
                <option value="Teren 3" ${terenVrednost === "Teren 3" ? "selected" : ""}>Teren 3</option>
                <option value="Teren 4" ${terenVrednost === "Teren 4" ? "selected" : ""}>Teren 4</option>
              </select>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;">
            <div style="display:flex; justify-content:flex-end;">
              <select class="match-team-changer" data-match-id="${u.id}" data-role="domacin" style="padding:4px; background:#000; color:#fff; border:1px solid #ffcc00; border-radius:4px; font-size:13px; font-weight:bold; width:95%; text-align:right; direction: rtl;">
                ${ekipeUAsocijaciji.map(e => `<option value="${e.ekipaId}" ${e.ekipaId === u.domacinId ? 'selected' : ''}>${e.ime}</option>`).join('')}
              </select>
            </div>
            <div style="display:flex; gap:5px; align-items:center; margin: 0 10px;">
              <input type="number" min="0" class="score-input-field" data-match-id="${u.id}" data-side="domacin" value="${valD}" style="width:35px; text-align:center; padding:4px; background:#000; border:1px solid #ffcc00; color:#fff; font-weight:bold; border-radius:4px;">
              <span style="color:#ffcc00; font-weight:bold;">:</span>
              <input type="number" min="0" class="score-input-field" data-match-id="${u.id}" data-side="gost" value="${valG}" style="width:35px; text-align:center; padding:4px; background:#000; border:1px solid #ffcc00; color:#fff; font-weight:bold; border-radius:4px;">
            </div>
            <div style="display:flex; justify-content:flex-start;">
              <select class="match-team-changer" data-match-id="${u.id}" data-role="gost" style="padding:4px; background:#000; color:#fff; border:1px solid #ffcc00; border-radius:4px; font-size:13px; font-weight:bold; width:95%;">
                ${ekipeUAsocijaciji.map(e => `<option value="${e.ekipaId}" ${e.ekipaId === u.gostId ? 'selected' : ''}>${e.ime}</option>`).join('')}
              </select>
            </div>
          </div>
        `;
        koloBox.appendChild(mecKontejner);
      });
      grupaBox.appendChild(koloBox);
    }
    matchesByGroupsContainer.appendChild(grupaBox);
  });
}

btnSaveAllResults.addEventListener('click', () => {
  document.querySelectorAll('.match-team-changer').forEach(select => {
    const mId = select.getAttribute('data-match-id'); const uloga = select.getAttribute('data-role');
    const izabraniId = parseInt(select.value); const nadjenaEkipa = sveEkipeBaza.find(e => e.id === izabraniId);
    const idx = utakmiceGrupneBaza.findIndex(u => u.id === mId);
    if (idx !== -1 && nadjenaEkipa) {
      if (uloga === "domacin") { utakmiceGrupneBaza[idx].domacinId = nadjenaEkipa.id; utakmiceGrupneBaza[idx].domacinIme = nadjenaEkipa.ime; }
      else { utakmiceGrupneBaza[idx].gostId = nadjenaEkipa.id; utakmiceGrupneBaza[idx].gostIme = nadjenaEkipa.ime; }
    }
  });

  document.querySelectorAll('.match-time-field').forEach(input => {
    const mId = input.getAttribute('data-match-id'); const idx = utakmiceGrupneBaza.findIndex(u => u.id === mId);
    if (idx !== -1) utakmiceGrupneBaza[idx].satnica = input.value.trim();
  });

  document.querySelectorAll('.match-court-field').forEach(select => {
    const mId = select.getAttribute('data-match-id'); const idx = utakmiceGrupneBaza.findIndex(u => u.id === mId);
    if (idx !== -1) utakmiceGrupneBaza[idx].teren = select.value;
  });

  document.querySelectorAll('.score-input-field').forEach(input => {
    const mId = input.getAttribute('data-match-id'); const side = input.getAttribute('data-side'); const val = input.value.trim();
    const idx = utakmiceGrupneBaza.findIndex(u => u.id === mId);
    if (idx !== -1) {
      if (val === "") {
        if (side === "domacin") utakmiceGrupneBaza[idx].goloviDomacin = null; else utakmiceGrupneBaza[idx].goloviGost = null;
      } else {
        if (side === "domacin") utakmiceGrupneBaza[idx].goloviDomacin = parseInt(val); else utakmiceGrupneBaza[idx].goloviGost = parseInt(val);
      }
      utakmiceGrupneBaza[idx].odigrano = (utakmiceGrupneBaza[idx].goloviDomacin !== null && utakmiceGrupneBaza[idx].goloviGost !== null);
    }
  });

  localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
  alert("Sve izmene i rezultati su sačuvani!"); prikaziUtakmiceGrupneFaze();
});

btnResetMatches.addEventListener('click', () => {
  if (confirm("Da li ste sigurni da želite da resetujete sve mečeve?")) {
    utakmiceGrupneBaza = utakmiceGrupneBaza.filter(u => u.godiste !== trenutnoSelektovanoGodiste);
    localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza)); prikaziUtakmiceGrupneFaze();
  }
});

// --- DINAMIČKO RAČUNANJE TABELE SA NAPREDNIM H2H RANGIRANJEM I PENALIMA ---
function generisiJavneTabeleIRezultate() {
  resultsTablesContainer.innerHTML = "";
  const podaciZaGodiste = grupeBaza.find(g => g.godiste === trenutnoSelektovanoGodiste);
  const sveUtakmiceGodista = utakmiceGrupneBaza.filter(u => u.godiste === trenutnoSelektovanoGodiste);

  if (!podaciZaGodiste || sveUtakmiceGodista.length === 0) {
    resultsTablesContainer.innerHTML = `<p class="empty-table-text">Raspored i grupe još uvek nisu generisani za ovu generaciju.</p>`;
    return;
  }

  const grupeSet = [...new Set(podaciZaGodiste.raspored.map(r => r.grupa))].filter(g => g !== "NERASPOREĐENO").sort();

  grupeSet.forEach(slovoGrupe => {
    let statistikaTimova = {};
    const timoviUGrupi = podaciZaGodiste.raspored.filter(r => r.grupa === slovoGrupe);
    
    timoviUGrupi.forEach(t => {
      const originalniTim = sveEkipeBaza.find(e => e.id === t.ekipaId);
      if (originalniTim) {
        statistikaTimova[t.ekipaId] = {
          id: t.ekipaId, ime: originalniTim.ime,
          odigrano: 0, pobede: 0, remiji: 0, porazi: 0, dati: 0, primljeni: 0, bodovi: 0
        };
      }
    });

    const utakmiceGrupe = sveUtakmiceGodista.filter(u => u.grupa === slovoGrupe);
    utakmiceGrupe.forEach(u => {
      if (u.odigrano && statistikaTimova[u.domacinId] && statistikaTimova[u.gostId]) {
        const d = statistikaTimova[u.domacinId]; const g = statistikaTimova[u.gostId];
        d.odigrano++; g.odigrano++;
        d.dati += u.goloviDomacin; d.primljeni += u.goloviGost;
        g.dati += u.goloviGost; g.primljeni += u.goloviDomacin;

        if (u.goloviDomacin > u.goloviGost) { d.pobede++; d.bodovi += 3; g.porazi++; }
        else if (u.goloviDomacin < u.goloviGost) { g.pobede++; g.bodovi += 3; d.porazi++; }
        else { d.remiji++; g.remiji++; d.bodovi += 1; g.bodovi += 1; }
      }
    });

    // --- ALGORITAM ZA SORTIRANJE: BOD -> H2H WINS -> H2H GD -> H2H GS -> UKUPNA GR ---
    let sortiranaTabela = Object.values(statistikaTimova).sort((a, b) => {
      // 1. Primarni kriterij: Ukupni bodovi
      if (b.bodovi !== a.bodovi) return b.bodovi - a.bodovi;

      // Ako imaju isto bodova, izvlačimo međusobne utakmice (H2H)
      const h2hMecevi = utakmiceGrupe.filter(u => 
        u.odigrano && 
        ((u.domacinId === a.id && u.gostId === b.id) || (u.domacinId === b.id && u.gostId === a.id))
      );

      let h2hBodoviA = 0; let h2hBodoviB = 0;
      let h2hDatiA = 0; let h2hPrimljeniA = 0;
      let h2hDatiB = 0; let h2hPrimljeniB = 0;

      h2hMecevi.forEach(m => {
        if (m.domacinId === a.id && m.gostId === b.id) {
          h2hDatiA += m.goloviDomacin; h2hPrimljeniA += m.goloviGost;
          h2hDatiB += m.goloviGost; h2hPrimljeniB += m.goloviDomacin;
          if (m.goloviDomacin > m.goloviGost) h2hBodoviA += 3;
          else if (m.goloviDomacin < m.goloviGost) h2hBodoviB += 3;
          else { h2hBodoviA += 1; h2hBodoviB += 1; }
        } else if (m.domacinId === b.id && m.gostId === a.id) {
          h2hDatiB += m.goloviDomacin; h2hPrimljeniB += m.goloviGost;
          h2hDatiA += m.goloviGost; h2hPrimljeniA += m.goloviDomacin;
          if (m.goloviDomacin > m.goloviGost) h2hBodoviB += 3;
          else if (m.goloviDomacin < m.goloviGost) h2hBodoviA += 3;
          else { h2hBodoviA += 1; h2hBodoviB += 1; }
        }
      });

      // 2. Kriterij: Head to Head pobjede/bodovi
      if (h2hBodoviB !== h2hBodoviA) return h2hBodoviB - h2hBodoviA;

      // 3. Kriterij: Head to Head gol-razlika
      const h2hGlRazlikaA = h2hDatiA - h2hPrimljeniA;
      const h2hGlRazlikaB = h2hDatiB - h2hPrimljeniB;
      if (h2hGlRazlikaB !== h2hGlRazlikaA) return h2hGlRazlikaB - h2hGlRazlikaA;

      // 4. Kriterij: Head to Head postignuti golovi
      if (h2hDatiB !== h2hDatiA) return h2hDatiB - h2hDatiA;

      // 5. Kriterij: Ukupna gol-razlika u grupi
      const ukupnaGlRazlikaA = a.dati - a.primljeni;
      const ukupnaGlRazlikaB = b.dati - b.primljeni;
      if (ukupnaGlRazlikaB !== ukupnaGlRazlikaA) return ukupnaGlRazlikaB - ukupnaGlRazlikaA;

      // 6. Kriterij: Ukupno dati golovi u grupi
      return b.dati - a.dati;
    });

    // --- PROVJERA IZJEDNAČENOSTI ZA PENALE (PRVA 2 MJESTA) ---
    let prikaziPenaleUpozorenje = false;
    if (sortiranaTabela.length >= 2) {
      const t1 = sortiranaTabela[0]; const t2 = sortiranaTabela[1];
      
      // Proveravamo da li su sve utakmice u grupi odigrane (da bismo znali da je stanje konačno)
      const sveOdigrane = utakmiceGrupe.every(u => u.odigrano);

      if (sveOdigrane && t1.bodovi === t2.bodovi && (t1.dati - t1.primljeni) === (t2.dati - t2.primljeni) && t1.dati === t2.dati) {
        // Dodatna provera međusobnog skora
        const h2hMec = utakmiceGrupe.find(u => (u.domacinId === t1.id && u.gostId === t2.id) || (u.domacinId === t2.id && u.gostId === t1.id));
        if (h2hMec && h2hMec.goloviDomacin === h2hMec.goloviGost) {
          prikaziPenaleUpozorenje = true;
        }
      }
    }

    const grupaSekcija = document.createElement('div'); grupaSekcija.style.marginBottom = "35px";
    
    // Ako se aktivira uslov i prijavljen je admin, ispisujemo upečatljivu poruku
    let penalKôd = "";
    if (prikaziPenaleUpozorenje && jeAdminPrijavljen) {
      penalKôd = `
        <div class="admin-penalty-alert">
          <strong>⚠️ OBAVEŠTENJE ZA ADMINA (Grupa ${slovoGrupe}):</strong><br>
          Ekipe <strong>${sortiranaTabela[0].ime}</strong> i <strong>${sortiranaTabela[1].ime}</strong> imaju identičan broj bodova, međusobni skor i gol-razliku! Moraju odigrati <strong>penale</strong> kako bi se definisalo ko završava grupnu fazu na 1. mestu.
        </div>
      `;
    }

    let tabelaHTML = penalKôd + `
      <div class="table-wrapper" style="margin-bottom:20px;">
        <h3 style="margin-bottom:5px;">📊 TABELA GRUPE ${slovoGrupe}</h3>
        <table class="standings-table">
          <thead>
            <tr>
              <th style="width:30px;">#</th>
              <th>Ekipa</th>
              <th>OU</th>
              <th>P</th>
              <th>N</th>
              <th>I</th>
              <th>GR</th>
              <th>Bod</th>
            </tr>
          </thead>
          <tbody>
    `;

    sortiranaTabela.forEach((t, index) => {
      const gr = t.dati - t.primljeni; const formatiranaGr = gr > 0 ? `+${gr}` : gr;
      tabelaHTML += `
        <tr>
          <td><strong>${index + 1}.</strong></td>
          <td><strong>${t.ime}</strong></td>
          <td>${t.odigrano}</td>
          <td>${t.pobede}</td>
          <td>${t.remiji}</td>
          <td>${t.porazi}</td>
          <td style="color:${gr >= 0 ? '#00ff66' : '#ff4444'}">${formatiranaGr}</td>
          <td style="color:#ffcc00; font-weight:bold;">${t.bodovi}</td>
        </tr>
      `;
    });
    tabelaHTML += `</tbody></table></div>`;

    let utakmiceHTML = `<h4 style="color:#ffcc00; margin: 20px 0 10px 0;">🗓️ RASPORED UTAKMICA GRUPE ${slovoGrupe}</h4>`;
    const maksKolo = Math.max(...utakmiceGrupe.map(u => u.kolo), 0);

    for (let k = 1; k <= maksKolo; k++) {
      const meceviKola = utakmiceGrupe.filter(u => u.kolo === k); if (meceviKola.length === 0) continue;
      utakmiceHTML += `<div style="background:rgba(0,0,0,0.3); padding:10px; border-radius:6px; margin-bottom:12px; border:1px solid #333;"><div style="font-size:12px; color:#aaa; font-weight:bold; margin-bottom:8px;">KOLO ${k}</div>`;

      meceviKola.forEach(u => {
        const sat = u.satnica ? `🕒 ${u.satnica} h` : "🕒 Nije određeno"; const teren = u.teren ? `📍 ${u.teren}` : "📍 -";
        const rezDomacin = u.goloviDomacin !== null ? u.goloviDomacin : "-"; const rezGost = u.goloviGost !== null ? u.goloviGost : "-";
        utakmiceHTML += `
          <div class="public-match-card">
            <div class="public-match-info"><div>${sat}</div><div>${teren}</div></div>
            <div class="public-match-teams">
              <div class="public-team-name-right">${u.domacinIme}</div>
              <div class="public-match-score">${rezDomacin} : ${rezGost}</div>
              <div class="public-team-name-left">${u.gostIme}</div>
            </div>
          </div>
        `;
      });
      utakmiceHTML += `</div>`;
    }

    grupaSekcija.innerHTML = tabelaHTML + utakmiceHTML; resultsTablesContainer.appendChild(grupaSekcija);
  });
}

// --- ARHIVIRANJE I ISTORIJA ---
function osveziEkranIstorijeIKante() {
  historyItemsContainer.innerHTML = "";
  if (istorijaKupovaBaza.length === 0) {
    historyItemsContainer.innerHTML = `<p class="empty-table-text" style="text-align:left;">Nema arhiviranih turnira u istoriji.</p>`;
  } else {
    istorijaKupovaBaza.sort((a,b) => b.godinaTurnira - a.godinaTurnira).forEach(stariKup => {
      const div = document.createElement('div'); div.className = "history-card";
      const adminGumb = jeAdminPrijavljen ? `<button class="back-btn" style="border-color:#ff4444; color:#ff4444;" onclick="baciKupUKantu(${stariKup.godinaTurnira})">🗑️ Obriši</button>` : "";
      div.innerHTML = `<div><h4>🏆 Atletiko Kup ${stariKup.godinaTurnira}.</h4><p>Ukupno prijavljenih ekipa: ${stariKup.ekipe.length}</p></div><div class="history-actions"><button class="back-btn" onclick="pogledajStariKup(${stariKup.godinaTurnira})">Pregledaj</button>${adminGumb}</div>`;
      historyItemsContainer.appendChild(div);
    });
  }

  trashItemsContainer.innerHTML = "";
  if (kantaKupovaBaza.length === 0) { adminTrashBinPanel.classList.add('hidden'); }
  else if (jeAdminPrijavljen) {
    adminTrashBinPanel.classList.remove('hidden');
    kantaKupovaBaza.forEach(obrisaniKup => {
      const div = document.createElement('div'); div.className = "history-card"; div.style.borderColor = "#ff9900";
      div.innerHTML = `<div><h4 style="color:#ff9900;">🗑️ Kup ${obrisaniKup.godinaTurnira}. (U kanti)</h4><p>Podaci zaštićeni</p></div><div class="history-actions"><button class="back-btn" style="border-color:#00ff66; color:#00ff66;" onclick="vratiKupIzKante(${obrisaniKup.godinaTurnira})">↩️ Vrati</button><button class="back-btn" style="background:#ff4444; color:#fff; border-color:#ff4444;" onclick="trajnoObrisiIzKante(${obrisaniKup.godinaTurnira})">❌ Uništi</button></div>`;
      trashItemsContainer.appendChild(div);
    });
  }
}

btnArchiveSeason.addEventListener('click', () => {
  const novaGodina = newCupYearInput.value.trim();
  if (!novaGodina || parseInt(novaGodina) <= parseInt(tekuciKupGodina)) { alert("Morate uneti validnu godinu!"); return; }
  if (confirm(`Želite da arhivirate kup za ${tekuciKupGodina}. i otvorite ${novaGodina}. godinu?`)) {
    istorijaKupovaBaza.push({ godinaTurnira: tekuciKupGodina, ekipe: [...sveEkipeBaza] });
    localStorage.setItem('istorijaKupovaBaza', JSON.stringify(istorijaKupovaBaza));
    sveEkipeBaza = []; sacuvajEkipeULocalStorage(); tekuciKupGodina = novaGodina; osveziPrikazGodina();
    newCupYearInput.value = ""; osveziEkranIstorijeIKante(); alert(`Uspešno arhivirano! Otvoren je Kup ${tekuciKupGodina}.`); vratiNaPocetnu();
  }
});

btnManualHistoryTrigger.addEventListener('click', () => {
  const unesenaGodina = manualOldYearInput.value.trim(); if (!unesenaGodina) { alert("Unesite godinu!"); return; }
  godinaStarogKupaZaUnos = unesenaGodina; lblManualModalYear.innerText = unesenaGodina; privremeneEkipeZaStariKup = [];
  osveziListuPrivremenihEkipaUModalu(); popuniGeneracije(manualTeamAge, godinaStarogKupaZaUnos); manualHistoryModal.classList.remove('hidden');
});

btnManualAddTeamList.addEventListener('click', () => {
  const ime = manualTeamName.value.trim(); const mesto = manualTeamCity.value.trim(); const godiste = manualTeamAge.value;
  if (!ime || !mesto || !godiste) { alert("Popunite sva polja!"); return; }
  privremeneEkipeZaStariKup.push({ id: Date.now(), ime, mesto, godiste });
  manualTeamName.value = ""; manualTeamCity.value = ""; manualTeamName.focus(); osveziListuPrivremenihEkipaUModalu();
});

function osveziListuPrivremenihEkipaUModalu() {
  manualTemporaryTeamsList.innerHTML = "";
  if (privremeneEkipeZaStariKup.length === 0) { manualTemporaryTeamsList.innerHTML = "<li style='color:#666; list-style:none;'>Još niste uneli nijednu ekipu...</li>"; return; }
  privremeneEkipeZaStariKup.forEach((e) => { manualTemporaryTeamsList.innerHTML += `<li><strong>${e.ime}</strong> (${e.mesto}) - <span style='color:#00ff66;'>Godište ${e.godiste}.</span></li>`; });
}

btnManualModalCancel.addEventListener('click', () => { manualHistoryModal.classList.add('hidden'); manualOldYearInput.value=""; });
btnManualModalSave.addEventListener('click', () => {
  istorijaKupovaBaza.push({ godinaTurnira: godinaStarogKupaZaUnos, ekipe: privremeneEkipeZaStariKup });
  localStorage.setItem('istorijaKupovaBaza', JSON.stringify(istorijaKupovaBaza));
  manualHistoryModal.classList.add('hidden'); manualOldYearInput.value = ""; osveziEkranIstorijeIKante(); alert("Uspešno upisano u istoriju!");
});

window.baciKupUKantu = function(godina) {
  if (confirm("Premestiti turnir u kantu?")) {
    const kupZaSmece = istorijaKupovaBaza.find(k => k.godinaTurnira == godina);
    if (kupZaSmece) {
      kantaKupovaBaza.push(kupZaSmece); localStorage.setItem('kantaKupovaBaza', JSON.stringify(kantaKupovaBaza));
      istorijaKupovaBaza = istorijaKupovaBaza.filter(k => k.godinaTurnira != godina); localStorage.setItem('istorijaKupovaBaza', JSON.stringify(istorijaKupovaBaza));
      osveziEkranIstorijeIKante();
    }
  }
};

window.vratiKupIzKante = function(godina) {
  const kupZaVracanje = kantaKupovaBaza.find(k => k.godinaTurnira == godina);
  if (kupZaVracanje) {
    istorijaKupovaBaza.push(kupZaVracanje); localStorage.setItem('istorijaKupovaBaza', JSON.stringify(istorijaKupovaBaza));
    kantaKupovaBaza = kantaKupovaBaza.filter(k => k.godinaTurnira != godina); localStorage.setItem('kantaKupovaBaza', JSON.stringify(kantaKupovaBaza));
    osveziEkranIstorijeIKante();
  }
};

window.trajnoObrisiIzKante = function(godina) {
  if (confirm("Zauvek brišete turnir?")) {
    kantaKupovaBaza = kantaKupovaBaza.filter(k => k.godinaTurnira != godina); localStorage.setItem('kantaKupovaBaza', JSON.stringify(kantaKupovaBaza));
    osveziEkranIstorijeIKante();
  }
};

window.pogledajStariKup = function(godina) {
  const stariKup = istorijaKupovaBaza.find(k => k.godinaTurnira == godina);
  if (stariKup) {
    historyModalTitle.innerText = `📋 Ekipe na turniru ${stariKup.godinaTurnira}. godine`; historyModalContent.innerHTML = "";
    if (stariKup.ekipe.length === 0) { historyModalContent.innerHTML = "<p style='color:#aaa;'>Nema zabeleženih ekipa.</p>"; }
    else {
      const ol = document.createElement('ol'); ol.style.paddingLeft = "20px";
      stariKup.ekipe.forEach(e => { ol.innerHTML += `<li style='margin-bottom:8px;'><strong>${e.ime}</strong> (${e.mesto}) - <small style='color:#ffcc00;'>Generacija ${e.godiste}.</small></li>`; });
      historyModalContent.appendChild(ol);
    }
    historyViewModal.classList.remove('hidden');
  }
};

btnHistoryModalClose.addEventListener('click', () => historyViewModal.classList.add('hidden'));

// --- RUTIRANJE I AKCIJE ---
btnCurrentCup.addEventListener('click', () => { sakriSveEkrane(); osveziPrikazGodina(); currentCupScreen.classList.remove('hidden'); ageSelect.value = ""; });
btnHistory.addEventListener('click', () => { sakriSveEkrane(); osveziEkranIstorijeIKante(); historyScreen.classList.remove('hidden'); });
btnTrophyRoom.addEventListener('click', () => { sakriSveEkrane(); trophyRoomScreen.classList.remove('hidden'); });

const vratiNaPocetnu = () => { sakriSveEkrane(); welcomeScreen.classList.remove('hidden'); };
btnBackHome1.addEventListener('click', vratiNaPocetnu); btnBackHome2.addEventListener('click', vratiNaPocetnu); btnBackHome3.addEventListener('click', vratiNaPocetnu);

ageSelect.addEventListener('change', (e) => {
  trenutnoSelektovanoGodiste = e.target.value;
  if (trenutnoSelektovanoGodiste) {
    sakriSveEkrane(); dashboardTitle.innerText = `⚽ Kup - Generacija ${trenutnoSelektovanoGodiste}.`; ageDashboardScreen.classList.remove('hidden'); osveziDugmadPoStatusu();
  }
});

btnBackToAgeSelect.addEventListener('click', () => { sakriSveEkrane(); currentCupScreen.classList.remove('hidden'); ageSelect.value = ""; });

btnAdminLoginTrigger.addEventListener('click', () => {
  if (jeAdminPrijavljen) {
    jeAdminPrijavljen = false; osveziDugmadPoStatusu(); alert("Uspešno ste se odjavili."); vratiNaPocetnu();
  } else {
    adminPasswordInput.value = ""; loginModal.classList.remove('hidden'); adminPasswordInput.focus();
  }
});

btnModalCancel.addEventListener('click', () => { loginModal.classList.add('hidden'); });
btnModalConfirm.addEventListener('click', () => {
  if (adminPasswordInput.value === "atletiko2026") {
    jeAdminPrijavljen = true; loginModal.classList.add('hidden'); osveziDugmadPoStatusu(); alert("Uspešna prijava!");
  } else { alert("Netačna lozinka!"); }
});
adminPasswordInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') btnModalConfirm.click(); });

function otvoriPodStranicu(nazivSekcije, jeAdminSekcija) {
  if (jeAdminSekcija && !jeAdminPrijavljen) { alert("Pristup odbijen!"); return; }
  sakriSveEkrane(); subPageTitle.innerText = `${nazivSekcije} (${trenutnoSelektovanoGodiste}. godište)`; subPageScreen.classList.remove('hidden');
  
  if (nazivSekcije === "Unos Ekipa") { teamsManagerContainer.classList.remove('hidden'); prikaziEkipeZaSelektovanoGodiste(); }
  else if (nazivSekcije === "Grupna Faza / Unos") { groupsManagerContainer.classList.remove('hidden'); ucitajStrukturuGrupaIzBaze(); }
  else if (nazivSekcije === "Tabela / Rezultati") { resultsTablesContainer.classList.remove('hidden'); generisiJavneTabeleIRezultate(); }
  else if (nazivSekcije === "Eliminaciona Faza") { bracketContainer.classList.remove('hidden'); }
}

btnUnosEkipa.addEventListener('click', () => otvoriPodStranicu("Unos Ekipa", true));
btnGrupnaFaza.addEventListener('click', () => otvoriPodStranicu("Grupna Faza / Unos", true));
btnTabela.addEventListener('click', () => otvoriPodStranicu("Tabela / Rezultati", false));
btnEliminacionaFaza.addEventListener('click', () => otvoriPodStranicu("Eliminaciona Faza", false));
btnBackToDashboard.addEventListener('click', () => { sakriSveEkrane(); ageDashboardScreen.classList.remove('hidden'); });

osveziPrikazGodina(); osveziDugmadPoStatusu();