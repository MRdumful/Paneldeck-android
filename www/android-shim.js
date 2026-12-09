/* Android glue for PanelDeck (runs before the app). */
(function(){
  document.documentElement.classList.add('pd-android');
  function boot(){
    var cap = window.Capacitor, App = cap && cap.Plugins && cap.Plugins.App;
    if (!App || !App.addListener) return;
    // hardware / gesture Back: close reader -> close dialogs -> leave library
    App.addListener('backButton', function(){
      var key = function(k){ document.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})); window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})); };
      var modal = document.querySelector('[role=dialog], .pdx-modal, .pdx-pop, .pdset');
      if (modal || document.querySelector('.paneldeck-reader')) { key('Escape'); return; }
      if (window.__pdAndBack && window.__pdAndBack()) return;   /* folder / list / search screens: back goes up one level */
      App.minimizeApp && App.minimizeApp();
    });
  }

  /* Android's WebView cannot pick a whole folder (the picker returns a single file), and its picker greys out .cbz/.cbr
     because they have no standard MIME type. So: "Import folder" becomes a multi-file picker, and the file filter is removed. */
  function fixInputs(root){
    var list = (root || document).querySelectorAll ? (root || document).querySelectorAll('input[type=file]') : [];
    Array.prototype.forEach.call(list, function(i){
      if (i.__pdFixed) return; i.__pdFixed = true;
      i.removeAttribute('webkitdirectory'); i.removeAttribute('directory'); i.webkitdirectory = false;
      i.multiple = true; i.removeAttribute('accept');
    });
  }
  new MutationObserver(function(){ fixInputs(document); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', function(){ fixInputs(document); });
  document.addEventListener('click', function(){ fixInputs(document); }, true);
  document.addEventListener('DOMContentLoaded', boot);
})();
