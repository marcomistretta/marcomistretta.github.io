'use strict';



// sidebar toggle (mobile "Show Contacts")
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function () { sidebar.classList.toggle("active"); });



// page navigation, kept in the URL hash so pages can be linked and the back button works
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");
const pageNames = Array.from(pages, page => page.dataset.page);

const showPage = function (name, scroll) {
  if (!pageNames.includes(name)) name = "about";

  pages.forEach(page => page.classList.toggle("active", page.dataset.page === name));
  navigationLinks.forEach(link => link.classList.toggle("active", link.dataset.navLink === name));

  if (scroll) window.scrollTo(0, 0);
};

navigationLinks.forEach(link => {
  link.addEventListener("click", function () {
    const name = this.dataset.navLink;
    if (location.hash !== "#" + name) history.pushState(null, "", "#" + name);
    showPage(name, true);
  });
});

window.addEventListener("hashchange", () => showPage(location.hash.slice(1), true));
window.addEventListener("popstate", () => showPage(location.hash.slice(1), true));
showPage(location.hash.slice(1), false);



// theme toggle (initial theme is set in <head> to avoid a flash)
document.querySelector("[data-theme-toggle]").addEventListener("click", function () {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});



// toast + clipboard
const toast = document.querySelector("[data-toast]");
let toastTimer;

const showToast = function (text) {
  toast.textContent = text;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2000);
};

document.querySelectorAll("[data-copy]").forEach(btn => {
  btn.addEventListener("click", function () {
    navigator.clipboard.writeText(this.dataset.copy)
      .then(() => showToast("Email copied to clipboard"))
      .catch(() => showToast("Could not copy – please select the address manually"));
  });
});



// older news toggle
const newsToggle = document.querySelector("[data-news-toggle]");

newsToggle.addEventListener("click", function () {
  const expanded = this.getAttribute("aria-expanded") === "true";
  document.querySelectorAll(".news-more").forEach(item => item.classList.toggle("visible", !expanded));
  this.setAttribute("aria-expanded", String(!expanded));
  this.querySelector("span").textContent = expanded ? "Show older news" : "Show fewer";
});



// recent publications carousel
const postsList = document.querySelector(".blog-posts-list");
const scrollLeftBtn = document.querySelector(".scroll-button.left");
const scrollRightBtn = document.querySelector(".scroll-button.right");

const updateScrollButtons = function () {
  const maxScroll = postsList.scrollWidth - postsList.clientWidth - 2;
  scrollLeftBtn.classList.toggle("hidden", postsList.scrollLeft <= 2);
  scrollRightBtn.classList.toggle("hidden", postsList.scrollLeft >= maxScroll);
};

scrollLeftBtn.addEventListener("click", () => postsList.scrollBy({ left: -postsList.clientWidth * 0.8, behavior: "smooth" }));
scrollRightBtn.addEventListener("click", () => postsList.scrollBy({ left: postsList.clientWidth * 0.8, behavior: "smooth" }));
postsList.addEventListener("scroll", updateScrollButtons, { passive: true });
window.addEventListener("resize", updateScrollButtons);
updateScrollButtons();



// publication filters
const filterButtons = document.querySelectorAll("[data-filter]");
const publicationItems = document.querySelectorAll(".publication-item");

filterButtons.forEach(btn => {
  btn.addEventListener("click", function () {
    const filter = this.dataset.filter;

    filterButtons.forEach(b => b.classList.toggle("active", b === this));
    publicationItems.forEach(item => {
      const show = filter === "all"
        || (filter === "first" && item.hasAttribute("data-first"))
        || item.dataset.year === filter;
      item.hidden = !show;
    });
  });
});



// BibTeX modal
const bibtexData = {

  'WASP': `@inproceedings{correnti2026wasp,
  title     = {{WASP}: Weakly Aligned Spatiotemporal Pairs for Fetal Brain {MRI}--Ultrasound Learning},
  author    = {Correnti, Francesco and Magrini, Gabriele and Mistretta, Marco and
               Biondi, Niccol{\\\`o} and Pala, Pietro and Ramalli, Alessandro and
               Fiori, Simona and Bagdanov, Andrew D. and Lenge, Matteo},
  booktitle = {Advances in Neural Information Processing Systems},
  year      = {2026}
}`,

  'IsoCLIP': `@inproceedings{magistri2026isoclip,
  title={IsoCLIP: Decomposing CLIP Projectors for Efficient Intra-modal Alignment},
  author={Magistri, Simone and Goswami, Dipam and Mistretta, Marco and Twardowski, Bart{\\l}omiej and van de Weijer, Joost and Bagdanov, Andrew D.},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year={2026}
}`,

  'SpectralGCD': `@inproceedings{caselli2026spectralgcd,
  title={Spectral{GCD}: Spectral Concept Selection and Cross-modal Representation Learning for Generalized Category Discovery},
  author={Lorenzo Caselli and Marco Mistretta and Simone Magistri and Andrew D. Bagdanov},
  booktitle={The Fourteenth International Conference on Learning Representations},
  year={2026},
  url={https://openreview.net/forum?id=PyfV9tFmdR}
}`,

  'OTI': `@inproceedings{mistretta2025cross,
  title={Cross the Gap: Exposing the Intra-modal Misalignment in CLIP via Modality Inversion},
  author={Marco Mistretta and Alberto Baldrati and Lorenzo Agnolucci and Marco Bertini and Andrew D. Bagdanov},
  booktitle={The Thirteenth International Conference on Learning Representations},
  year={2025},
  url={https://openreview.net/forum?id=VVVfuIcmKR}
}`,

  'KDPL': `@inproceedings{mistretta2024improving,
  title={Improving zero-shot generalization of learned prompts via unsupervised knowledge distillation},
  author={Mistretta, Marco and Baldrati, Alberto and Bertini, Marco and Bagdanov, Andrew D},
  booktitle={European Conference on Computer Vision},
  pages={459--477},
  year={2024},
  organization={Springer}
}`,

  'RE-tune': `@misc{mistretta2024retuneincrementalfinetuning,
  title={RE-tune: Incremental Fine Tuning of Biomedical Vision-Language Models for Multi-label Chest X-ray Classification},
  author={Marco Mistretta and Andrew D. Bagdanov},
  year={2024},
  eprint={2410.17827},
  archivePrefix={arXiv},
  primaryClass={cs.AI},
  url={https://arxiv.org/abs/2410.17827}
}`
};

const bibtexModal = document.getElementById("bibtex-modal");
const bibtexText = document.getElementById("bibtex-text");

const closeBibtex = function () {
  bibtexModal.classList.remove("open");
  document.body.style.overflow = "";
};

document.querySelectorAll("[data-bibtex]").forEach(btn => {
  btn.addEventListener("click", function () {
    bibtexText.textContent = bibtexData[this.dataset.bibtex];
    bibtexModal.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

document.querySelector("[data-bibtex-close]").addEventListener("click", closeBibtex);
bibtexModal.addEventListener("click", event => { if (event.target === bibtexModal) closeBibtex(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeBibtex(); });

document.querySelector("[data-bibtex-copy]").addEventListener("click", function () {
  navigator.clipboard.writeText(bibtexText.textContent).then(() => showToast("BibTeX copied to clipboard"));
});
