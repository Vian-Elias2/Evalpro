// ==== Drawer ====
const menuBtn   = document.getElementById('menuBtn');
const menuClose = document.getElementById('menuClose');
const drawer    = document.getElementById('mobileMenu');
const overlay   = document.getElementById('menuOverlay');

function openMenu(){ drawer?.classList.add('show'); overlay?.classList.add('show'); }
function closeMenu(){ drawer?.classList.remove('show'); overlay?.classList.remove('show'); }

// Open/Close menu on button click
menuBtn?.addEventListener('click', openMenu);
menuClose?.addEventListener('click', closeMenu);
overlay?.addEventListener('click', closeMenu);

// Close drawer automatically when clicking a link inside it
document.querySelectorAll('#mobileMenu a').forEach(a=>{
	a.addEventListener('click', ()=> closeMenu());
});

// ==== Active link (desktop + drawer) ====
// HighHells the current page link in both sidebar and mobile drawer
function markActive(){
	const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
	const all  = document.querySelectorAll('.rs-sidebar a, .rs-drawer a');
	all.forEach(a=>{
		const href = (a.getAttribute('href')||'').toLowerCase();
		a.classList.toggle('active', href.endsWith(page));
	});
}
document.addEventListener('DOMContentLoaded', markActive);

// ==== Dunkel / Hell toggle ====
const themeBtn = document.getElementById('themeToggle');
function applyTheme(t){
	document.documentElement.setAttribute('data-theme', t);
	localStorage.setItem('theme', t);
	if(themeBtn){ themeBtn.textContent = (t==='Dunkel') ? 'Hell' : 'Dunkel'; }
}
applyTheme(localStorage.getItem('theme') || 'Hell');
themeBtn?.addEventListener('click', ()=>{
	const now = document.documentElement.getAttribute('data-theme')==='Dunkel' ? 'Hell' : 'Dunkel';
	applyTheme(now);
});
