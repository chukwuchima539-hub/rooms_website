const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll(".room-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".room-tabs button").forEach((tab) => {
      tab.classList.remove("active");
      tab.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    const filter = button.dataset.filter;
    document.querySelectorAll(".room-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.type !== filter);
    });
  });
});

const characters = [
  { name: "Wayfarer", number: "01", description: "A steady traveller. Balanced, adaptable, and ready for every unknown.", colors: ["#3c6496", "#5f8cbe", "#c83c3c"] },
  { name: "Ironclad", number: "02", description: "Armored in iron and determination. Built for those who refuse to yield.", colors: ["#5f5f69", "#b49b64", "#9b2d32"] },
  { name: "Frost Sage", number: "03", description: "A cool-headed seeker from the northern ruins. Calm among the chaos.", colors: ["#377391", "#96cdd7", "#e1ebcd"] },
  { name: "Greenwarden", number: "04", description: "Guardian of forgotten roots, carrying a spark of the surface with them.", colors: ["#41734b", "#82af5f", "#dcaa4b"] },
  { name: "Nightveil", number: "05", description: "A shadow moving through old corridors, quick and difficult to predict.", colors: ["#30304c", "#6e649b", "#d24b73"] },
  { name: "Sunblade", number: "06", description: "A radiant duellist who meets the darkness with an unflinching blaze.", colors: ["#965f2d", "#f5c85a", "#ebe7d2"] },
  { name: "Mallow", number: "07", description: "Small, strange, and surprisingly fearless. Soft edges, dangerous resolve.", colors: ["#73518f", "#c382e1", "#64dcb4"] },
  { name: "Crownkeeper", number: "08", description: "A fallen royal searching the old rooms for a crown and a home.", colors: ["#37555f", "#cdaa5a", "#af3741"] },
  { name: "Ciphershade", number: "09", description: "A secret wayfarer unlocked by a code hidden beneath the stones.", colors: ["#235058", "#50ebc3", "#f5cd55"] }
];

let characterIndex = 0;
const nameElement = document.getElementById("character-name");
const numberElement = document.getElementById("character-number");
const descriptionElement = document.getElementById("character-description");
const colorsElement = document.getElementById("character-colors");
const pixelElement = document.querySelector(".character-pixel img");

function updateCharacter(direction) {
  characterIndex = (characterIndex + direction + characters.length) % characters.length;
  const character = characters[characterIndex];
  nameElement.textContent = character.name;
  numberElement.textContent = `${character.number} / 09`;
  descriptionElement.textContent = character.description;
  colorsElement.innerHTML = character.colors.map((color) =>
    `<i style="--swatch:${color}"></i>`
  ).join("");
  pixelElement.style.filter = `hue-rotate(${characterIndex * 18 - 10}deg)`;
}

document.querySelector(".character-arrow.previous").addEventListener("click", () => updateCharacter(-1));
document.querySelector(".character-arrow.next").addEventListener("click", () => updateCharacter(1));

const canvas = document.getElementById("embers");
const context = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createParticle() {
  return {
    x: Math.random() * window.innerWidth,
    y: window.innerHeight + 10,
    radius: Math.random() * 1.4 + 0.4,
    speed: Math.random() * 0.45 + 0.15,
    drift: (Math.random() - 0.5) * 0.25,
    alpha: Math.random() * 0.35 + 0.1
  };
}

function animateEmbers() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  if (particles.length < 28 && Math.random() < 0.08) particles.push(createParticle());
  particles = particles.filter((particle) => particle.y > -20);
  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;
    context.beginPath();
    context.fillStyle = `rgba(230, 120, 50, ${particle.alpha})`;
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  });
  requestAnimationFrame(animateEmbers);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
animateEmbers();
