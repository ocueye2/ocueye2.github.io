document.querySelectorAll('nav details.select').forEach((menu) => {
    let closeTimer;

    const openMenu = () => {
        clearTimeout(closeTimer);
        menu.open = true;
    };

    const closeMenu = () => {
        closeTimer = setTimeout(() => {
            if (!menu.matches(':focus-within')) {
                menu.open = false;
            }
        }, 120);
    };

    menu.addEventListener('pointerenter', openMenu);
    menu.addEventListener('pointerleave', closeMenu);
    menu.addEventListener('focusin', openMenu);
    menu.addEventListener('focusout', closeMenu);
});
