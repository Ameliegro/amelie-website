// Opens every link marked data-view in a full-size viewer with previous and next.
{
  const links = [...document.querySelectorAll('a[data-view]')];
  const viewer = document.querySelector('.viewer');
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  let current = 0;
  const show = (i) => {
    current = (i + links.length) % links.length;
    const alt = links[current].querySelector('img').alt;
    image.src = links[current].href;
    image.alt = alt;
    caption.textContent = alt;
  };
  links.forEach((link, i) => link.addEventListener('click', (e) => {
    e.preventDefault();
    show(i);
    viewer.showModal();
  }));
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer || e.target.hasAttribute('data-close')) viewer.close();
    else if (e.target.dataset.step) show(current + Number(e.target.dataset.step));
  });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}
