/* Basic interaction scripts for portfolio */

/* navigation toggle for mobile */
document.getElementById('nav-toggle').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('open');
});

/* smooth active link highlighting */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

function onScroll() {
    const scrollPos = window.scrollY || document.documentElement.scrollTop;
    sections.forEach((section) => {
        if (
            section.offsetTop - 80 <= scrollPos &&
            section.offsetTop + section.offsetHeight > scrollPos
        ) {
            navLinks.forEach((link) => link.classList.remove('active'));
            const id = section.getAttribute('id');
            const activeLink = document.querySelector(
                `.nav-links a[href="#${id}"]`
            );
            if (activeLink) activeLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', onScroll);
onScroll(); // initial check

/* simple fade-in on scroll using IntersectionObserver */
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    },
    {
        threshold: 0.1,
    }
);

document.querySelectorAll('[data-animate]').forEach((el) => {
    observer.observe(el);
});