(function(){
  const root = document.querySelector('.swa-module');
  if(!root) return;

  const tabs = root.querySelectorAll('.swa-city-tab');
  const panels = root.querySelectorAll('.swa-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const city = tab.dataset.city;
      tabs.forEach(t => t.setAttribute('aria-selected','false'));
      panels.forEach(p => p.classList.remove('active'));

      tab.setAttribute('aria-selected','true');
      const target = root.querySelector('#' + city);
      if(target) target.classList.add('active');
    });
  });
})();
