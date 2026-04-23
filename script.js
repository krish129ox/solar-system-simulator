// --- Mobile Menu Toggle ---
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-links a');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');

    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Booking Form Submit ---
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('booking-success');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    bookingForm.style.display = 'none';
    bookingSuccess.style.display = 'block';

    setTimeout(() => {
        bookingForm.reset();
        bookingForm.style.display = 'block';
        bookingSuccess.style.display = 'none';
    }, 5000);
});

// --- Three.js Elegant Dark Luxury Background ---
const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
// Very dark background
scene.background = new THREE.Color(0x080808);
scene.fog = new THREE.FogExp2(0x080808, 0.015);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
camera.position.z = 40;

// Lighting for dark luxury
const ambientLight = new THREE.AmbientLight(0xffffff, 0.1); // Very dim ambient
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.2);
directionalLight.position.set(10, 20, 10);
scene.add(directionalLight);

// Strong golden point lights for reflections
const pointLight1 = new THREE.PointLight(0xD4AF37, 2, 100); // Gold
pointLight1.position.set(-15, 10, 15);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xD4AF37, 1.5, 100); // Gold
pointLight2.position.set(15, -10, 10);
scene.add(pointLight2);

// Create dark metallic polished spheres (obsidian/dark gold vibe)
const spheres = [];
const sphereGeo = new THREE.SphereGeometry(1, 64, 64);
const sphereMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    metalness: 0.9,
    roughness: 0.15, // Very polished
});

for (let i = 0; i < 10; i++) {
    const mesh = new THREE.Mesh(sphereGeo, sphereMat);

    mesh.position.x = (Math.random() - 0.5) * 70;
    mesh.position.y = (Math.random() - 0.5) * 70;
    mesh.position.z = (Math.random() - 0.5) * 30 - 15;

    // Random sizes
    const scale = Math.random() * 5 + 2;
    mesh.scale.set(scale, scale, scale);

    scene.add(mesh);
    spheres.push({
        mesh: mesh,
        speedY: (Math.random() - 0.5) * 0.008,
        speedX: (Math.random() - 0.5) * 0.008,
        initialY: mesh.position.y,
        offset: Math.random() * Math.PI * 2
    });
}

// Subtle golden dust particles
const particlesGeo = new THREE.BufferGeometry();
const particleCount = 200;
const posArray = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 100;
}
particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMat = new THREE.PointsMaterial({
    size: 0.2,
    color: 0xD4AF37, // Gold dust
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
});
const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
scene.add(particlesMesh);

// Mouse interaction (parallax)
let targetX = 0;
let targetY = 0;
const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    targetX = (event.clientX - windowHalfX) * 0.0008;
    targetY = (event.clientY - windowHalfY) * 0.0008;
});

let scrollY = window.scrollY;
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Move camera based on scroll
    camera.position.y = -scrollY * 0.015;

    // Slowly rotate particles
    particlesMesh.rotation.y = elapsedTime * 0.03;
    particlesMesh.rotation.x = elapsedTime * 0.01;

    // Parallax effect
    camera.position.x += (targetX * 15 - camera.position.x) * 0.03;
    camera.position.y += (-targetY * 15 - camera.position.y - (scrollY * 0.015)) * 0.03;

    // Float dark spheres smoothly
    spheres.forEach(obj => {
        obj.mesh.position.y = obj.initialY + Math.sin(elapsedTime * 0.4 + obj.offset) * 4;
        obj.mesh.rotation.x += obj.speedX;
        obj.mesh.rotation.y += obj.speedY;
    });

    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});


// --- GSAP Animations ---
gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline();

tl.from('.navbar', { y: -20, opacity: 0, duration: 1, ease: "power2.out" })
    .from('.eyebrow', { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.5")
    .from('.hero-title', { y: 30, opacity: 0, duration: 1, ease: "power2.out" }, "-=0.6")
    .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
    .from('.hero-actions', { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");

const sections = ['services', 'artists', 'book'];

sections.forEach(sec => {
    gsap.from(`#${sec} .section-header`, {
        scrollTrigger: { trigger: `#${sec}`, start: "top 80%" },
        y: 40, opacity: 0, duration: 1, ease: "power2.out"
    });
});

gsap.from('.service-card', {
    scrollTrigger: { trigger: '.services-grid', start: "top 75%" },
    y: 40, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out"
});

gsap.from('.artist-card', {
    scrollTrigger: { trigger: '.artists-grid', start: "top 75%" },
    y: 40, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out"
});

gsap.from('.booking-container', {
    scrollTrigger: { trigger: '.booking', start: "top 80%" },
    y: 40, opacity: 0, duration: 1, ease: "power2.out"
});
