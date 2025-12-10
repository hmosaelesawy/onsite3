
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('#offers .offers-items');
    const slides = track ? Array.from(track.querySelectorAll('.offer-item')) : [];
    const prevBtn = document.querySelector('#offers .prev');
    const nextBtn = document.querySelector('#offers .next');
    let current = 0;
    let autoplayId = null;

    function updateSlider() {
        if (!track) return;
        track.style.transform = `translateX(-${current * 100}%)`;
    }

    function nextSlide() {
        if (!slides.length) return;
        current = (current + 1) % slides.length;
        updateSlider();
    }

    function prevSlide() {
        if (!slides.length) return;
        current = (current - 1 + slides.length) % slides.length;
        updateSlider();
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); restartAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); restartAutoplay(); });

    function startAutoplay() {
        stopAutoplay();
        autoplayId = setInterval(nextSlide, 4000);
    }
    function stopAutoplay() {
        if (autoplayId) { clearInterval(autoplayId); autoplayId = null; }
    }
    function restartAutoplay() { stopAutoplay(); startAutoplay(); }

    if (track) {
        track.addEventListener('mouseenter', stopAutoplay);
        track.addEventListener('mouseleave', startAutoplay);
        updateSlider();
        startAutoplay();
    }
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = (document.getElementById('name') || {}).value.trim();
            const email = (document.getElementById('email') || {}).value.trim();
            const subject = (document.getElementById('subject') || {}).value.trim();
            const message = (document.getElementById('message') || {}).value.trim();
            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const subjectError = document.getElementById('subject-error');
            const messageError = document.getElementById('message-error');
            if (nameError) nameError.textContent = '';
            if (emailError) emailError.textContent = '';
            if (subjectError) subjectError.textContent = '';
            if (messageError) messageError.textContent = '';
            let valid = true;
            if (!name) { if (nameError) nameError.textContent = 'Please enter your name'; valid = false; }
            if (!email) { if (emailError) emailError.textContent = 'Please enter your email'; valid = false; }
            if (subject && subject.length < 3) { if (subjectError) subjectError.textContent = 'Subject must be at least 3 characters'; valid = false; }
            if (message && message.length < 5) { if (messageError) messageError.textContent = 'Message must be at least 5 characters'; valid = false; }
            if (valid) { alert('Form submitted!'); contactForm.reset(); }
        });
    }

    const galleryImgs = Array.from(document.querySelectorAll('#gallery .img-gallery img'));
    const menuImgs = Array.from(document.querySelectorAll('.menu-item img'));
    const offerImgs = Array.from(document.querySelectorAll('#offers .offer-item img'));

    const allImgs = [...galleryImgs, ...menuImgs, ...offerImgs];
    allImgs.forEach(img => img.classList.add('animate-in'));


    allImgs.forEach((img, i) => {
        const delay = 80 * i; 
        setTimeout(() => img.classList.add('show'), delay);
    });

    allImgs.forEach(img => img.classList.add('photo-translate'));

});
var menuItems = [
    {
        name: "LASAL CHEESE",
        price: "$18.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food1 (1).png"
    },
    {
        name: "JUMBO CRAB SHRIMP",
        price: "$24.00",

        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food2 (1).png"
    },
    {
        name: "KOKTAIL JUICE",
        price: "$12.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food3 (1).png"
    },
    {
        name: "CAPO STEAK",
        price: "$60.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food4 (1).png"
    },
    {
        name: "ORGANIC FRUIT SALAD",
        price: "$8.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food5 (1).png"
    },
    {
        name: "CHEESE PIZZA",
        price: "$18.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food6 (1).png"
    },
    {
        name: "KOFTA MEAT",
        price: "$40.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food4 (1).png"
    },
    {
        name: "SPANISH PIES",
        price: "$14.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food3 (1).png"
    },
    {
        name: "CHEESE TOST",
        price: "$6.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food1 (1).png"
    },
    {
        name: "FRUIT SALAD",
        price: "$14.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food5 (1).png"
    },
    {
        name: "CHICKEN SHAWARMA",
        price: "$20.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food2 (1).png"
    },
    {
        name: "MEGA CHEESE PIZZA",
        price: "$30.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
        image: "./images/food6 (1).png"
    }
];

(function(){
  function renderMenu(){
    const leftColumn = document.querySelector('.menu-items-left');
    const rightColumn = document.querySelector('.menu-items-right');
    if(!leftColumn || !rightColumn){
      return; 
    }

    if(!Array.isArray(window.menuItems)){
      console.warn('menuItems is not defined or not an array');
      return;
    }

    leftColumn.innerHTML = '';
    rightColumn.innerHTML = '';

    window.menuItems.forEach((item, index) => {
      const menuItemHTML = `
        <div class="menu-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="meta">
            <h3>
              <span class="name">${item.name}</span>
              <span class="leader" aria-hidden></span>
              <span class="price">${item.price}</span>
            </h3>
            <p>${item.description}</p>
          </div>
        </div>
      `;

      if(index < Math.ceil(window.menuItems.length/2)){
        leftColumn.innerHTML += menuItemHTML;
      } else {
        rightColumn.innerHTML += menuItemHTML;
      }
    });
  }

  
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', renderMenu);
  } else {
    renderMenu();
  }
})();

