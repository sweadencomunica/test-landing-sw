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

  // Logos locales para los aliados que antes usaban placeholders.
  const genesisLogo = root.querySelector('#quito .swa-card:nth-child(4) .swa-partner-logo');
  if(genesisLogo){
    genesisLogo.innerHTML = '<img src="iconos/BENEFICIOS-CLINICAS-06.png" alt="Genesis EMS">';
  }

  const monteSinaiLogo = root.querySelector('#cuenca .swa-card:nth-child(2) .swa-partner-logo');
  if(monteSinaiLogo){
    monteSinaiLogo.innerHTML = '<img src="iconos/BENEFICIOS-CLINICAS-07.png" alt="Hospital Monte Sinaí">';
  }
})();
