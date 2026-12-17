// ============================================
// LES ANIMATIONS DU SITE
// ============================================

// 1. Les cartes penchent en 3D quand on bouge la souris dessus
document.querySelectorAll('.tilt-card').forEach(function (carte) {
    const inner = carte.querySelector('.card-inner');

    carte.addEventListener('mousemove', function (event) {
        const rect = carte.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * 25;
        const rotateY = ((x / rect.width) - 0.5) * -25;
        inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    carte.addEventListener('mouseleave', function () {
        inner.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
});

// 2. Les blocs apparaissent quand on descend dans la page
const observateur = new IntersectionObserver(function (elements) {
    elements.forEach(function (el) {
        if (el.isIntersecting) {
            el.target.classList.add('visible');
            observateur.unobserve(el.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.apparait').forEach(function (el) {
    observateur.observe(el);
});

// 3. Les cartes des persos se retournent quand on clique dessus
document.querySelectorAll('.flip').forEach(function (carte) {
    carte.addEventListener('click', function () {
        carte.classList.toggle('retourne');
    });
});

// 4. Les étoiles pour noter le manga (la note reste gardée dans le navigateur)
document.querySelectorAll('.notation').forEach(function (bloc) {
    const cle = 'note-' + bloc.dataset.manga;
    const etoiles = bloc.querySelectorAll('.etoile');
    const message = bloc.querySelector('.message-note');

    function afficher(note) {
        etoiles.forEach(function (etoile, i) {
            etoile.classList.toggle('allumee', i < note);
        });
        message.textContent = note ? 'Ta note : ' + note + '/5' : 'Clique sur les étoiles pour noter';
    }

    afficher(Number(localStorage.getItem(cle)) || 0);

    etoiles.forEach(function (etoile, i) {
        etoile.addEventListener('click', function () {
            localStorage.setItem(cle, i + 1);
            afficher(i + 1);
        });
    });
});
