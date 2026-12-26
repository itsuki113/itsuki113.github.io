// スクロール時の控えめなフェードインとモバイルメニュー制御
document.addEventListener("DOMContentLoaded", () => {
  // 1. モバイルナビゲーションの開閉
  const menuToggle = document.querySelector(".menu-toggle");
  const globalNav = document.querySelector(".global-nav");

  if (menuToggle && globalNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = globalNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    });

    // ナビリンクをクリックしたらメニューを閉じる
    globalNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        globalNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "メニューを開く");
      });
    });
  }

  // 2. スクロールに合わせた控えめなフェードイン表示
  const fadeTargets = document.querySelectorAll(".fade-in");

  if ("IntersectionObserver" in window && fadeTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.1,
      }
    );

    fadeTargets.forEach((el) => observer.observe(el));
  } else {
    // IntersectionObserver非対応ブラウザでは即時表示
    fadeTargets.forEach((el) => el.classList.add("is-visible"));
  }
});
