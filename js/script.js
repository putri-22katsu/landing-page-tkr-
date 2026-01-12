// Animasi kecil untuk tombol CTA
document.querySelectorAll('.cta-button').forEach(btn => {
    btn.addEventListener('mouseover', () => {
        btn.style.transform = "scale(1.05)";
    });
    btn.addEventListener('mouseout', () => {
        btn.style.transform = "scale(1)";
    });
});

// Reveal on scroll (IntersectionObserver) with staggered delays
function initReveal(){
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = document.querySelectorAll('.reveal');
    if(!items.length) return;
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                const el = entry.target;
                const delay = parseInt(el.getAttribute('data-delay') || 0, 10);
                setTimeout(() => el.classList.add('visible'), delay);
                obs.unobserve(el);
            }
        });
    }, {threshold: 0.12});
    items.forEach(i => io.observe(i));
}

// Slider marquee init: duplicates already added in markup; ensure continuous motion pause on hover
function initMarquee(){
    const sliderInner = document.querySelector('.slider-inner');
    if(!sliderInner) return;
    // pause animation on hover
    sliderInner.addEventListener('mouseenter', ()=>{ sliderInner.style.animationPlayState = 'paused'; });
    sliderInner.addEventListener('mouseleave', ()=>{ sliderInner.style.animationPlayState = 'running'; });
}

window.addEventListener('load', ()=>{
    initReveal();
    initMarquee();
});