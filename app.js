(function () {
  "use strict";

  const STORAGE_KEY = "gta_trigonometri_v1_save";
  const DB = window.GTA_TRIG_DB;

  // =========================================================
  // DURUM (STATE) VE KAYIT YÖNETİMİ
  // =========================================================
  const defaultState = {
    cash: 0,
    stars: {}, // { m1: 5, m2: 3 ... }
    bestRaid: null, // { score: 8, total: 10, mode: 'all', time: 140 }
    audioOn: false
  };

  let state = loadState();
  let currentFilter = "all";
  let currentCsGrade = "all";
  let currentMission = null;

  // Quiz çalışma değişkenleri
  let quizList = [];
  let quizIndex = 0;
  let quizCorrect = 0;
  let quizCombo = 1;
  let quizAnswered = false;
  let raidTimerId = null;
  let raidSeconds = 0;
  let raidMode = "all";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(defaultState);
      return Object.assign(structuredCloneSafe(defaultState), JSON.parse(raw));
    } catch (e) {
      return structuredCloneSafe(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Depolama doluysa sessizce devam et
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // =========================================================
  // SYNTHWAVE WEB AUDIO API MOTORU (SIFIR HARİCİ DOSYA)
  // =========================================================
  const SoundEngine = {
    ctx: null,
    loopId: null,
    step: 0,
    notes: [110, 110, 130.81, 146.83, 164.81, 146.83, 130.81, 98.0],
    lead: [440, 0, 523.25, 0, 659.25, 587.33, 523.25, 392.0],

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    },

    playTone(freq, duration, type, gainVal) {
      if (!state.audioOn) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || "sawtooth";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal || 0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    },

    startMusic() {
      this.init();
      if (this.loopId) return;
      this.loopId = setInterval(() => {
        if (!state.audioOn || !this.ctx) return;
        const bassFreq = this.notes[this.step % this.notes.length];
        const leadFreq = this.lead[this.step % this.lead.length];
        this.playTone(bassFreq, 0.24, "sawtooth", 0.032);
        if (leadFreq > 0 && this.step % 2 === 0) {
          this.playTone(leadFreq, 0.28, "triangle", 0.025);
        }
        this.step++;
      }, 280);
    },

    stopMusic() {
      if (this.loopId) {
        clearInterval(this.loopId);
        this.loopId = null;
      }
    },

    sfxCorrect() {
      this.playTone(523.25, 0.12, "triangle", 0.08);
      setTimeout(() => this.playTone(659.25, 0.14, "triangle", 0.08), 90);
      setTimeout(() => this.playTone(783.99, 0.22, "triangle", 0.09), 180);
    },

    sfxWrong() {
      this.playTone(220, 0.16, "sawtooth", 0.07);
      setTimeout(() => this.playTone(165, 0.24, "sawtooth", 0.07), 130);
    },

    sfxClick() {
      this.playTone(680, 0.05, "sine", 0.035);
    }
  };

  // =========================================================
  // HUD VE RÜTBE GÜNCELLEME
  // =========================================================
  function getTotalStars() {
    return Object.values(state.stars).reduce((acc, v) => acc + (v || 0), 0);
  }

  function getRankName(totalStars) {
    if (totalStars >= 40) return "Leonida Efsanesi";
    if (totalStars >= 30) return "AYT Patronu";
    if (totalStars >= 20) return "Vice Uzmanı";
    if (totalStars >= 10) return "Kıdemli Ajan";
    if (totalStars >= 4) return "Sokak Sürücüsü";
    return "Çaylak";
  }

  function updateHUD() {
    const totalStars = getTotalStars();
    const maxStars = DB.missions.length * 5;
    document.getElementById("hudCash").textContent = "$" + state.cash.toLocaleString("tr-TR");
    document.getElementById("hudStars").textContent = `${totalStars} / ${maxStars} ★`;
    document.getElementById("hudRank").textContent = getRankName(totalStars);

    const pct = Math.round((totalStars / maxStars) * 100);
    const bar = document.getElementById("overallProgressBar");
    const txt = document.getElementById("overallProgressText");
    if (bar) bar.style.width = pct + "%";
    if (txt) txt.textContent = `%${pct} Hakimiyet (${totalStars}/${maxStars} ★)`;

    const audioBtn = document.getElementById("btnAudio");
    audioBtn.textContent = state.audioOn ? "🔊" : "🔇";

    const recEl = document.getElementById("raidBestRecord");
    if (recEl) {
      if (state.bestRaid) {
        const lbl = state.bestRaid.mode === "11" ? "11. Sınıf" : state.bestRaid.mode === "12" ? "12. Sınıf" : "Full AYT";
        recEl.textContent = `🏆 En İyi Baskın: ${state.bestRaid.score}/${state.bestRaid.total} Doğru (${lbl} • ${formatTime(state.bestRaid.time)})`;
      } else {
        recEl.textContent = "En İyi Baskın Rekoru: Henüz tamamlanmadı";
      }
    }
  }

  function starsHtml(count) {
    let s = "";
    for (let i = 1; i <= 5; i++) {
      s += i <= count ? "★" : "☆";
    }
    return s;
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  // =========================================================
  // GÖRÜNÜM DEĞİŞTİRME
  // =========================================================
  function switchView(viewName) {
    if (viewName !== "raid" && raidTimerId) {
      clearInterval(raidTimerId);
      raidTimerId = null;
    }
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================
  // LEONİDA HARİTASI & GÖREV KARTLARI
  // =========================================================
  function renderLeonidaMap() {
    const container = document.getElementById("leonidaSvgMap");
    const missions = DB.missions;
    let lines = "";
    for (let i = 0; i < missions.length - 1; i++) {
      const a = missions[i].mapPos;
      const b = missions[i + 1].mapPos;
      const col = missions[i + 1].grade === 12 ? "#00f0ff" : "#ff2e93";
      lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${col}" stroke-width="3" stroke-dasharray="6 5" stroke-opacity="0.7"/>`;
    }

    let nodes = "";
    missions.forEach(m => {
      const st = state.stars[m.id] || 0;
      const fill = st >= 4 ? "#00f5a0" : m.grade === 12 ? "#00f0ff" : "#ff2e93";
      nodes += `
        <g class="map-node" data-mission="${m.id}">
          <circle cx="${m.mapPos.x}" cy="${m.mapPos.y}" r="22" fill="${fill}" fill-opacity="0.22" stroke="${fill}" stroke-width="2.5"/>
          <circle cx="${m.mapPos.x}" cy="${m.mapPos.y}" r="13" fill="#12091f" stroke="${fill}" stroke-width="2"/>
          <text x="${m.mapPos.x}" y="${m.mapPos.y + 4}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="bold">${m.number}</text>
          <text x="${m.mapPos.x}" y="${m.mapPos.y + 36}" text-anchor="middle" fill="#ffd166" font-size="11" font-weight="bold">${m.region}</text>
          <text x="${m.mapPos.x}" y="${m.mapPos.y - 26}" text-anchor="middle" fill="${st > 0 ? '#ffd166' : '#9c92b8'}" font-size="11">${st > 0 ? starsHtml(st) : (m.grade + '. Sınıf')}</text>
        </g>
      `;
    });

    container.innerHTML = `
      <svg viewBox="0 0 890 345" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)">
        <defs>
          <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#221445"/>
            <stop offset="100%" stop-color="#140c29"/>
          </linearGradient>
        </defs>
        <path d="M40,220 Q90,60 250,45 Q430,35 550,95 Q700,45 835,135 Q865,245 760,295 Q570,320 410,275 Q240,335 90,295 Z"
              fill="url(#landGrad)" stroke="#ff2e93" stroke-opacity="0.35" stroke-width="2"/>
        <text x="58" y="38" fill="#ff85c0" font-size="13" font-weight="bold" letter-spacing="2">SEZON 1 • 11. SINIF (TRİGONOMETRİ-1)</text>
        <text x="530" y="38" fill="#00f0ff" font-size="13" font-weight="bold" letter-spacing="2">SEZON 2 • 12. SINIF (TRİGONOMETRİ-2)</text>
        ${lines}
        ${nodes}
      </svg>
    `;

    container.querySelectorAll(".map-node").forEach(node => {
      node.addEventListener("click", () => {
        SoundEngine.sfxClick();
        openMission(node.dataset.mission);
      });
    });
  }

  function renderMissionsGrid() {
    const grid = document.getElementById("missionsGrid");
    const list = DB.missions.filter(m => currentFilter === "all" || String(m.grade) === currentFilter);

    grid.innerHTML = list.map(m => {
      const st = state.stars[m.id] || 0;
      return `
        <article class="mission-card grade-${m.grade}" data-mission="${m.id}">
          <div class="mission-card-top">
            <span class="grade-tag g${m.grade}">${m.gradeLabel}</span>
            <span class="stars-row" title="Kazanılan Yıldız">${starsHtml(st)}</span>
          </div>
          <div class="mission-region">GÖREV 0${m.number} • ${m.region}</div>
          <h3>${m.title}</h3>
          <p>${m.shortDesc}</p>
          <div class="mission-card-foot">
            <span>📘 ${m.rules.length} Kural Kartı</span>
            <span>🔫 ${m.questions.length} AYT Sorusu →</span>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".mission-card").forEach(card => {
      card.addEventListener("click", () => {
        SoundEngine.sfxClick();
        openMission(card.dataset.mission);
      });
    });
  }

  // =========================================================
  // GÖREV EKRANI (BRİFİNG + SAHA OPERASYONU)
  // =========================================================
  function openMission(missionId) {
    currentMission = DB.missions.find(m => m.id === missionId);
    if (!currentMission) return;

    const st = state.stars[currentMission.id] || 0;
    document.getElementById("missionHeaderBox").innerHTML = `
      <div class="mission-card-top">
        <span class="grade-tag g${currentMission.grade}">${currentMission.gradeLabel} • ${currentMission.region}</span>
        <span class="stars-row">${starsHtml(st)}</span>
      </div>
      <h2>Görev ${currentMission.number}: ${currentMission.title}</h2>
      <p class="hero-story">${currentMission.story}</p>
    `;

    document.getElementById("missionVisualBox").innerHTML = `
      ${currentMission.visualSvg}
      <div class="visual-caption">📐 ${currentMission.visualCaption}</div>
    `;

    document.getElementById("missionRulesContainer").innerHTML = currentMission.rules.map(r => `
      <div class="rule-card">
        <h4>${r.title}</h4>
        <div class="formula-box">${escapeHtml(r.formula).replace(/\n/g, "<br>")}</div>
        <p>${r.desc}</p>
        <div class="rule-example"><strong>⚡ Hızlı Örnek:</strong> ${r.example}</div>
      </div>
    `).join("");

    document.getElementById("missionTrapsBox").innerHTML = `
      <h3>🚨 Polis Tuzağı — AYT'de Dikkat Edilecek Kritik Notlar</h3>
      <ul>${currentMission.traps.map(t => `<li>${t}</li>`).join("")}</ul>
    `;

    setMissionPhase("briefing");
    switchView("mission");
  }

  function setMissionPhase(phase) {
    const isBrief = phase === "briefing";
    document.getElementById("tabBriefing").classList.toggle("active", isBrief);
    document.getElementById("tabQuiz").classList.toggle("active", !isBrief);
    document.getElementById("missionBriefingPane").classList.toggle("active", isBrief);
    document.getElementById("missionQuizPane").classList.toggle("active", !isBrief);

    if (!isBrief && currentMission) {
      startMissionQuiz();
    }
  }

  function startMissionQuiz() {
    quizList = currentMission.questions.slice();
    quizIndex = 0;
    quizCorrect = 0;
    quizCombo = 1;
    renderQuizQuestion("mission");
  }

  function renderQuizQuestion(context) {
    quizAnswered = false;
    const isRaid = context === "raid";
    const card = document.getElementById(isRaid ? "raidQuizCard" : "quizCard");
    const qObj = quizList[quizIndex];

    if (isRaid) {
      document.getElementById("raidCounter").textContent = `Soru ${quizIndex + 1} / ${quizList.length}`;
      document.getElementById("raidScore").textContent = `Doğru: ${quizCorrect}`;
    } else {
      document.getElementById("quizCounter").textContent = `Soru ${quizIndex + 1} / ${quizList.length}`;
      document.getElementById("quizCombo").textContent = `Kombo x${quizCombo}`;
      document.getElementById("quizScoreText").textContent = `Doğru: ${quizCorrect}`;
    }

    const letters = ["A", "B", "C", "D", "E"];
    card.innerHTML = `
      <div class="q-story">📡 ${qObj.story}${qObj.missionTitle ? " • [" + qObj.missionTitle + "]" : ""}</div>
      <p class="q-text">${qObj.q}</p>
      <div class="options-grid">
        ${qObj.options.map((opt, idx) => `
          <button class="opt-btn" data-idx="${idx}">
            <span class="opt-letter">${letters[idx]}</span>
            <span>${opt}</span>
          </button>
        `).join("")}
      </div>
      <div class="hint-row">
        <button class="btn-ghost" id="btnShowHint">💡 Lucia'nın İpucunu Göster</button>
      </div>
      <div id="hintOutput" class="hint-box" style="display:none;"><strong>İpucu:</strong> ${qObj.hint}</div>
      <div id="solutionOutput"></div>
    `;

    card.querySelector("#btnShowHint").addEventListener("click", () => {
      SoundEngine.sfxClick();
      card.querySelector("#hintOutput").style.display = "block";
    });

    card.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.dataset.idx);
        const isCorrect = chosen === qObj.correct;

        card.querySelectorAll(".opt-btn").forEach((b, i) => {
          b.disabled = true;
          if (i === qObj.correct) b.classList.add("correct");
          if (i === chosen && !isCorrect) b.classList.add("wrong");
        });

        if (isCorrect) {
          quizCorrect++;
          const reward = 250 * quizCombo;
          state.cash += reward;
          quizCombo++;
          SoundEngine.sfxCorrect();
        } else {
          quizCombo = 1;
          SoundEngine.sfxWrong();
        }
        saveState();
        updateHUD();

        const solBox = card.querySelector("#solutionOutput");
        solBox.innerHTML = `
          <div class="solution-box ${isCorrect ? "" : "wrong-sol"}">
            <h4>${isCorrect ? "✅ DOĞRU HAMLE! (+$" + (250 * Math.max(1, quizCombo - 1)) + ")" : "❌ POLİS ALARMI! Doğru cevap: " + letters[qObj.correct]}</h4>
            <div><strong>Adım Adım Çözüm:</strong> ${qObj.solution}</div>
          </div>
          <div class="next-btn-wrap">
            <button class="btn-neon" id="btnNextQ">
              ${quizIndex + 1 < quizList.length ? "Sonraki Soru →" : "🏆 Operasyon Raporunu Gör"}
            </button>
          </div>
        `;

        solBox.querySelector("#btnNextQ").addEventListener("click", () => {
          SoundEngine.sfxClick();
          quizIndex++;
          if (quizIndex < quizList.length) {
            renderQuizQuestion(context);
          } else {
            finishQuiz(context);
          }
        });
      });
    });
  }

  function finishQuiz(context) {
    const isRaid = context === "raid";
    const total = quizList.length;
    const ratio = quizCorrect / total;
    const earnedStars = ratio === 1 ? 5 : ratio >= 0.75 ? 4 : ratio >= 0.5 ? 3 : ratio > 0 ? 2 : 1;

    if (!isRaid && currentMission) {
      const prev = state.stars[currentMission.id] || 0;
      if (earnedStars > prev) state.stars[currentMission.id] = earnedStars;
      state.cash += earnedStars * 200;
      saveState();
      updateHUD();
      renderLeonidaMap();
      renderMissionsGrid();

      document.getElementById("quizCard").innerHTML = `
        <div class="result-summary">
          <div class="story-badge">GÖREV TAMAMLANDI</div>
          <h2>${currentMission.region} Ele Geçirildi!</h2>
          <div class="result-stars">${starsHtml(earnedStars)}</div>
          <p><strong>${quizCorrect} / ${total}</strong> doğru cevap verdin! Bonus: <strong>+$${earnedStars * 200}</strong></p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:16px;">
            <button class="btn-ghost" id="btnRetryMission">🔁 Tekrar Çöz</button>
            <button class="btn-neon" id="btnFinishBack">🌴 Haritaya Dön</button>
          </div>
        </div>
      `;
      document.getElementById("btnRetryMission").addEventListener("click", () => startMissionQuiz());
      document.getElementById("btnFinishBack").addEventListener("click", () => switchView("map"));
    } else {
      if (raidTimerId) {
        clearInterval(raidTimerId);
        raidTimerId = null;
      }
      if (!state.bestRaid || quizCorrect > state.bestRaid.score) {
        state.bestRaid = { score: quizCorrect, total, mode: raidMode, time: raidSeconds };
      }
      state.cash += quizCorrect * 300;
      saveState();
      updateHUD();

      document.getElementById("raidQuizCard").innerHTML = `
        <div class="result-summary">
          <div class="story-badge">BÜYÜK BASKIN RAPORU</div>
          <h2>${ratio >= 0.8 ? "🔥 EFSANEVİ SOYGUN!" : ratio >= 0.5 ? "⚡ BAŞARILI OPERASYON!" : "📘 İSTİHBARATI TEKRAR ET!"}</h2>
          <div class="result-stars">${starsHtml(earnedStars)}</div>
          <p><strong>${quizCorrect} / ${total}</strong> Doğru • Süre: <strong>${formatTime(raidSeconds)}</strong> • Ganimet: <strong>+$${quizCorrect * 300}</strong></p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:16px;">
            <button class="btn-neon" id="btnNewRaid">🚨 Yeni Baskın Seç</button>
            <button class="btn-ghost" id="btnRaidToCheatsheet">📜 Kavram Haritasına Bak</button>
          </div>
        </div>
      `;
      document.getElementById("btnNewRaid").addEventListener("click", () => {
        document.getElementById("raidActiveBox").style.display = "none";
        document.getElementById("raidSetup").style.display = "block";
      });
      document.getElementById("btnRaidToCheatsheet").addEventListener("click", () => switchView("cheatsheet"));
    }
  }

  // =========================================================
  // TEK SAYFA KAVRAM HARİTASI (MASTER CHEATSHEET)
  // =========================================================
  function renderCheatsheet() {
    const query = (document.getElementById("csSearch").value || "").trim().toLowerCase();
    const grid = document.getElementById("cheatsheetGrid");

    const html = DB.missions
      .filter(m => currentCsGrade === "all" || String(m.grade) === currentCsGrade)
      .map(m => {
        const matchedRules = m.rules.filter(r => {
          if (!query) return true;
          const hay = (m.title + " " + r.title + " " + r.formula + " " + r.desc + " " + r.example).toLowerCase();
          return hay.includes(query);
        });
        if (matchedRules.length === 0) return "";
        return `
          <div class="cs-section-card g${m.grade}">
            <div class="cs-section-head">
              <h3>${m.number}. ${m.title}</h3>
              <span class="grade-tag g${m.grade}">${m.grade}. Sınıf</span>
            </div>
            ${matchedRules.map(r => `
              <div class="cs-item">
                <div class="cs-item-title">${r.title}</div>
                <div class="cs-item-formula">${escapeHtml(r.formula).replace(/\n/g, "<br>")}</div>
                <div class="cs-item-note">${r.desc}</div>
              </div>
            `).join("")}
          </div>
        `;
      }).join("");

    grid.innerHTML = html || `<div class="table-card"><p>Aradığın terimle eşleşen formül bulunamadı.</p></div>`;
  }

  // =========================================================
  // İNTERAKTİF BİRİM ÇEMBER LABORATUVARI
  // =========================================================
  const EXACT_ANGLES = {
    0: { rad: "0", sin: "0", cos: "1", tan: "0", cot: "Tanımsız" },
    30: { rad: "π/6", sin: "1/2", cos: "√3/2", tan: "√3/3", cot: "√3" },
    45: { rad: "π/4", sin: "√2/2", cos: "√2/2", tan: "1", cot: "1" },
    60: { rad: "π/3", sin: "√3/2", cos: "1/2", tan: "√3", cot: "√3/3" },
    90: { rad: "π/2", sin: "1", cos: "0", tan: "Tanımsız", cot: "0" },
    120: { rad: "2π/3", sin: "√3/2", cos: "−1/2", tan: "−√3", cot: "−√3/3" },
    135: { rad: "3π/4", sin: "√2/2", cos: "−√2/2", tan: "−1", cot: "−1" },
    150: { rad: "5π/6", sin: "1/2", cos: "−√3/2", tan: "−√3/3", cot: "−√3" },
    180: { rad: "π", sin: "0", cos: "−1", tan: "0", cot: "Tanımsız" },
    210: { rad: "7π/6", sin: "−1/2", cos: "−√3/2", tan: "√3/3", cot: "√3" },
    225: { rad: "5π/4", sin: "−√2/2", cos: "−√2/2", tan: "1", cot: "1" },
    240: { rad: "4π/3", sin: "−√3/2", cos: "−1/2", tan: "√3", cot: "√3/3" },
    270: { rad: "3π/2", sin: "−1", cos: "0", tan: "Tanımsız", cot: "0" },
    300: { rad: "5π/3", sin: "−√3/2", cos: "1/2", tan: "−√3", cot: "−√3/3" },
    315: { rad: "7π/4", sin: "−√2/2", cos: "√2/2", tan: "−1", cot: "−1" },
    330: { rad: "11π/6", sin: "−1/2", cos: "√3/2", tan: "−√3/3", cot: "−√3" },
    360: { rad: "2π", sin: "0", cos: "1", tan: "0", cot: "Tanımsız" }
  };

  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

  function degToRadStr(deg) {
    if (EXACT_ANGLES[deg]) return EXACT_ANGLES[deg].rad;
    const g = gcd(deg, 180);
    const num = deg / g;
    const den = 180 / g;
    return `${num === 1 ? "" : num}π/${den}`;
  }

  function initLab() {
    const presetsWrap = document.getElementById("presetAngles");
    const list = Object.keys(EXACT_ANGLES).map(Number);
    presetsWrap.innerHTML = list.map(d => `<button class="angle-chip" data-deg="${d}">${d}°</button>`).join("");

    const slider = document.getElementById("angleSlider");
    slider.addEventListener("input", () => updateLab(Number(slider.value)));

    presetsWrap.querySelectorAll(".angle-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        SoundEngine.sfxClick();
        const d = Number(btn.dataset.deg);
        slider.value = d;
        updateLab(d);
      });
    });

    updateLab(30);
  }

  function updateLab(deg) {
    document.getElementById("sliderAngleVal").textContent = deg + "°";
    document.querySelectorAll(".angle-chip").forEach(c => {
      c.classList.toggle("active", Number(c.dataset.deg) === deg);
    });

    const rad = (deg * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    const nearZeroC = Math.abs(c) < 1e-6;
    const nearZeroS = Math.abs(s) < 1e-6;
    const t = nearZeroC ? null : s / c;
    const ct = nearZeroS ? null : c / s;
    const sc = nearZeroC ? null : 1 / c;
    const csc = nearZeroS ? null : 1 / s;

    const ex = EXACT_ANGLES[deg];
    document.getElementById("labDegRad").textContent = `${deg}° / ${degToRadStr(deg)}`;

    let quad = "Eksen Üzerinde";
    let redText = "Eksen açısı (doğrudan birim çemberden okunur)";
    if (deg > 0 && deg < 90) {
      quad = "I. Bölge (+, +, +, +)";
      redText = `Dar açı (${deg}°) — Tümler: 90° − ${90 - deg}°`;
    } else if (deg > 90 && deg < 180) {
      quad = "II. Bölge (sin +, diğerleri −)";
      redText = `180° − ${180 - deg}°  veya  90° + ${deg - 90}°`;
    } else if (deg > 180 && deg < 270) {
      quad = "III. Bölge (tan/cot +, sin/cos −)";
      redText = `180° + ${deg - 180}°  veya  270° − ${270 - deg}°`;
    } else if (deg > 270 && deg < 360) {
      quad = "IV. Bölge (cos +, diğerleri −)";
      redText = `360° − ${360 - deg}°  veya  270° + ${deg - 270}°`;
    }
    document.getElementById("labQuad").textContent = quad;
    document.getElementById("labReduction").textContent = redText;

    const fmt = v => (v === null ? "Tanımsız" : v.toFixed(3));
    document.getElementById("valSin").textContent = ex ? `${ex.sin} (${fmt(s)})` : fmt(s);
    document.getElementById("valCos").textContent = ex ? `${ex.cos} (${fmt(c)})` : fmt(c);
    document.getElementById("valTan").textContent = ex ? `${ex.tan}${t !== null ? " (" + fmt(t) + ")" : ""}` : fmt(t);
    document.getElementById("valCot").textContent = ex ? `${ex.cot}${ct !== null ? " (" + fmt(ct) + ")" : ""}` : fmt(ct);
    document.getElementById("valSec").textContent = fmt(sc);
    document.getElementById("valCsc").textContent = fmt(csc);

    // Canlı SVG Birim Çember Çizimi
    const cx = 170, cy = 170, R = 110;
    const px = cx + R * c;
    const py = cy - R * s;

    let tanLine = "";
    if (t !== null && Math.abs(t) <= 2.4) {
      const ty = cy - R * t;
      tanLine = `
        <line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${ty}" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="${cx + R}" y1="${cy}" x2="${cx + R}" y2="${ty}" stroke="#ffd166" stroke-width="4"/>
        <circle cx="${cx + R}" cy="${ty}" r="4.5" fill="#ffd166"/>
      `;
    }

    // Açı yayı
    const arcR = 32;
    const ax = cx + arcR * c;
    const ay = cy - arcR * s;
    const largeArc = deg > 180 ? 1 : 0;
    const arcPath = deg === 0 ? "" : deg === 360
      ? `<circle cx="${cx}" cy="${cy}" r="${arcR}" fill="none" stroke="#00f5a0" stroke-width="2.5"/>`
      : `<path d="M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${ax} ${ay}" fill="none" stroke="#00f5a0" stroke-width="2.5"/>`;

    document.getElementById("unitCircleSvgWrap").innerHTML = `
      <svg viewBox="0 0 360 340" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)">
        <rect width="360" height="340" rx="16" fill="#0d081a"/>
        <line x1="25" y1="${cy}" x2="335" y2="${cy}" stroke="#5b4e80" stroke-width="1.5"/>
        <line x1="${cx}" y1="25" x2="${cx}" y2="315" stroke="#5b4e80" stroke-width="1.5"/>
        <line x1="${cx + R}" y1="25" x2="${cx + R}" y2="315" stroke="#ffd166" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4 4"/>
        <text x="${cx + R + 5}" y="38" fill="#ffd166" font-size="11">x=1 (tan)</text>
        <text x="320" y="${cy - 6}" fill="#b7aed0" font-size="11">cos</text>
        <text x="${cx + 6}" y="36" fill="#b7aed0" font-size="11">sin</text>
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="2"/>
        ${arcPath}
        ${tanLine}
        <line x1="${cx}" y1="${cy}" x2="${px}" y2="${cy}" stroke="#00f0ff" stroke-width="4"/>
        <line x1="${px}" y1="${cy}" x2="${px}" y2="${py}" stroke="#ff2e93" stroke-width="4"/>
        <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="#ffffff" stroke-width="2.2"/>
        <circle cx="${px}" cy="${py}" r="6" fill="#00f5a0" stroke="#0b0714" stroke-width="2"/>
        <text x="16" y="324" fill="#00f0ff" font-size="12" font-weight="bold">■ cos θ</text>
        <text x="90" y="324" fill="#ff2e93" font-size="12" font-weight="bold">■ sin θ</text>
        <text x="160" y="324" fill="#ffd166" font-size="12" font-weight="bold">■ tan θ</text>
        <text x="235" y="324" fill="#00f5a0" font-size="12" font-weight="bold">● P(cos, sin)</text>
      </svg>
    `;
  }

  // =========================================================
  // BÜYÜK BASKIN (KARMA DENEME MODU)
  // =========================================================
  function startRaid(mode) {
    raidMode = mode;
    const pool = [];
    DB.missions.forEach(m => {
      if (mode === "all" || String(m.grade) === mode) {
        m.questions.forEach(q => {
          pool.push(Object.assign({}, q, { missionTitle: m.title }));
        });
      }
    });

    // Fisher-Yates karıştırma
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    quizList = pool.slice(0, Math.min(10, pool.length));
    quizIndex = 0;
    quizCorrect = 0;
    quizCombo = 1;
    raidSeconds = 0;

    document.getElementById("raidSetup").style.display = "none";
    document.getElementById("raidActiveBox").style.display = "block";
    document.getElementById("raidTimer").textContent = "⏱ 00:00";

    if (raidTimerId) clearInterval(raidTimerId);
    raidTimerId = setInterval(() => {
      raidSeconds++;
      const el = document.getElementById("raidTimer");
      if (el) el.textContent = "⏱ " + formatTime(raidSeconds);
    }, 1000);

    renderQuizQuestion("raid");
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // =========================================================
  // OLAY DİNLEYİCİLERİ VE BAŞLATMA
  // =========================================================
  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        SoundEngine.sfxClick();
        switchView(btn.dataset.view);
      });
    });

    document.getElementById("btnAudio").addEventListener("click", () => {
      state.audioOn = !state.audioOn;
      if (state.audioOn) {
        SoundEngine.startMusic();
        SoundEngine.sfxClick();
      } else {
        SoundEngine.stopMusic();
      }
      saveState();
      updateHUD();
    });

    document.querySelectorAll(".filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        SoundEngine.sfxClick();
        document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        currentFilter = chip.dataset.grade;
        renderMissionsGrid();
      });
    });

    document.getElementById("btnBackToMap").addEventListener("click", () => {
      SoundEngine.sfxClick();
      switchView("map");
    });

    document.getElementById("tabBriefing").addEventListener("click", () => {
      SoundEngine.sfxClick();
      setMissionPhase("briefing");
    });

    document.getElementById("tabQuiz").addEventListener("click", () => {
      SoundEngine.sfxClick();
      setMissionPhase("quiz");
    });

    document.getElementById("btnStartOperation").addEventListener("click", () => {
      SoundEngine.sfxClick();
      setMissionPhase("quiz");
    });

    document.getElementById("csSearch").addEventListener("input", renderCheatsheet);

    document.querySelectorAll(".cs-filter").forEach(btn => {
      btn.addEventListener("click", () => {
        SoundEngine.sfxClick();
        document.querySelectorAll(".cs-filter").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCsGrade = btn.dataset.csgrade;
        renderCheatsheet();
      });
    });

    document.querySelectorAll(".raid-choice").forEach(btn => {
      btn.addEventListener("click", () => {
        SoundEngine.sfxClick();
        startRaid(btn.dataset.raid);
      });
    });

    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (confirm("Tüm yıldızlar, Vice $ ve baskın rekorları sıfırlansın mı?")) {
        state = structuredCloneSafe(defaultState);
        SoundEngine.stopMusic();
        saveState();
        updateHUD();
        renderLeonidaMap();
        renderMissionsGrid();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    updateHUD();
    renderLeonidaMap();
    renderMissionsGrid();
    renderCheatsheet();
    initLab();
  });
})();