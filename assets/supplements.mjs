const sections=[...document.querySelectorAll('section.page')],links=[...document.querySelectorAll('nav a')];
function show(){let id=location.hash.slice(1);if(id==='day5')id='advanced';if(!sections.some(s=>s.id===id))id='day1';for(const s of sections)s.hidden=s.id!==id;for(const a of links){if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}}
window.addEventListener('hashchange',show);show();
