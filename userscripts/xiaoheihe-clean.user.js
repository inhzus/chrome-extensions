// ==UserScript==
// @name         xiaoheihe-clean
// @namespace    https://github.com/inhzus/chrome-extensions
// @version      0.2.0
// @description  Declutter xiaoheihe.cn BBS: hide header nav, trim the right sidebar, mute topic icons, shrink post images.
// @match        https://www.xiaoheihe.cn/*
// @grant        GM_addStyle
// @run-at       document-start
// @license      Apache-2.0
// ==/UserScript==

(function () {
  'use strict';

  const css = `
    /* 0. Header: hide logo and nav links, keep login / avatar */
    nav.nav .nav-icon,
    nav.nav .nav-links {
      display: none !important;
    }
    nav.nav .nav-actions {
      margin-left: auto !important;
    }

    /* 1. Right sidebar (home + post pages): keep only the footer */
    .cpt-right-side .dynamic-content,
    .cpt-right-side .qr-section,
    .cpt-right-side .app-links {
      display: none !important;
    }

    /* 2. Topic strip: smaller, grey icons (color back on hover) */
    .bbs-home__topic-list .bbs-home__topic-item {
      width: 56px !important;
    }
    .bbs-home__topic-list .bbs-home__topic-item-icon {
      width: 28px !important;
      height: 28px !important;
      filter: grayscale(1);
      opacity: 0.55;
      transition: filter 0.15s, opacity 0.15s;
    }
    .bbs-home__topic-list .bbs-home__topic-item:hover .bbs-home__topic-item-icon {
      filter: none;
      opacity: 1;
    }
    .bbs-home__topic-list .bbs-home__topic-name {
      margin-top: 4px !important;
    }

    /* 3a. Feed post images: scale the whole block to 60%.
       The site lays images out with JS-computed inline top/left/size,
       so zoom the wrapper instead of overriding each image. */
    .bbs-content__imgs-wrapper {
      zoom: 0.6;
    }

    /* 3b. Post detail header image: 406px -> 260px tall */
    .image-text__header-image .header-image__container,
    .image-text__header-image .swiper-wrapper,
    .image-text__header-image .header-image__item {
      height: 260px !important;
    }
    .image-text__header-image .header-image__item-image {
      height: 260px !important;
      width: auto !important;
      max-width: 100%;
      margin: 0 auto;
    }
    .image-text__header-image .header-image__item-image img {
      height: 100% !important;
      width: auto !important;
      max-width: 100%;
      object-fit: contain;
    }
  `;

  if (typeof GM_addStyle === 'function') {
    GM_addStyle(css);
  } else {
    const style = document.createElement('style');
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }
})();
