const previewContent = {
  reading: {
    icon: "读",
    label: "READING · FILL IN THE BLANKS",
    title: "Use the sentence as your clue.",
    question: '他每天认真练习，<span class="answer-blank">_____</span>进步很快。',
    options: [
      { text: "虽然" },
      { text: "所以", selected: true },
      { text: "或者" },
    ],
    feedbackTitle: "Look at the connection.",
    feedbackText: "The saved explanation helps you review why the answer fits.",
  },
  writing: {
    icon: "写",
    label: "WRITING · SENTENCE ORDER",
    title: "Build the sentence step by step.",
    question: "把这些词语排成一个自然的句子。",
    options: [
      { text: "我", selected: true },
      { text: "已经" },
      { text: "做完", selected: true },
      { text: "作业了", selected: true },
    ],
    feedbackTitle: "Check the word order.",
    feedbackText: "Notice how time words and sentence patterns guide the order.",
  },
  review: {
    icon: "记",
    label: "MISCONCEPTION COACH · REVIEW",
    title: "A missed answer is a useful clue.",
    question: "Review a saved mistake, compare the response, and try the idea again.",
    options: [
      { text: "Reading" },
      { text: "Grammar" },
      { text: "Writing" },
    ],
    feedbackTitle: "Practice with purpose.",
    feedbackText: "Use a focused track to revisit a concept that needs another look.",
  },
};

const demoTabs = document.querySelectorAll(".demo-tab");
const demoPanel = document.querySelector("#demoPanel");

function showPreview(name) {
  const content = previewContent[name];
  if (!content || !demoPanel) return;

  demoPanel.classList.remove("is-changing");
  void demoPanel.offsetWidth;
  demoPanel.classList.add("is-changing");

  document.querySelector("#demoIcon").textContent = content.icon;
  document.querySelector("#demoLabel").textContent = content.label;
  document.querySelector("#demoTitle").textContent = content.title;
  document.querySelector("#demoQuestion").innerHTML = content.question;
  document.querySelector("#demoOptions").replaceChildren(
    ...content.options.map((option) => {
      const chip = document.createElement("span");
      chip.className = option.selected
        ? "demo-option selected"
        : "demo-option";
      chip.textContent = option.text;
      return chip;
    }),
  );
  document.querySelector("#demoFeedback").innerHTML = `
    <span class="feedback-check" aria-hidden="true">↗</span>
    <p><strong>${content.feedbackTitle}</strong><br>${content.feedbackText}</p>
  `;
}

demoTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    demoTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    showPreview(tab.dataset.demo);
  });
});

document.querySelector("#currentYear").textContent = String(
  new Date().getFullYear(),
);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 },
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("is-visible");
  });
}

const phoneScene = document.querySelector("#phoneScene");
if (
  phoneScene &&
  window.matchMedia("(pointer: fine)").matches &&
  !reducedMotion.matches
) {
  const heroVisual = phoneScene.closest(".hero-visual");
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    phoneScene.style.animationPlayState = "paused";
    phoneScene.style.transform =
      `rotateY(${-12 + x * 10}deg) rotateX(${5 - y * 8}deg) rotateZ(${-3 + x * 2}deg)`;
  });

  heroVisual.addEventListener("pointerleave", () => {
    phoneScene.style.animationPlayState = "";
    phoneScene.style.transform = "";
  });
}
