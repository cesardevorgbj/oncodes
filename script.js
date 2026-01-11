const btnExplorar = document.querySelector('header button');
const explorer = document.getElementById('explorer');
const voltar = document.querySelector('.oque_vendemos h2');

btnExplorar.addEventListener('click', () => {
    explorer.style.display = 'block';
    explorer.scrollIntoView({ behavior: 'smooth' });
});

voltar.addEventListener('click', () => {
    explorer.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
