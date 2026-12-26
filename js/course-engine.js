/* ==========================================================================
   道安講習互動教材｜共用互動教學引擎 (course-engine.js)
   架構：方案 B 單課模組化 ＋ 方案 1 五關節奏 ＋ 互動 A、B、D
   ========================================================================== */

(function () {
  const DATA = window.COURSE_DATA;
  if (!DATA) {
    console.error("找不到 window.COURSE_DATA，請確認已載入 js/course-data.js");
    return;
  }

  let currentStepIndex = 0;
  let timerSeconds = (DATA.meta.durationMinutes || 50) * 60;
  let timerInterval = null;

  // 新關卡 2：法規架構與處罰體系（3 分頁 × 每頁 2 張大圖）
  let fwCategory = "arch";
  let fwPage = 0;

  // 互動 A：處罰名詞 3 題閃電盲猜
  let miniQuizIndex = 0;
  const miniQuizAnswered = {};

  // 互動 B：💰 今日賺回學費即時省錢計數器（避免重複計分）
  let totalSavedAmount = 0;
  const creditedKeys = new Set();

  // 互動 D：🎲 破冰提問
  let icebreakerIndex = 0;

  // 關卡 3：記點模擬狀態（新制：1 年可自費上課 2 次，每次抵 2 點、最多抵 4 點）
  let currentPoints = 0;
  let courseDiscountCount = 0;
  const MAX_COURSE_DISCOUNT = 2;
  let reportPage = 0;
  let remedyPage = 0;

  // 關卡 4：判案狀態
  let currentJudgeIndex = 0;

  // 關卡 5：翻牌狀態
  let flipCategory = "all";
  let flipPage = 0;

  /* ==================== 初始化入口 ==================== */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderStep1Recap();
    renderStep2Framework("arch", true);
    initPunishMiniQuiz();
    renderStep3ReportAndPoints();
    renderStep4Judge(0);
    renderStep5Cards("all", true);
    renderStatuteArchive("");
    bindGlobalControls();
    goToStep(0);
    updateTimerDisplay();
    updateSavingsUI(false);
  });

  /* ==================== 互動 B：省錢計數器邏輯 ==================== */
  function creditSavings(key, amount) {
    if (!key || !amount || creditedKeys.has(key)) return;
    creditedKeys.add(key);
    totalSavedAmount += amount;
    updateSavingsUI(true);
  }

  function updateSavingsUI(animate) {
    const formatted = totalSavedAmount.toLocaleString("zh-TW");
    const pill = document.getElementById("savings-pill");
    if (pill) {
      pill.textContent = `💰 已省 $${formatted}`;
      if (animate) {
        pill.classList.remove("pop");
        void pill.offsetWidth;
        pill.classList.add("pop");
        setTimeout(() => pill.classList.remove("pop"), 380);
      }
    }

    const finaleText = document.getElementById("finale-summary-text");
    if (finaleText) {
      const roi = totalSavedAmount > 0 ? Math.round(totalSavedAmount / 600) : 0;
      finaleText.innerHTML = `🎉 <strong>課程結語：</strong>法規是保護自己與家人的護身符！今天已幫大家避開累計 <strong>$${formatted} 元</strong> 潛在罰鍰${
        roi > 0 ? `（相當於 600 元學費回本 <strong>${roi} 倍</strong>！）` : ""
      }，祝福各位一路平安，永遠不用再回來上道安講習！`;
    }
  }

  function openSavingsModal() {
    const formatted = totalSavedAmount.toLocaleString("zh-TW");
    const roi = totalSavedAmount > 0 ? Math.round(totalSavedAmount / 600) : 0;
    const count = creditedKeys.size;
    const body = document.getElementById("savings-modal-body");
    body.innerHTML = `
      <div style="text-align:center; padding:12px 0;">
        <div style="font-size:1.05rem; color:#94a3b8;">本堂課全場已解鎖 <strong>${count}</strong> 個避雷關卡，累計幫大家省下：</div>
        <div style="font-size:2.6rem; font-weight:900; color:#4ade80; margin:10px 0;">NT$ ${formatted} 元</div>
        <div style="font-size:1.18rem; color:#fde68a; font-weight:800;">
          ${
            roi >= 1
              ? `🔥 今天 600 元上課費，已經回本 <strong>${roi} 倍</strong> 啦！`
              : "💡 繼續闖關（判案、翻牌、看臨停圖解），把今天的上課費賺回來！"
          }
        </div>
        <div style="margin-top:14px; font-size:1rem; color:#cbd5e1;">
          保住荷包、避免車牌被吊扣、更守住自己與家人的平安——這 50 分鐘超值！
        </div>
      </div>`;
    document.getElementById("savings-modal").classList.add("open");
  }

  /* ==================== 頂部導覽與計時器 ==================== */
  function renderHeader() {
    document.getElementById("brand-badge").textContent = DATA.meta.badge;
    document.getElementById("brand-title").textContent = DATA.meta.title;

    const navWrap = document.getElementById("nav-steps");
    navWrap.innerHTML = DATA.meta.steps
      .map(
        (s, idx) => `
      <button class="nav-btn" data-step="${idx}">
        <span>${s.label}</span>
        <span class="nav-time">${s.time}</span>
      </button>`
      )
      .join("");

    navWrap.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => goToStep(Number(btn.dataset.step)));
    });
  }

  function goToStep(index) {
    const total = DATA.meta.steps.length;
    if (index < 0 || index >= total) return;
    currentStepIndex = index;

    document.querySelectorAll(".section").forEach((sec, i) => {
      sec.classList.toggle("active", i === index);
    });
    document.querySelectorAll(".nav-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
    });

    const footerStep = document.getElementById("footer-step-info");
    if (footerStep) {
      footerStep.textContent = `目前關卡：${DATA.meta.steps[index].label}（${index + 1} / ${total}）｜鍵盤 ← / → 快速切換`;
    }
    document.getElementById("main-scroll").scrollTop = 0;
  }

  function updateTimerDisplay() {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const s = String(timerSeconds % 60).padStart(2, "0");
    const el = document.getElementById("timer-display");
    el.textContent = `${m}:${s}`;
    el.style.color = timerSeconds <= 300 ? "#ef4444" : "#f59e0b";
  }

  function bindGlobalControls() {
    // 計時器（支援自訂分鐘與時間到休息提醒）
    let customPresetMins = DATA.meta.durationMinutes || 50;
    let breakTimerId = null;
    let breakSecsLeft = 600;

    function playGentleChime() {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.type = "sine"; osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.22);
          gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.22 + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.22 + 0.55);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.22); osc.stop(ctx.currentTime + i * 0.22 + 0.6);
        });
      } catch (e) {}
    }

    function showBreakAlert() {
      const chk = document.getElementById("rsBreakSoundChk");
      if (!chk || chk.checked) {
        playGentleChime();
        const msg = document.getElementById("rsBreakMsgInput")?.value?.trim() || "☕ 本節課時間到！建議讓學員休息 10 分鐘，起身喝水活動一下～";
        const txtEl = document.getElementById("rsBreakAlertText");
        if (txtEl) txtEl.textContent = msg;
        const box = document.getElementById("rsBreakClockBox");
        if (box) box.style.display = "none";
        const sb = document.getElementById("rsStartBreakBtn");
        if (sb) sb.style.display = "inline-flex";
        document.getElementById("rsBreakAlertModal")?.classList.add("open");
      }
    }

    function startOrPauseTimer() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        document.getElementById("timer-start").textContent = "繼續";
        return;
      }
      if (timerSeconds <= 0) {
        timerSeconds = customPresetMins * 60;
        updateTimerDisplay();
      }
      document.getElementById("timer-start").textContent = "暫停";
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
          if (timerSeconds === 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            document.getElementById("timer-start").textContent = "時間到";
            showBreakAlert();
          }
        }
      }, 1000);
    }

    document.getElementById("timer-start").addEventListener("click", startOrPauseTimer);

    document.getElementById("timer-reset").addEventListener("click", () => {
      clearInterval(timerInterval);
      timerInterval = null;
      timerSeconds = customPresetMins * 60;
      document.getElementById("timer-start").textContent = "開始";
      updateTimerDisplay();
    });

    const openTimerModal = () => {
      const inp = document.getElementById("rsCustomMinsInput");
      if (inp) inp.value = Math.max(1, Math.round(timerSeconds / 60) || customPresetMins);
      document.getElementById("rsTimerModal")?.classList.add("open");
    };
    const closeTimerModal = () => document.getElementById("rsTimerModal")?.classList.remove("open");
    const closeBreakAlert = () => {
      clearInterval(breakTimerId); breakTimerId = null;
      document.getElementById("rsBreakAlertModal")?.classList.remove("open");
    };

    document.getElementById("timer-display")?.addEventListener("click", openTimerModal);
    document.getElementById("timer-config")?.addEventListener("click", openTimerModal);
    document.getElementById("rsCloseTimerBtn")?.addEventListener("click", closeTimerModal);
    document.getElementById("rsTimerModal")?.addEventListener("click", (e) => { if (e.target.id === "rsTimerModal") closeTimerModal(); });
    document.querySelectorAll(".rs-preset-btn").forEach(b => b.addEventListener("click", () => {
      const inp = document.getElementById("rsCustomMinsInput");
      if (inp) inp.value = b.dataset.mins;
    }));
    document.getElementById("rsMinus5Btn")?.addEventListener("click", () => {
      const inp = document.getElementById("rsCustomMinsInput");
      if (inp) inp.value = Math.max(1, (parseInt(inp.value, 10) || customPresetMins) - 5);
    });
    document.getElementById("rsPlus5Btn")?.addEventListener("click", () => {
      const inp = document.getElementById("rsCustomMinsInput");
      if (inp) inp.value = Math.min(180, (parseInt(inp.value, 10) || customPresetMins) + 5);
    });
    document.getElementById("rsAddLive5Btn")?.addEventListener("click", () => {
      timerSeconds = Math.max(60, timerSeconds + 5 * 60);
      updateTimerDisplay();
      closeTimerModal();
    });
    const applyCustom = (autoStart) => {
      const raw = parseInt(document.getElementById("rsCustomMinsInput")?.value, 10);
      customPresetMins = isNaN(raw) ? 50 : Math.max(1, Math.min(180, raw));
      clearInterval(timerInterval); timerInterval = null;
      timerSeconds = customPresetMins * 60;
      document.getElementById("timer-start").textContent = "開始";
      updateTimerDisplay();
      closeTimerModal();
      if (autoStart) startOrPauseTimer();
    };
    document.getElementById("rsApplyOnlyBtn")?.addEventListener("click", () => applyCustom(false));
    document.getElementById("rsApplyStartBtn")?.addEventListener("click", () => applyCustom(true));
    document.getElementById("rsStartBreakBtn")?.addEventListener("click", () => {
      clearInterval(breakTimerId); breakSecsLeft = 600;
      document.getElementById("rsBreakClockBox").style.display = "block";
      document.getElementById("rsStartBreakBtn").style.display = "none";
      const upd = () => {
        const m = String(Math.floor(breakSecsLeft / 60)).padStart(2, "0");
        const s = String(breakSecsLeft % 60).padStart(2, "0");
        document.getElementById("rsBreakClockDisplay").textContent = `${m}:${s}`;
      };
      upd();
      breakTimerId = setInterval(() => {
        if (breakSecsLeft > 0) {
          breakSecsLeft--; upd();
          if (breakSecsLeft === 0) {
            clearInterval(breakTimerId); breakTimerId = null;
            playGentleChime();
            document.getElementById("rsBreakClockDisplay").textContent = "準備上課！";
          }
        }
      }, 1000);
    });
    document.getElementById("rsExtend5Btn")?.addEventListener("click", () => {
      closeBreakAlert();
      timerSeconds = 5 * 60;
      updateTimerDisplay();
      startOrPauseTimer();
    });
    document.getElementById("rsCloseBreakBtn")?.addEventListener("click", closeBreakAlert);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeBreakAlert(); closeTimerModal(); }
    });

    // 🔴 紅字重點透視鏡開關
    const redBtn = document.getElementById("red-focus-btn");
    redBtn.addEventListener("click", () => {
      const on = document.body.classList.toggle("red-focus-mode");
      redBtn.classList.toggle("active", on);
      redBtn.textContent = on ? "🔴 紅字透視：開" : "🔴 紅字透視";
    });

    // 🎯 投影雷射筆開關（pointer-events: none，完全不影響翻牌、按鈕與圖片放大）
    const laserBtn = document.getElementById("laser-toggle-btn");
    const laserDot = document.getElementById("laser-dot");
    const toggleLaserMode = () => {
      const on = document.body.classList.toggle("laser-mode");
      if (laserBtn) {
        laserBtn.classList.toggle("active", on);
        laserBtn.textContent = on ? "🎯 雷射筆：開" : "🎯 雷射筆";
      }
      if (!on && laserDot) laserDot.classList.remove("visible");
    };
    if (laserBtn) laserBtn.addEventListener("click", toggleLaserMode);

    document.addEventListener("mousemove", (e) => {
      if (!document.body.classList.contains("laser-mode") || !laserDot) return;
      laserDot.style.transform = `translate3d(${e.clientX - 8}px, ${e.clientY - 8}px, 0)`;
      laserDot.classList.add("visible");
    });
    document.addEventListener("mouseleave", () => {
      if (laserDot) laserDot.classList.remove("visible");
    });
    document.addEventListener("mousedown", (e) => {
      if (!document.body.classList.contains("laser-mode")) return;
      const ripple = document.createElement("div");
      ripple.className = "laser-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });

    // 💰 互動 B：省錢成績單彈窗
    const savingsModal = document.getElementById("savings-modal");
    document.getElementById("savings-pill").addEventListener("click", openSavingsModal);
    document.getElementById("open-savings-summary-btn").addEventListener("click", openSavingsModal);
    document.getElementById("close-savings-btn").addEventListener("click", () => savingsModal.classList.remove("open"));
    document.getElementById("close-savings-ok-btn").addEventListener("click", () => savingsModal.classList.remove("open"));
    savingsModal.addEventListener("click", (e) => {
      if (e.target === savingsModal) savingsModal.classList.remove("open");
    });

    // 🎲 互動 D：破冰快閃提問彈窗
    const iceModal = document.getElementById("icebreaker-modal");
    const showIcebreaker = (idx) => {
      const list = DATA.icebreakers || [];
      if (!list.length) return;
      icebreakerIndex = ((idx % list.length) + list.length) % list.length;
      document.getElementById("icebreaker-q").textContent = list[icebreakerIndex].q;
      const tipEl = document.getElementById("icebreaker-tip");
      tipEl.textContent = list[icebreakerIndex].tip;
      tipEl.classList.remove("show");
      document.getElementById("toggle-icebreaker-tip-btn").textContent = "💡 顯示講師接話提示";
    };
    document.getElementById("open-icebreaker-btn").addEventListener("click", () => {
      showIcebreaker(icebreakerIndex);
      iceModal.classList.add("open");
    });
    document.getElementById("next-icebreaker-btn").addEventListener("click", () => {
      showIcebreaker(icebreakerIndex + 1);
    });
    document.getElementById("toggle-icebreaker-tip-btn").addEventListener("click", () => {
      const tipEl = document.getElementById("icebreaker-tip");
      const shown = tipEl.classList.toggle("show");
      document.getElementById("toggle-icebreaker-tip-btn").textContent = shown ? "🙈 隱藏提示" : "💡 顯示講師接話提示";
    });
    document.getElementById("close-icebreaker-btn").addEventListener("click", () => iceModal.classList.remove("open"));
    iceModal.addEventListener("click", (e) => {
      if (e.target === iceModal) iceModal.classList.remove("open");
    });

    // 📖 完整紅字條文速查彈窗
    const modal = document.getElementById("statute-modal");
    document.getElementById("open-statute-btn").addEventListener("click", () => modal.classList.add("open"));
    document.getElementById("close-statute-btn").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
    document.getElementById("statute-search").addEventListener("input", (e) => {
      renderStatuteArchive(e.target.value.trim());
    });

    // 上一關／下一關
    document.getElementById("prev-step-btn").addEventListener("click", () => goToStep(currentStepIndex - 1));
    document.getElementById("next-step-btn").addEventListener("click", () => goToStep(currentStepIndex + 1));

    // 首頁 CTA 按鈕
    const startBtn = document.getElementById("hero-start-btn");
    if (startBtn) startBtn.addEventListener("click", () => goToStep(1));

    // 全站插圖點擊全螢幕放大燈箱（事件委派）
    const lightbox = document.getElementById("img-lightbox");
    const lightboxImg = document.getElementById("img-lightbox-target");
    if (lightbox && lightboxImg) {
      document.addEventListener("click", (e) => {
        const directZoom = e.target.closest(".ruler-box[data-zoom]");
        if (directZoom) {
          lightboxImg.src = directZoom.dataset.zoom;
          lightbox.classList.add("open");
          if (directZoom.dataset.saveKey && directZoom.dataset.saveAmt) {
            creditSavings(directZoom.dataset.saveKey, Number(directZoom.dataset.saveAmt));
          }
          return;
        }
        const wrap = e.target.closest(".hero-visual-wrap, .law-card-img-wrap");
        if (wrap) {
          const img = wrap.querySelector("img");
          if (img) {
            lightboxImg.src = img.src;
            lightbox.classList.add("open");
          }
        }
      });
      lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
    }

    // 鍵盤快捷鍵（L 切換雷射筆、←/→ 切換關卡、ESC 關閉彈窗）
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "l" || e.key === "L") {
        toggleLaserMode();
        return;
      }
      if (e.key === "Escape") {
        if (lightbox) lightbox.classList.remove("open");
        modal.classList.remove("open");
        iceModal.classList.remove("open");
        savingsModal.classList.remove("open");
        return;
      }
      if (
        (lightbox && lightbox.classList.contains("open")) ||
        modal.classList.contains("open") ||
        iceModal.classList.contains("open") ||
        savingsModal.classList.contains("open")
      ) {
        return;
      }
      if (e.key === "ArrowRight") goToStep(currentStepIndex + 1);
      if (e.key === "ArrowLeft") goToStep(currentStepIndex - 1);
    });
  }

  /* ==================== 關卡 1：開場路線圖點擊與相容保護 ==================== */
  function renderStep1Recap() {
    document.querySelectorAll("#hero-roadmap .roadmap-item").forEach((btn) => {
      btn.addEventListener("click", () => goToStep(Number(btn.dataset.goto)));
    });

    const grid = document.getElementById("recap-grid");
    const detailBox = document.getElementById("recap-detail-box");
    if (!grid || !detailBox || !DATA.recapItems) return;

    grid.innerHTML = DATA.recapItems
      .map(
        (item, idx) => `
      <button class="recap-chip ${idx === 0 ? "checked" : ""}" data-idx="${idx}">
        <div class="recap-chip-title">
          <span>✅ ${item.title}</span>
          <span class="sync-badge">${item.tag}</span>
        </div>
        <div class="recap-chip-sub">${item.short}</div>
      </button>`
      )
      .join("");

    detailBox.innerHTML = DATA.recapItems[0].detail;

    grid.querySelectorAll(".recap-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.add("checked");
        const item = DATA.recapItems[Number(chip.dataset.idx)];
        detailBox.innerHTML = item.detail;
      });
    });
  }

  /* ==================== 新關卡 2：法規架構與處罰體系（14 張圖） ==================== */
  function renderStep2Framework(cat, resetPage) {
    fwCategory = cat;
    if (resetPage) fwPage = 0;

    document.querySelectorAll("#framework-tabs .sub-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.fw === cat);
    });

    // 切換到「處罰對象與 15 種處罰」時顯示互動 A 盲猜面板
    const quizPanel = document.getElementById("punish-mini-quiz-panel");
    if (quizPanel) {
      quizPanel.style.display = cat === "punish" ? "block" : "none";
    }

    const cards = DATA.lawFramework[cat] || [];
    renderPagedLawCards("framework-grid", cards, fwPage, "fw-page-info", "fw-prev-btn", "fw-next-btn");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("#framework-tabs .sub-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderStep2Framework(btn.dataset.fw, true));
    });
    document.getElementById("fw-prev-btn").addEventListener("click", () => {
      if (fwPage > 0) {
        fwPage--;
        renderStep2Framework(fwCategory, false);
      }
    });
    document.getElementById("fw-next-btn").addEventListener("click", () => {
      const list = DATA.lawFramework[fwCategory] || [];
      const maxPage = Math.ceil(list.length / 2) - 1;
      if (fwPage < maxPage) {
        fwPage++;
        renderStep2Framework(fwCategory, false);
      }
    });
  });

  /* ==================== 互動 A：處罰名詞 3 題閃電盲猜 ==================== */
  function initPunishMiniQuiz() {
    const toggleBtn = document.getElementById("toggle-mini-quiz-btn");
    const body = document.getElementById("mini-quiz-body");
    if (!toggleBtn || !body) return;

    toggleBtn.addEventListener("click", () => {
      const open = body.classList.toggle("open");
      toggleBtn.textContent = open ? "🔼 收合盲猜" : "🎮 展開考考大家";
    });

    document.getElementById("mini-quiz-prev").addEventListener("click", () => {
      if (miniQuizIndex > 0) renderPunishMiniQuiz(miniQuizIndex - 1);
    });
    document.getElementById("mini-quiz-next").addEventListener("click", () => {
      if (miniQuizIndex < DATA.punishMiniQuiz.length - 1) renderPunishMiniQuiz(miniQuizIndex + 1);
    });

    renderPunishMiniQuiz(0);
  }

  function renderPunishMiniQuiz(idx) {
    miniQuizIndex = idx;
    const list = DATA.punishMiniQuiz || [];
    const item = list[idx];
    if (!item) return;

    document.getElementById("mini-quiz-counter").textContent = `第 ${idx + 1} / ${list.length} 題`;
    document.getElementById("mini-quiz-q").textContent = item.q;
    const optsWrap = document.getElementById("mini-quiz-opts");
    const expEl = document.getElementById("mini-quiz-exp");
    const prevChoice = miniQuizAnswered[idx];

    optsWrap.innerHTML = item.opts
      .map((opt, oIdx) => {
        let cls = "mini-quiz-opt";
        if (prevChoice !== undefined) {
          if (oIdx === item.ans) cls += " correct";
          else if (oIdx === prevChoice) cls += " wrong";
        }
        return `<button class="${cls}" data-oidx="${oIdx}">${opt}</button>`;
      })
      .join("");

    if (prevChoice !== undefined) {
      expEl.innerHTML = item.explain;
      expEl.classList.add("show");
    } else {
      expEl.classList.remove("show");
    }

    optsWrap.querySelectorAll(".mini-quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        miniQuizAnswered[idx] = Number(btn.dataset.oidx);
        creditSavings(`miniquiz_${idx}`, 1800);
        renderPunishMiniQuiz(idx);
      });
    });

    document.getElementById("mini-quiz-prev").disabled = idx === 0;
    document.getElementById("mini-quiz-next").disabled = idx >= list.length - 1;
  }

  /* ==================== 關卡 3：舉發、記點模擬器與救濟 ==================== */
  function renderStep3ReportAndPoints() {
    document.querySelectorAll("#step3-tabs .sub-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        document.querySelectorAll("#step3-tabs .sub-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll("#step3 .tab-pane").forEach((p) => p.classList.toggle("active", p.id === target));
      });
    });

    // Tab 1：舉發與講習卡片（每頁固定 2 張大卡）
    renderPagedLawCards("step2-report-grid", DATA.step2ReportCards, reportPage, "report-page-info", "report-prev-btn", "report-next-btn");
    document.getElementById("report-prev-btn").addEventListener("click", () => {
      if (reportPage > 0) {
        reportPage--;
        renderPagedLawCards("step2-report-grid", DATA.step2ReportCards, reportPage, "report-page-info", "report-prev-btn", "report-next-btn");
      }
    });
    document.getElementById("report-next-btn").addEventListener("click", () => {
      const maxPage = Math.ceil(DATA.step2ReportCards.length / 2) - 1;
      if (reportPage < maxPage) {
        reportPage++;
        renderPagedLawCards("step2-report-grid", DATA.step2ReportCards, reportPage, "report-page-info", "report-prev-btn", "report-next-btn");
      }
    });

    // Tab 2：違規記點 12 點生命條模擬器
    const vioWrap = document.getElementById("violation-btn-grid");
    vioWrap.innerHTML = DATA.pointsViolations
      .map(
        (v, idx) => `
      <button class="vio-btn" data-pts="${v.pts}" data-idx="${idx}">
        <span>${v.name}</span>
        <span class="vio-pts">+${v.pts} 點</span>
      </button>`
      )
      .join("");

    vioWrap.querySelectorAll(".vio-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentPoints = Math.min(12, currentPoints + Number(btn.dataset.pts));
        updatePointsUI();
      });
    });

    document.getElementById("btn-course-discount").addEventListener("click", () => {
      if (courseDiscountCount >= MAX_COURSE_DISCOUNT) return;
      if (currentPoints < 6) {
        alert("依條例 §63 新制規定，須「1 年內記點達 6 點以上」才可申請自費道安講習扣抵 2 點（1 年限 2 次，最多抵 4 點）喔！");
        return;
      }
      currentPoints = Math.max(0, currentPoints - 2);
      courseDiscountCount++;
      updatePointsUI();
    });

    document.getElementById("btn-points-reset").addEventListener("click", () => {
      currentPoints = 0;
      courseDiscountCount = 0;
      updatePointsUI();
    });

    updatePointsUI();

    // Tab 3：救濟 30 天、牌照定檢與加刑紅線（每頁固定 2 張大卡）
    renderPagedLawCards("step2-remedy-grid", DATA.step2RemedyCards, remedyPage, "remedy-page-info", "remedy-prev-btn", "remedy-next-btn");
    document.getElementById("remedy-prev-btn").addEventListener("click", () => {
      if (remedyPage > 0) {
        remedyPage--;
        renderPagedLawCards("step2-remedy-grid", DATA.step2RemedyCards, remedyPage, "remedy-page-info", "remedy-prev-btn", "remedy-next-btn");
      }
    });
    document.getElementById("remedy-next-btn").addEventListener("click", () => {
      const maxPage = Math.ceil(DATA.step2RemedyCards.length / 2) - 1;
      if (remedyPage < maxPage) {
        remedyPage++;
        renderPagedLawCards("step2-remedy-grid", DATA.step2RemedyCards, remedyPage, "remedy-page-info", "remedy-prev-btn", "remedy-next-btn");
      }
    });
  }

  function renderPagedLawCards(gridId, cards, page, infoId, prevId, nextId) {
    const perPage = 2;
    const totalPages = Math.max(1, Math.ceil(cards.length / perPage));
    const slice = cards.slice(page * perPage, page * perPage + perPage);
    document.getElementById(gridId).innerHTML = slice
      .map((c) => {
        if (c.image) {
          return `
          <div class="law-card is-image-card">
            <div class="law-card-img-wrap" title="點擊放大全螢幕投影">
              <img src="${c.image}" alt="${c.title}" />
              <span class="hero-visual-badge">🔍 點擊放大投影</span>
            </div>
          </div>`;
        }
        return `
        <div class="law-card">
          <div class="law-card-head">
            <div class="law-card-title">${c.title}</div>
            <span class="law-ref">${c.ref}</span>
          </div>
          <div class="law-text">${c.body}</div>
          <div class="humor-note">${c.humor}</div>
        </div>`;
      })
      .join("");

    document.getElementById(infoId).textContent = `第 ${page + 1} / ${totalPages} 頁（共 ${cards.length} 張重點大卡）`;
    document.getElementById(prevId).disabled = page === 0;
    document.getElementById(nextId).disabled = page >= totalPages - 1;
  }

  function updatePointsUI() {
    document.getElementById("points-count-label").textContent = `${currentPoints} / 12 點`;
    const bar = document.getElementById("hp-bar-outer");
    bar.innerHTML = Array.from({ length: 12 }, (_, i) => {
      let cls = "hp-seg";
      if (i < currentPoints) {
        cls += currentPoints >= 12 ? " used" : currentPoints >= 6 ? " warn" : " used";
      }
      return `<div class="${cls}"></div>`;
    }).join("");

    const discountBtn = document.getElementById("btn-course-discount");
    discountBtn.disabled = courseDiscountCount >= MAX_COURSE_DISCOUNT || currentPoints < 6;
    if (courseDiscountCount >= MAX_COURSE_DISCOUNT) {
      discountBtn.textContent = "✅ 本年度已用滿 2 次折抵（共抵 4 點上限）";
    } else {
      const remain = MAX_COURSE_DISCOUNT - courseDiscountCount;
      discountBtn.textContent = `🎓 滿 6 點自費道安講習抵 2 點（本年剩 ${remain} 次／最多抵 4 點）`;
    }

    const banner = document.getElementById("points-status-banner");
    banner.className = "points-status-banner";
    if (currentPoints === 0) {
      banner.innerHTML = "🟢 <strong>優良駕駛滿血中！</strong>請點選左側常見違規，看看駕照點數怎麼快速蒸發！";
    } else if (currentPoints < 6) {
      banner.innerHTML = `🟡 已累積 <strong>${currentPoints} 點</strong>（本年已自費折抵 ${courseDiscountCount}/2 次）：小心！再集幾張紅單就要進警告區了。`;
      banner.classList.add("warning");
    } else if (currentPoints < 12) {
      const remainText =
        courseDiscountCount < MAX_COURSE_DISCOUNT
          ? `現在可依條例 §63 新制申請<span class="red-key">自費道安講習扣抵 2 點</span>（1 年限 2 次、最多抵 4 點，剩 ${MAX_COURSE_DISCOUNT - courseDiscountCount} 次）幫駕照補血！`
          : `本年度 2 次自費講習（4 點）已用完，請務必小心別滿 12 點！`;
      banner.innerHTML = `🟠 <strong>警報！已達 ${currentPoints} 點！</strong>${remainText}`;
      banner.classList.add("warning");
    } else {
      banner.innerHTML = `🔴 <strong>爆表！1 年內達 12 點 → 吊扣駕照 2 個月！</strong>若 <span class="red-key">2 年內吊扣 2 次再記點，直接吊銷駕照！</span>`;
      banner.classList.add("danger");
    }
  }

  /* ==================== 關卡 4：馬路大法官 6 大互動 SVG 判案場 ==================== */
  function renderStep4Judge(idx) {
    currentJudgeIndex = idx;
    const tabsWrap = document.getElementById("judge-tabs");
    tabsWrap.innerHTML = DATA.judgeCases
      .map(
        (c, i) => `
      <button class="sub-tab-btn ${i === idx ? "active" : ""}" data-jidx="${i}">${c.tab}</button>`
      )
      .join("");

    tabsWrap.querySelectorAll(".sub-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderStep4Judge(Number(btn.dataset.jidx)));
    });

    const item = DATA.judgeCases[idx];
    document.getElementById("judge-title").textContent = item.title;
    document.getElementById("judge-question").textContent = item.question;
    document.getElementById("svg-stage-content").innerHTML = buildScenarioSVG(item.svgType, false);

    const stamp = document.getElementById("judge-stamp");
    stamp.textContent = item.stamp;
    stamp.classList.remove("show");

    const verdict = document.getElementById("judge-verdict");
    verdict.classList.remove("show");
    if (item.verdictImages && item.verdictImages.length) {
      verdict.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(${Math.min(2, item.verdictImages.length)}, 1fr); gap:10px; margin-top:4px;">
          ${item.verdictImages
            .map(
              (img) => `
            <div class="law-card-img-wrap" title="點擊放大全螢幕投影">
              <img src="${img.src}" alt="${img.label}" style="max-height:220px;" />
              <span class="hero-visual-badge">${img.label}</span>
            </div>`
            )
            .join("")}
        </div>`;
    } else if (item.verdictImage) {
      verdict.innerHTML = `
        <div class="law-card-img-wrap" style="margin-top:4px;" title="點擊放大全螢幕投影">
          <img src="${item.verdictImage}" alt="${item.title} 判決圖解" style="max-height:280px;" />
          <span class="hero-visual-badge">🔍 點擊放大投影</span>
        </div>`;
    } else {
      verdict.innerHTML = `${item.verdict}<div class="humor-note">${item.humor}</div>`;
    }

    const optsWrap = document.getElementById("judge-options");
    optsWrap.innerHTML = item.options
      .map((opt, oIdx) => `<button class="judge-opt-btn" data-oidx="${oIdx}">${opt}</button>`)
      .join("");

    optsWrap.querySelectorAll(".judge-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.oidx);
        optsWrap.querySelectorAll(".judge-opt-btn").forEach((b, bIdx) => {
          b.classList.remove("correct", "wrong");
          if (bIdx === item.correctIndex) b.classList.add("correct");
          else if (bIdx === chosen) b.classList.add("wrong");
        });
        stamp.classList.add("show");
        verdict.classList.add("show");
        document.getElementById("svg-stage-content").innerHTML = buildScenarioSVG(item.svgType, true);
        if (item.savedAmount) creditSavings(`judge_${item.id}`, item.savedAmount);
      });
    });
  }

  function buildScenarioSVG(type, revealed) {
    if (type === "intersection") {
      return `
      <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="300" fill="#0f172a" rx="12"/>
        <rect x="200" y="0" width="120" height="300" fill="#334155"/>
        <rect x="0" y="95" width="520" height="110" fill="#334155"/>
        <line x1="260" y1="0" x2="260" y2="95" stroke="#facc15" stroke-width="3" stroke-dasharray="10,8"/>
        <line x1="260" y1="205" x2="260" y2="300" stroke="#facc15" stroke-width="3" stroke-dasharray="10,8"/>
        <line x1="0" y1="150" x2="200" y2="150" stroke="#facc15" stroke-width="3" stroke-dasharray="10,8"/>
        <line x1="320" y1="150" x2="520" y2="150" stroke="#facc15" stroke-width="3" stroke-dasharray="10,8"/>
        <rect x="${revealed ? 120 : 140}" y="160" width="64" height="34" rx="8" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <text x="${revealed ? 152 : 172}" y="182" fill="#0f172a" font-size="13" font-weight="900" text-anchor="middle">左方車</text>
        <rect x="272" y="${revealed ? 125 : 215}" width="36" height="62" rx="8" fill="#f8fafc" stroke="#22c55e" stroke-width="2.5"/>
        <text x="290" y="${revealed ? 160 : 250}" fill="#0f172a" font-size="12" font-weight="900" text-anchor="middle">右車</text>
        ${
          revealed
            ? `<path d="M290 210 L290 80" stroke="#22c55e" stroke-width="5" marker-end="url(#arrG)"/>
               <rect x="112" y="205" width="84" height="24" rx="6" fill="#ef4444"/>
               <text x="154" y="221" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">暫停禮讓!</text>
               <rect x="328" y="128" width="106" height="26" rx="6" fill="#16a34a"/>
               <text x="381" y="145" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">右方車先行 ✓</text>`
            : `<text x="260" y="34" fill="#fde68a" font-size="15" font-weight="900" text-anchor="middle">無號誌路口：同車道數、皆直行，誰先走？</text>`
        }
        <defs>
          <marker id="arrG" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#22c55e"/>
          </marker>
        </defs>
      </svg>`;
    }
    if (type === "mountain") {
      return `
      <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="300" fill="#0f172a" rx="12"/>
        <path d="M0 0 L150 0 L125 90 L145 190 L115 300 L0 300 Z" fill="#475569"/>
        <text x="65" y="150" fill="#e2e8f0" font-size="16" font-weight="900" text-anchor="middle">⛰️ 山壁</text>
        <rect x="145" y="0" width="210" height="300" fill="#334155"/>
        <rect x="355" y="0" width="165" height="300" fill="#1e1b4b"/>
        <line x1="355" y1="0" x2="355" y2="300" stroke="#ef4444" stroke-width="4" stroke-dasharray="10,6"/>
        <text x="438" y="145" fill="#fca5a5" font-size="16" font-weight="900" text-anchor="middle">⚠️ 道路外緣</text>
        <text x="438" y="170" fill="#94a3b8" font-size="13" font-weight="700" text-anchor="middle">（再退一步變懸崖）</text>
        <rect x="${revealed ? 155 : 175}" y="175" width="52" height="82" rx="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <text x="${revealed ? 181 : 201}" y="220" fill="#0f172a" font-size="13" font-weight="900" text-anchor="middle">靠山A</text>
        <rect x="275" y="${revealed ? 130 : 45}" width="52" height="82" rx="10" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
        <text x="301" y="${revealed ? 175 : 90}" fill="#0f172a" font-size="13" font-weight="900" text-anchor="middle">外緣B</text>
        ${
          revealed
            ? `<rect x="150" y="264" width="90" height="24" rx="6" fill="#ef4444"/>
               <text x="195" y="280" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">靠山壁先讓!</text>
               <rect x="248" y="18" width="102" height="26" rx="6" fill="#16a34a"/>
               <text x="299" y="35" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">外緣車優先 ✓</text>`
            : `<text x="250" y="28" fill="#fde68a" font-size="15" font-weight="900" text-anchor="middle">狹窄山路會車：誰該禮讓？</text>`
        }
      </svg>`;
    }
    if (type === "roundabout") {
      return `
      <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="300" fill="#0f172a" rx="12"/>
        <circle cx="260" cy="150" r="112" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="260" cy="150" r="80" fill="none" stroke="#f8fafc" stroke-width="2" stroke-dasharray="8,8"/>
        <circle cx="260" cy="150" r="46" fill="#14532d" stroke="#22c55e" stroke-width="3"/>
        <text x="260" y="155" fill="#bbf7d0" font-size="14" font-weight="900" text-anchor="middle">無號誌圓環</text>
        <rect x="235" y="50" width="54" height="28" rx="8" fill="#22c55e" stroke="#fff" stroke-width="2"/>
        <text x="262" y="69" fill="#0f172a" font-size="12" font-weight="900" text-anchor="middle">環內車</text>
        <rect x="395" y="136" width="60" height="30" rx="8" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <text x="425" y="155" fill="#0f172a" font-size="12" font-weight="900" text-anchor="middle">進環車</text>
        ${
          revealed
            ? `<rect x="190" y="14" width="142" height="26" rx="6" fill="#16a34a"/>
               <text x="261" y="31" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">環內＆內側優先 ✓</text>
               <rect x="380" y="176" width="92" height="24" rx="6" fill="#ef4444"/>
               <text x="426" y="192" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">外車先禮讓!</text>`
            : `<text x="260" y="286" fill="#fde68a" font-size="14" font-weight="900" text-anchor="middle">準備進入無號誌圓環：環內車 vs. 進環車？</text>`
        }
      </svg>`;
    }
    if (type === "turn") {
      return `
      <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="300" fill="#0f172a" rx="12"/>
        <rect x="60" y="20" width="314" height="260" fill="#334155"/>
        <rect x="374" y="20" width="120" height="92" fill="#334155"/>
        <line x1="232" y1="20" x2="232" y2="280" stroke="#f8fafc" stroke-width="5"/>
        <rect x="184" y="230" width="96" height="22" rx="6" fill="#0f172a" opacity="0.88"/>
        <text x="232" y="245" fill="#f8fafc" font-size="11" font-weight="900" text-anchor="middle">快慢分隔線</text>
        <text x="145" y="268" fill="#cbd5e1" font-size="13" font-weight="800" text-anchor="middle">快車道</text>
        <text x="315" y="268" fill="#cbd5e1" font-size="13" font-weight="800" text-anchor="middle">慢車道</text>
        <path d="M164 175 Q215 68 430 62" fill="none" stroke="#ef4444" stroke-width="5" stroke-dasharray="8,6"/>
        <rect x="142" y="168" width="44" height="60" rx="8" fill="#ef4444" stroke="#fff" stroke-width="2"/>
        <text x="164" y="202" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">鬼切</text>
        <path d="M310 175 Q322 82 430 82" fill="none" stroke="#22c55e" stroke-width="5"/>
        <rect x="288" y="168" width="44" height="60" rx="8" fill="#22c55e" stroke="#fff" stroke-width="2"/>
        <text x="310" y="202" fill="#0f172a" font-size="12" font-weight="900" text-anchor="middle">右轉</text>
        ${
          revealed
            ? `<rect x="78" y="28" width="138" height="26" rx="6" fill="#ef4444"/>
               <text x="147" y="45" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">快車道禁右轉 ✗</text>
               <rect x="350" y="128" width="152" height="44" rx="8" fill="#16a34a"/>
               <text x="426" y="147" fill="#fff" font-size="12" font-weight="900" text-anchor="middle">30m前打方向燈</text>
               <text x="426" y="164" fill="#fef08a" font-size="11" font-weight="800" text-anchor="middle">打到「轉完」才關!</text>`
            : `<text x="260" y="292" fill="#fde68a" font-size="13" font-weight="900" text-anchor="middle">快慢車道右轉＋方向燈怎麼打？</text>`
        }
      </svg>`;
    }
    if (type === "ambulance") {
      return `
      <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="300" fill="#0f172a" rx="12"/>
        <rect x="0" y="65" width="520" height="170" fill="#334155"/>
        <line x1="0" y1="150" x2="520" y2="150" stroke="#f8fafc" stroke-width="3" stroke-dasharray="14,10"/>
        <rect x="55" y="112" width="135" height="72" rx="12" fill="#ffffff" stroke="#ef4444" stroke-width="3.5"/>
        <rect x="108" y="124" width="16" height="46" fill="#ef4444"/>
        <rect x="93" y="139" width="46" height="16" fill="#ef4444"/>
        <circle cx="176" cy="116" r="10" fill="#ef4444" opacity="0.85"/>
        <text x="122" y="206" fill="#fca5a5" font-size="13" font-weight="900" text-anchor="middle">🚑 救護車鳴笛中!</text>
        <rect x="300" y="${revealed ? 74 : 118}" width="92" height="52" rx="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <text x="346" y="${revealed ? 105 : 149}" fill="#0f172a" font-size="13" font-weight="900" text-anchor="middle">${revealed ? "立刻靠邊讓!" : "前方車輛"}</text>
        ${
          revealed
            ? `<path d="M200 148 L475 148" stroke="#22c55e" stroke-width="6" stroke-dasharray="10,6"/>
               <rect x="145" y="16" width="230" height="34" rx="8" fill="#dc2626"/>
               <text x="260" y="38" fill="#fff" font-size="14" font-weight="900" text-anchor="middle">不避讓：罰3,600＋吊銷駕照！</text>`
            : `<text x="260" y="38" fill="#fde68a" font-size="15" font-weight="900" text-anchor="middle">後面救護車鳴笛，不讓道會怎樣？</text>`
        }
      </svg>`;
    }
    return `
    <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="520" height="300" fill="#0f172a" rx="12"/>
      <rect x="0" y="45" width="520" height="210" fill="#334155"/>
      <rect x="210" y="75" width="160" height="72" rx="14" fill="#facc15" stroke="#fff" stroke-width="2.5"/>
      <text x="290" y="116" fill="#0f172a" font-size="16" font-weight="900" text-anchor="middle">🚕 計程車（已告知）</text>
      <line x1="255" y1="147" x2="${revealed ? 275 : 225}" y2="${revealed ? 172 : 205}" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
      <rect x="75" y="182" width="68" height="32" rx="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
      <text x="109" y="203" fill="#0f172a" font-size="12" font-weight="900" text-anchor="middle">🛵 騎士</text>
      <path d="M150 198 L215 198" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6,5"/>
      ${
        revealed
          ? `<rect x="115" y="14" width="290" height="28" rx="8" fill="#dc2626"/>
             <text x="260" y="33" fill="#fff" font-size="13" font-weight="900" text-anchor="middle">司機已告知 → 罰「亂開門的乘客」2,400~4,800!</text>
             <text x="260" y="278" fill="#86efac" font-size="13" font-weight="900" text-anchor="middle">✓ 兩段式開門：先開 15cm 轉頭看後方，確認無車再下車！</text>`
          : `<text x="260" y="280" fill="#fde68a" font-size="14" font-weight="900" text-anchor="middle">司機已提醒，乘客仍亂開門撞傷騎士，罰誰？</text>`
      }
    </svg>`;
  }

  /* ==================== 關卡 5：荷包失血 3D 翻牌賽（每頁 2 張大卡） ==================== */
  function renderStep5Cards(category, resetPage = true) {
    flipCategory = category;
    if (resetPage) flipPage = 0;

    document.querySelectorAll("#flip-filter-bar .filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cat === category);
    });

    const list = category === "all" ? DATA.flipCards : DATA.flipCards.filter((c) => c.cat === category);
    const perPage = 2;
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    if (flipPage >= totalPages) flipPage = totalPages - 1;

    const slice = list.slice(flipPage * perPage, flipPage * perPage + perPage);
    const grid = document.getElementById("flip-grid");
    grid.innerHTML = slice
      .map((c, sIdx) => {
        const cardKey = `flip_${c.title}`;
        const frontHtml = c.frontImage
          ? `<div class="flip-front is-img-face">
               <img class="flip-face-img" src="${c.frontImage}" alt="${c.title}" />
               <button type="button" class="flip-zoom-btn" data-zoom="${c.frontImage}">🔍 放大</button>
             </div>`
          : `<div class="flip-front">
               <div>
                 <div class="flip-cat">🏷️ ${c.catLabel}</div>
                 <div class="flip-q">${c.title}</div>
                 <div class="flip-teaser">${c.teaser}</div>
               </div>
               <div class="flip-hint">👆 點擊翻牌揭曉罰則</div>
             </div>`;

        const backHtml = c.backImage
          ? `<div class="flip-back is-img-face">
               <img class="flip-face-img" src="${c.backImage}" alt="${c.fine}" />
               <button type="button" class="flip-zoom-btn" data-zoom="${c.backImage}">🔍 放大</button>
             </div>`
          : `<div class="flip-back">
               <div>
                 <div class="flip-fine">💥 ${c.fine}</div>
                 <div class="flip-ans">${c.ans}</div>
                 <div class="humor-note">${c.humor}</div>
               </div>
             </div>`;

        return `
        <div class="flip-card" data-save-key="${cardKey}" data-save-amt="${c.savedAmount || 0}">
          <div class="flip-inner">
            ${frontHtml}
            ${backHtml}
          </div>
        </div>`;
      })
      .join("");

    grid.querySelectorAll(".flip-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        const zoomBtn = e.target.closest(".flip-zoom-btn");
        if (zoomBtn) {
          e.stopPropagation();
          const lightbox = document.getElementById("img-lightbox");
          const lightboxImg = document.getElementById("img-lightbox-target");
          if (lightbox && lightboxImg) {
            lightboxImg.src = zoomBtn.dataset.zoom;
            lightbox.classList.add("open");
          }
          return;
        }
        const flipped = card.classList.toggle("flipped");
        if (flipped && card.dataset.saveAmt) {
          creditSavings(card.dataset.saveKey, Number(card.dataset.saveAmt));
        }
      });
    });

    document.getElementById("flip-page-info").textContent = `第 ${flipPage + 1} / ${totalPages} 組（本分類共 ${list.length} 張）`;
    document.getElementById("flip-prev-btn").disabled = flipPage === 0;
    document.getElementById("flip-next-btn").disabled = flipPage >= totalPages - 1;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("#flip-filter-bar .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderStep5Cards(btn.dataset.cat, true));
    });

    document.getElementById("flip-prev-btn").addEventListener("click", () => {
      if (flipPage > 0) {
        flipPage--;
        renderStep5Cards(flipCategory, false);
      }
    });
    document.getElementById("flip-next-btn").addEventListener("click", () => {
      flipPage++;
      renderStep5Cards(flipCategory, false);
    });

    const toggleAllBtn = document.getElementById("flip-all-btn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const cards = document.querySelectorAll("#flip-grid .flip-card");
        const anyUnflipped = Array.from(cards).some((c) => !c.classList.contains("flipped"));
        cards.forEach((c) => {
          c.classList.toggle("flipped", anyUnflipped);
          if (anyUnflipped && c.dataset.saveAmt) {
            creditSavings(c.dataset.saveKey, Number(c.dataset.saveAmt));
          }
        });
      });
    }
  });

  /* ==================== 📖 完整紅字條文速查 ==================== */
  function renderStatuteArchive(keyword) {
    const body = document.getElementById("statute-modal-body");
    const kw = keyword.toLowerCase();
    const filtered = DATA.statuteArchive.filter(
      (s) =>
        !kw ||
        s.chapter.toLowerCase().includes(kw) ||
        s.ref.toLowerCase().includes(kw) ||
        s.text.toLowerCase().includes(kw)
    );

    if (!filtered.length) {
      body.innerHTML = `<div class="statute-item">找不到包含「${keyword}」的條文，請試試其他關鍵字（如：記點、平交道、救護車、30日）。</div>`;
      return;
    }

    body.innerHTML = filtered
      .map(
        (s) => `
      <div class="statute-item">
        <h4><span>${s.chapter}</span><span class="law-ref">${s.ref}</span></h4>
        <div>${s.text}</div>
      </div>`
      )
      .join("");
  }
})();
