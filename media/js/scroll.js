let position = window.scrollY;
let velocity = 0;
let animationFrame;
let previousTime;

const friction = 0.9;
const stopVelocity = 0.15;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

window.addEventListener('wheel', (event) => {
    if (reducedMotion.matches) return;

    event.preventDefault();
    // Add each wheel movement to the current velocity. Unlike interpolation
    // toward a target, this lets the page coast briefly after input stops.
    velocity += event.deltaY * 0.32;
    velocity = Math.max(-80, Math.min(80, velocity));

    if (!animationFrame) {
        previousTime = undefined;
        animationFrame = requestAnimationFrame(updateScroll);
    }
}, { passive: false });

function updateScroll(time) {
    const frameScale = previousTime
        ? Math.min(2, (time - previousTime) / (1000 / 60))
        : 1;
    previousTime = time;

    position += velocity * frameScale;
    const maximumScroll = document.documentElement.scrollHeight - window.innerHeight;
    position = Math.max(0, Math.min(position, maximumScroll));
    window.scrollTo(0, position);

    velocity *= Math.pow(friction, frameScale);
    if (Math.abs(velocity) > stopVelocity && position > 0 && position < maximumScroll) {
        animationFrame = requestAnimationFrame(updateScroll);
    } else {
        velocity = 0;
        animationFrame = undefined;
    }
}
