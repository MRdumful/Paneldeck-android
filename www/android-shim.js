/* Android glue for PanelDeck (runs before the app). */
(function(){
  document.documentElement.classList.add('pd-android');
  function boot(){
    var cap = window.Capacitor, App = cap && cap.Plugins && cap.Plugins.App;
    if (!App || !App.addListener) return;
    // hardware / gesture Back: close reader -> close dialogs -> leave library
    App.addListener('backButton', function(){
      var key = function(k){ document.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})); window.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})); };
      var modal = document.querySelector('[role=dialog], .pdx-modal, .pdx-pop');
      if (modal || document.querySelector('.paneldeck-reader')) { key('Escape'); return; }
      App.minimizeApp && App.minimizeApp();
    });
  }
  document.addEventListener('DOMContentLoaded', boot);
})();
