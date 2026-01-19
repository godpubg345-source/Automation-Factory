import { useEffect } from 'react';

const useMousePosition = () => {
    useEffect(() => {
        const handleMouseMove = (e) => {
            // Update CSS variables for mouse position on all glass cards
            const cards = document.querySelectorAll('.glass-card');

            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);
};

export default useMousePosition;
