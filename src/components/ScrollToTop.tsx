import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        // Disable browser's default scroll restoration to properly handle
        // our custom snap container scrolling
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }

        // Scroll window to top
        window.scrollTo(0, 0);

        // Scroll snap container to top if it exists
        const snapContainer = document.querySelector('.snap-container');
        if (snapContainer) {
            snapContainer.scrollTop = 0;
        }
    }, [pathname]);

    return null;
}
