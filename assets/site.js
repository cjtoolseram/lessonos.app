const menu=document.querySelector('.menu');
const links=document.querySelector('#navlinks');
const classes=document.querySelector('.classes');
menu.hidden=false;
function toggle(open){
  menu.setAttribute('aria-expanded',String(open));
  links.classList.toggle('open',open);
  if (!open) classes.open=false;
}
menu.addEventListener('click',()=>toggle(!links.classList.contains('open')));
document.addEventListener('click',e=>{
  if(!e.target.closest('.classes')) classes.open=false;
  if(e.target.closest('a') || !e.target.closest('header')) toggle(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(classes.open){classes.open=false;classes.querySelector('summary').focus()}
  else if(links.classList.contains('open')){toggle(false);menu.focus()}
});
const check=document.querySelector('#checkin');
if(check){
  const amount=document.querySelector('#amount');
  const result=document.querySelector('#done');
  check.disabled=false;
  check.addEventListener('click',()=>{
    const checked=check.closest('.register').classList.toggle('checked');
    check.textContent=checked?check.dataset.back:check.dataset.start;
    amount.textContent=checked?amount.dataset.done:amount.dataset.start;
    result.hidden=!checked;
  });
}
