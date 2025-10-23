document.addEventListener("DOMContentLoaded", () => {
  // ————————————————
  // ナビリンク「現在ページ」ハイライト
  const navLinks = document.querySelectorAll(".nav-links a");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  // ————————————————
  // Contact ページ：フォーム送信処理
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for your interest! We will contact you within 24 hours with your free security assessment.");
      // 実際にサーバへ送信などがあればここに追加
    });
  }

  // ————————————————
  // Pricing ページ：見積もり計算処理
  const workstationsInput = document.getElementById("workstations");
  const serversInput = document.getElementById("servers");
  const managementSelect = document.getElementById("management");
  const estimateResult = document.getElementById("estimate");

  if (workstationsInput && serversInput && managementSelect && estimateResult) {
    const calculateEstimate = () => {
      const w = parseInt(workstationsInput.value, 10) || 0;
      const s = parseInt(serversInput.value, 10) || 0;
      const mg = managementSelect.value;

      // 仮ロジック：ワークステーション ×25ドル + サーバ ×75ドル + 管理費
      const baseWork = w * 25;
      const baseServer = s * 75;
      const mgFee = (mg === "managed") ? (w + s) * 20 : 0;

      const total = baseWork + baseServer + mgFee;
      estimateResult.textContent = `Monthly Estimate: $${total.toLocaleString()}`;
    };

    // 初期計算
    calculateEstimate();

    // 入力変化時に再計算
    [workstationsInput, serversInput, managementSelect].forEach(el => {
      el.addEventListener("input", calculateEstimate);
      el.addEventListener("change", calculateEstimate);
    });
  }

  // ————————————————
  // スムーズスクロール（#リンク用）
  const smoothLinks = document.querySelectorAll('a[href^="#"]');
  smoothLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href").substring(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        const yOffset = 80; // ヘッダー高さ考慮
        const y = targetEl.getBoundingClientRect().top + window.pageYOffset - yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  });

  // ————————————————
  // Industries ページ：特別なJS処理があればここに追加
  // （例：業界カードのアニメーション、フィルタリングなど）
  const industryCards = document.querySelectorAll(".industry-card");
  if (industryCards.length) {
    industryCards.forEach(card => {
      card.addEventListener("mouseenter", () => {
        card.classList.add("hovered");
      });
      card.addEventListener("mouseleave", () => {
        card.classList.remove("hovered");
      });
    });
  }

  // ————————————————
  // 共通その他機能をここに追加可能…
});
