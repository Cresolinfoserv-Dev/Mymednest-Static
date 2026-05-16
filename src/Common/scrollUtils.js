export const isActive = (currentHash, targetHash) => {
  return currentHash === targetHash ? "text-red font-semibold" : "";
};

export const handleScroll = (hash, setIsMenuOpen) => {
  if (setIsMenuOpen) setIsMenuOpen(false);

  setTimeout(() => {
    const element = document.querySelector(hash);
    if (element) {
      const navbarHeight = document.querySelector("header")?.offsetHeight || 70;
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navbarHeight - 20,
        behavior: "smooth",
      });
    }
  }, 100);
};