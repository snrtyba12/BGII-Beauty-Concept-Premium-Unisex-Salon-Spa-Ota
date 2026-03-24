
async function init() {
    const response = await fetch('./data.json');
    const data = await response.json();

    lucide.createIcons();


    const tl = gsap.timeline();
    tl.to('#hero-img', { scale: 1, duration: 3, ease: 'power2.out' })
      .to('#hero-title', { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }, '-=2.2')
      .to('#hero-sub', { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }, '-=1.9')
      .to('#hero-btns', { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, '-=1.6');


    const servicesGrid = document.getElementById('services-grid');
    const modalSelect = document.getElementById('modal-service-select');
    
    data.services.forEach((service, index) => {

        const card = document.createElement('div');
        card.className = 'service-card bg-black border border-[#D4AF37]/5 group relative overflow-hidden reveal-up';
        card.innerHTML = `
            <div class=\"h-80 overflow-hidden relative\">
                <img src=\"${service.image}\" alt=\"${service.title}\" class=\"w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-1000\">
                <div class=\"absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent\"></div>
                <div class=\"absolute bottom-6 left-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500\">
                    <h4 class=\"text-[#D4AF37] font-serif text-2xl mb-1\">${service.title}</h4>
                    <p class=\"text-[10px] uppercase tracking-widest text-[#F5F5DC]/40\">Signature Experience</p>
                </div>
            </div>
            <div class=\"p-8\">
                <p class=\"text-sm text-[#F5F5DC]/60 font-light leading-relaxed mb-6\">${service.description}</p>
                <button onclick=\"window.openBookingModal()\" class=\"text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] border-b border-[#D4AF37]/20 pb-1 hover:border-[#D4AF37] transition-all\">Inquire Now</button>
            </div>
        `;
        servicesGrid.appendChild(card);


        const option = document.createElement('option');
        option.value = service.title;
        option.textContent = service.title;
        modalSelect.appendChild(option);
    });


    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    let currentGalleryIndex = 0;

    data.gallery.forEach((imgUrl, index) => {
        const div = document.createElement('div');
        div.className = 'reveal-up overflow-hidden aspect-[3/4] bg-zinc-900 border border-[#D4AF37]/5 cursor-none group';
        div.innerHTML = `
            <img src=\"${imgUrl}\" alt=\"Gallery Image\" class=\"w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 hover:scale-110\">
            <div class=\"absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40\">
                <span class=\"text-[10px] uppercase tracking-[0.3em] text-white border border-white/30 px-4 py-2\">View</span>
            </div>
        `;
        div.onclick = () => openLightbox(index);
        galleryGrid.appendChild(div);
    });

    function openLightbox(index) {
        currentGalleryIndex = index;
        lightboxImg.src = data.gallery[index];
        lightbox.classList.remove('opacity-0', 'pointer-events-none');
        lightboxImg.classList.remove('scale-95');
        document.body.style.overflow = 'hidden';
    }

    window.closeLightbox = () => {
        lightbox.classList.add('opacity-0', 'pointer-events-none');
        lightboxImg.classList.add('scale-95');
        document.body.style.overflow = '';
    };

    document.getElementById('lightbox-next').onclick = (e) => {
        e.stopPropagation();
        currentGalleryIndex = (currentGalleryIndex + 1) % data.gallery.length;
        lightboxImg.src = data.gallery[currentGalleryIndex];
    };

    document.getElementById('lightbox-prev').onclick = (e) => {
        e.stopPropagation();
        currentGalleryIndex = (currentGalleryIndex - 1 + data.gallery.length) % data.gallery.length;
        lightboxImg.src = data.gallery[currentGalleryIndex];
    };


    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll('.reveal-up').forEach((el) => {
        gsap.fromTo(el, 
            { opacity: 0, y: 50 },
            { 
                opacity: 1, 
                y: 0, 
                duration: 1.2, 
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    document.querySelectorAll('.reveal-left').forEach((el) => {
        gsap.fromTo(el, 
            { opacity: 0, x: -60 },
            { 
                opacity: 1, 
                x: 0, 
                duration: 1.5, 
                ease: 'expo.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%'
                }
            }
        );
    });

    document.querySelectorAll('.reveal-right').forEach((el) => {
        gsap.fromTo(el, 
            { opacity: 0, x: 60 },
            { 
                opacity: 1, 
                x: 0, 
                duration: 1.5, 
                ease: 'expo.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%'
                }
            }
        );
    });


    const handleForm = (formId) => {
        const form = document.getElementById(formId);
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'PROCESSING...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerText = 'SUCCESSFULLY RECEIVED';
                btn.classList.add('bg-white', 'text-black');
                form.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.classList.remove('bg-white', 'text-black');
                    btn.disabled = false;
                    if(formId === 'modal-booking-form') window.closeBookingModal();
                }, 2000);
            }, 1500);
        });
    };

    handleForm('contact-form');
    handleForm('modal-booking-form');
}

document.addEventListener('DOMContentLoaded', init);
