document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#reserver');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      alert('Démo statique : la recherche de voyage n\'est pas connectée à une base de données. Ici je bloque l\'envoie du formulaire.');
    });
  }
});
