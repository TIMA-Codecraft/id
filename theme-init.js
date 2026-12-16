// Apply the persisted/system theme before first paint (avoids a theme
// flash). Kept as an external same-origin script (instead of an inline
// <script> in index.html) so the production Content-Security-Policy can
// forbid 'unsafe-inline' scripts — see public/_headers and vercel.json.
(function () {
  try {
    var saved = localStorage.getItem('timaid_theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
