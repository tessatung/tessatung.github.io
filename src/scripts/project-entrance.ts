const project = document.querySelector('[data-project-entrance]');

if (project && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-entering');
        observer.unobserve(entry.target);
      }
    }
  });

  project.querySelectorAll(':scope > .project-intro, :scope > .project-body > .project-content')
    .forEach((element) => observer.observe(element));
}
