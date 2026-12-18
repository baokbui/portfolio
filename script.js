const $ = selector => document.querySelector(selector);
const theme = $('#theme');
const moon = theme.innerHTML;
function setTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    theme.innerHTML = dark ? '☀' : moon;
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
setTheme(localStorage.getItem('theme') === 'dark');
theme.onclick = () => {
    const dark = !document.documentElement.classList.contains('dark');
    setTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
};
function menu(open) {
    $('#links').classList.toggle('open', open);
    $('#menu').setAttribute('aria-expanded', String(open));
    $('#menu').textContent = open ? '×' : '☰';
}
$('#menu').onclick = () => menu(!$('#links').classList.contains('open'));
$('header').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const links = [...document.querySelectorAll('nav a')];
function highlight() {
    const current = links.filter(a => $(a.hash).getBoundingClientRect().top <= 110).pop();
    links.forEach(a => a.classList.toggle('active', a === current));
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();

for(let i=0;i<45;i++){
    const tile = document.createElement('span');
    const col = i%9;
    tile.textContent = col === 1 ? '🌻' : col === 3 && i !== 12 ? '🌵' :
        [7,15,26,32,43].includes(i) ? '👾' : '';
    $('#lawn').append(tile);
}
const dialog = $('dialog');
$('#close').onclick = () => dialog.close();
const demo = $('#demo');
function example(){
    $('#title').textContent = 'MyPython · Square a number';
    demo.innerHTML = '<p>JavaScript walkthrough of a MyPython example. Change the argument to see the function call and result.</p><label>Argument<input type="number" min="-100" max="100" step="1" value="7"></label><pre aria-live="polite"></pre>';
    const input = $('#demo input');
    input.oninput = () => {
        const n = input.valueAsNumber;
        $('#demo pre').textContent = Number.isInteger(n) && input.validity.valid ?
            `def square(n):\n    return n * n\nprint(square(${n}))\n\n› ${n*n}` : 'Enter an integer from -100 to 100.';
    };
    input.oninput();
}
function game(){
    $('#title').textContent = 'DYMF · Lane defense';
    demo.innerHTML = '<p>A miniature browser adaptation. Choose the lane with the monster closest to your house. Every other monster moves left. Clear all six waves!</p><div id="lanes"></div><output aria-live="polite"></output><button id="restart">Restart</button>';
    $('#restart').onclick = game;
    let wave = 1;
    function render(){
        const lanes = $('#lanes');
        lanes.replaceChildren();
        if(wave>6){ $('#demo output').textContent = 'You saved the farm!'; return; }
        $('#demo output').textContent = 'Wave ' + wave + ' / 6';
        const target = Math.floor(Math.random()*3);
        for(let i=0;i<3;i++){
            const button = document.createElement('button');
            const distance = i===target ? 0 : 1+Math.floor(Math.random()*4);
            button.textContent = '🏠 ' + '🟩'.repeat(distance) + '👾' + '🟩'.repeat(4-distance);
            button.setAttribute('aria-label', 'Lane '+(i+1)+', '+distance+' spaces from house');
            button.onclick = () => {
                if(i===target){ wave++; render(); lanes.querySelector('button')?.focus(); }
                else { lanes.replaceChildren(); $('#demo output').textContent = 'A monster reached the house. Try again!'; }
            };
            lanes.append(button, document.createElement('br'));
        }
    }
    render();
}
document.querySelectorAll('[data-demo]').forEach(button => {
    button.onclick = () => {
        if(button.dataset.demo === 'farm') game(); else example();
        dialog.showModal();
    };
});
const form = document.getElementById('contact-form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "824f294d-2cca-4246-8f04-374eb248d076");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok && data.success) {
            form.querySelector('output').textContent = ("Success! Your message has been sent.");
            form.reset();
        } else {
            form.querySelector('output').textContent = ("Error: " + data.message);
        }

    } catch (error) {
        form.querySelector('output').textContent = ("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});
