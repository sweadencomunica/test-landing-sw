
const tabs=document.querySelectorAll('.tab');
const panels=document.querySelectorAll('.panel');
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(t=>t.setAttribute('aria-selected','false'));
  panels.forEach(p=>p.classList.remove('active'));
  tab.setAttribute('aria-selected','true');
  document.getElementById(tab.dataset.city).classList.add('active');
}));
