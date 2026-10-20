'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));



// ---------- Theme (follows the system until the visitor picks one) ----------

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => document.documentElement.dataset.theme || (systemDark.matches ? 'dark' : 'light');

$('[data-theme-toggle]').addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});



// ---------- Global nav: mobile menu, border on scroll, active section ----------

const nav = $('[data-nav]');
const menuToggle = $('[data-menu-toggle]');

const setMenu = (open) => {
  nav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};

menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('.globalnav-links a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width: 834px)').addEventListener('change', event => { if (event.matches) setMenu(false); });

const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const navLinks = $$('.globalnav-links a');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });

navLinks.forEach(link => {
  const section = document.getElementById(link.getAttribute('href').slice(1));
  if (section) sectionObserver.observe(section);
});



// ---------- Scroll reveal ----------

const reveal = $$('.reveal');

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  reveal.forEach(el => revealObserver.observe(el));
} else {
  reveal.forEach(el => el.classList.add('in'));
}



// ---------- Toast + clipboard ----------

const toast = $('[data-toast]');
let toastTimer;

const showToast = (text) => {
  toast.textContent = text;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2000);
};

const copyText = (text, message) => navigator.clipboard.writeText(text)
  .then(() => showToast(message))
  .catch(() => showToast('Could not copy. Please select the text manually.'));

$$('[data-copy]').forEach(btn => btn.addEventListener('click', () => copyText(btn.dataset.copy, 'Email copied')));



// ---------- Older news ----------

const newsToggle = $('[data-news-toggle]');

newsToggle.addEventListener('click', () => {
  const expanded = $('.news').classList.toggle('expanded');
  newsToggle.setAttribute('aria-expanded', String(expanded));
  newsToggle.textContent = expanded ? 'Show less' : 'Show older news';
});



// ---------- Publication filters ----------

const segments = $$('[data-filter]');
const papers = $$('.paper');

segments.forEach(segment => {
  segment.addEventListener('click', () => {
    const filter = segment.dataset.filter;

    segments.forEach(s => {
      s.classList.toggle('active', s === segment);
      s.setAttribute('aria-pressed', String(s === segment));
    });

    papers.forEach(paper => {
      paper.hidden = !(filter === 'all'
        || (filter === 'first' && paper.hasAttribute('data-first'))
        || paper.dataset.year === filter);
      paper.classList.add('in');
    });
  });
});



// ---------- BibTeX ----------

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

const dialog = $('#bibtex-dialog');
const bibtexText = $('#bibtex-text');

$$('[data-bibtex]').forEach(btn => {
  btn.addEventListener('click', () => {
    bibtexText.textContent = bibtexData[btn.dataset.bibtex];
    dialog.showModal();
  });
});

$('[data-bibtex-close]').addEventListener('click', () => dialog.close());
// close when clicking the backdrop (outside the dialog box)
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
  if (!inside) dialog.close();
});
$('[data-bibtex-copy]').addEventListener('click', () => copyText(bibtexText.textContent, 'BibTeX copied'));
