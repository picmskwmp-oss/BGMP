(function () {
  "use strict";

  const STYLE_ID = "BG-DESKTOP-MOBILE-TOPBAR-SAFE";

  // Cegah script terpasang dua kali
  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const style = document.createElement("style");
  style.id = STYLE_ID;

  style.textContent = `
/* =========================================================
   BACKGROUND DESKTOP + MOBILE
   AMAN UNTUK FLOATING BUTTON / WHATSAPP / LIVECHAT
   ========================================================= */

html,
body {
  margin: 0 !important;
  padding: 0 !important;
  min-height: 100% !important;
}

html {
  background: #000 !important;
}

body {
  position: relative !important;
  z-index: 0 !important;
  background: transparent !important;
}


/* =========================================================
   BACKGROUND UTAMA
   ========================================================= */

body::before {
  content: "";
  position: fixed !important;

  top: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  left: 0 !important;

  width: 100% !important;
  height: 100% !important;

  z-index: -9999 !important;
  pointer-events: none !important;

  background-repeat: no-repeat !important;
  background-position: center top !important;
  background-size: cover !important;

  transform: translateZ(0);
}


/* ===================== DESKTOP ===================== */

@media screen and (min-width: 769px) {
  body::before {
    background-image:
      url("http://plcl.me/images/EzpuJ.jpg") !important;

    background-position: center top !important;
    background-size: cover !important;
  }
}


/* ===================== MOBILE ===================== */

@media screen and (max-width: 768px) {
  body::before {
    background-image:
      url("http://plcl.me/images/wKYEg.jpg") !important;

    background-position: center center !important;
    background-size: cover !important;
  }
}


/* =========================================================
   CONTENT WEBSITE
   ========================================================= */

#app,
#root,
#main,
#content,
#page,
#site,
main,
.site,
.site-content,
.page-content,
.main-content,
.content-main {
  background-color: transparent !important;
}


/* =========================================================
   HEADER / TOPBAR
   ========================================================= */

header,
.site-header,
.main-header,
#header,
#masthead,
.topbar,
.top-bar,
.header-top,
.top-header,
.navbar {
  background-color: transparent !important;
  box-shadow: none !important;
}


/* =========================================================
   BACKGROUND HEADER DESKTOP
   ========================================================= */

@media screen and (min-width: 769px) {
  header,
  .site-header,
  .main-header,
  #header,
  #masthead,
  .topbar,
  .top-bar,
  .header-top,
  .top-header,
  .navbar {

    background-image:
      url("https://i.postimg.cc/jSXTT8zv/Red-Illustration-Imlek-New-Year-Instagram-Post-(1907-x-96-px).png") !important;

    background-repeat: no-repeat !important;
    background-position: center top !important;
    background-size: cover !important;
  }
}


/* =========================================================
   BACKGROUND HEADER MOBILE
   ========================================================= */

@media screen and (max-width: 768px) {
  header,
  .site-header,
  .main-header,
  #header,
  #masthead,
  .topbar,
  .top-bar,
  .header-top,
  .top-header,
  .navbar {

    background-image:
      url("https://i.postimg.cc/jSXTT8zv/Red-Illustration-Imlek-New-Year-Instagram-Post-(1907-x-96-px).png") !important;

    background-repeat: no-repeat !important;
    background-position: center top !important;
    background-size: cover !important;
  }
}


/* =========================================================
   FLOATING BUTTON PROTECTION
   ========================================================= */

[class*="whatsapp"],
[id*="whatsapp"],

[class*="Whatsapp"],
[id*="Whatsapp"],

[class*="WHATSAPP"],
[id*="WHATSAPP"],

[class*="livechat"],
[id*="livechat"],

[class*="LiveChat"],
[id*="LiveChat"],

[class*="chat-widget"],
[id*="chat-widget"],

[class*="chat-button"],
[id*="chat-button"],

[class*="floating"],
[id*="floating"],

[class*="telegram"],
[id*="telegram"],

[class*="contact-button"],
[id*="contact-button"],

[class*="customer-service"],
[id*="customer-service"] {
  z-index: 2147483000 !important;
}


/* =========================================================
   FIX ELEMENT FIXED DI BODY
   ========================================================= */

body > a[style*="position: fixed"],
body > div[style*="position: fixed"],
body > button[style*="position: fixed"] {
  z-index: 2147483000 !important;
}


/* =========================================================
   DESKTOP FLOATING SAFE
   ========================================================= */

@media screen and (min-width: 769px) {

  [class*="whatsapp"],
  [id*="whatsapp"],

  [class*="livechat"],
  [id*="livechat"],

  [class*="chat-widget"],
  [id*="chat-widget"],

  [class*="floating"],
  [id*="floating"] {
    position: fixed !important;
  }

}


/* =========================================================
   MOBILE FLOATING SAFE
   ========================================================= */

@media screen and (max-width: 768px) {

  [class*="whatsapp"],
  [id*="whatsapp"],

  [class*="livechat"],
  [id*="livechat"],

  [class*="chat-widget"],
  [id*="chat-widget"],

  [class*="floating"],
  [id*="floating"] {
    z-index: 2147483000 !important;
  }

}
`;

  function installStyle() {
    if (!document.getElementById(STYLE_ID)) {
      (document.head || document.documentElement).appendChild(style);
    }
  }

  // Jika DOM sudah siap
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installStyle, {
      once: true
    });
  } else {
    installStyle();
  }

})();
