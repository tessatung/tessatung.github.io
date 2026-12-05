const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.project-contents a'));
const entries = links.flatMap((link) => {
  const target = document.getElementById(link.hash.slice(1));
  return target ? [{ link, target }] : [];
});

function updateContents() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? entries.find(({ link, target }) => {
        const top = target.getBoundingClientRect().top;
        return location.hash === link.hash && top >= 0 && top < window.innerHeight;
      }) ?? entries.at(-1)
    : entries.findLast(({ target }) => target.getBoundingClientRect().top <= 140);

  for (const link of links) {
    if (link === current?.link) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('scroll', updateContents, { passive: true });
window.addEventListener('resize', updateContents);
window.addEventListener('hashchange', updateContents);
updateContents();