document.addEventListener('DOMContentLoaded', () => {

    const track = document.querySelector('#offers .offers-items');
    const slides = document.querySelectorAll('#offers .offer-item');
    const prevBtn = document.querySelector('#offers .prev');
    const nextBtn = document.querySelector('#offers .next');

    if (track && slides.length) {
        let index = 0;
        track.style.transition = track.style.transition || 'transform 0.5s ease-in-out';

        function showSlide() {
            track.style.transform = `translateX(-${index * 100}%)`;
        }

        showSlide();

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                index = (index + 1) % slides.length;
                showSlide();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                index = (index - 1 + slides.length) % slides.length;
                showSlide();
            });
        }
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const nameEl = document.getElementById('name');
        const emailEl = document.getElementById('email');
        const subjectEl = document.getElementById('subject');
        const messageEl = document.getElementById('message');
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const subjectError = document.getElementById('subject-error');
        const messageError = document.getElementById('message-error');

        function setError(el, errorEl, msg) {
            if (errorEl) errorEl.textContent = msg;
            if (el) {
                el.classList.remove('input-valid');
                el.classList.add('input-error');
            }
        }

        function setValid(el, errorEl) {
            if (errorEl) errorEl.textContent = '';
            if (el) {
                el.classList.remove('input-error');
                el.classList.add('input-valid');
            }
        }

        function validateName() {
            const val = (nameEl && nameEl.value || '').trim();
            if (!val) { setError(nameEl, nameError, 'Please enter your name.'); return false; }
            if (val.length < 3 || val.length > 15) { setError(nameEl, nameError, 'Name must be 3–15 characters.'); return false; }
            setValid(nameEl, nameError); return true;
        }

        function validateEmail() {
            const val = (emailEl && emailEl.value || '').trim();
            if (!val) { setError(emailEl, emailError, 'Please enter your email.'); return false; }
            if (!re.test(val)) { setError(emailEl, emailError, 'Please enter a valid email.'); return false; }
            setValid(emailEl, emailError); return true;
        }

        function validateSubject() {
            const val = (subjectEl && subjectEl.value || '').trim();
            if (val && val.length < 3) { setError(subjectEl, subjectError, 'Subject must be at least 3 characters.'); return false; }
            setValid(subjectEl, subjectError); return true;
        }

        function validateMessage() {
            const val = (messageEl && messageEl.value || '').trim();
            if (val && val.length < 5) { setError(messageEl, messageError, 'Message must be at least 5 characters.'); return false; }
            setValid(messageEl, messageError); return true;
        }


        if (nameEl) nameEl.addEventListener('input', validateName);
        if (emailEl) emailEl.addEventListener('input', validateEmail);
        if (subjectEl) subjectEl.addEventListener('input', validateSubject);
        if (messageEl) messageEl.addEventListener('input', validateMessage);

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const checks = [validateName(), validateEmail(), validateSubject(), validateMessage()];
            const ok = checks.every(Boolean);
            if (!ok) {
            
                if (!checks[0] && nameEl) nameEl.focus();
                else if (!checks[1] && emailEl) emailEl.focus();
                else if (!checks[2] && subjectEl) subjectEl.focus();
                else if (!checks[3] && messageEl) messageEl.focus();
                return;
            }
           
            alert('Form submitted!');
            contactForm.reset();
  
            [nameEl, emailEl, subjectEl, messageEl].forEach(el => { if (el) { el.classList.remove('input-valid'); } });
        });
    }
});


(function(){
  function setupLightbox(){
    const gallery = document.querySelector('#gallery .img-gallery');
    if(!gallery) return;
    const imgs = Array.from(gallery.querySelectorAll('img'));
    if(!imgs.length) return;

 
    const overlay = document.createElement('div');
    overlay.id = 'gl-overlay';
    overlay.innerHTML = `
      <div class="gl-inner">
        <button class="gl-close" aria-label="Close">&times;</button>
        <button class="gl-prev" aria-label="Previous">&#10094;</button>
        <div class="gl-stage"><img src="" alt=""></div>
        <button class="gl-next" aria-label="Next">&#10095;</button>
      </div>
    `;
    document.body.appendChild(overlay);

    const stageImg = overlay.querySelector('.gl-stage img');
    const closeBtn = overlay.querySelector('.gl-close');
    const nextBtn = overlay.querySelector('.gl-next');
    const prevBtn = overlay.querySelector('.gl-prev');

    let current = 0;

    function openAt(i){
      current = (i + imgs.length) % imgs.length;
      const src = imgs[current].getAttribute('src');
      stageImg.src = src;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function close(){
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    function showNext(){ openAt(current + 1); }
    function showPrev(){ openAt(current - 1); }

    imgs.forEach((img, i) => img.addEventListener('click', () => openAt(i)));
    closeBtn.addEventListener('click', close);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });

    window.addEventListener('keydown', (e) => {
      if(!overlay.classList.contains('open')) return;
      if(e.key === 'Escape') close();
      if(e.key === 'ArrowRight') showNext();
      if(e.key === 'ArrowLeft') showPrev();
    });
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupLightbox);
  else setupLightbox();
})();
