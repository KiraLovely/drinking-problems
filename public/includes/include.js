async function loadIncludes() {
    const els = document.querySelectorAll('[data-include]');

    await Promise.all([...els].map(async (el) => {
        const url = el.dataset.include;
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            el.innerHTML = await res.text();
        } catch (err) {
            console.error('Include failed:', url, err);
        }
    }));

    document.dispatchEvent(new Event('includes:loaded'));
}

loadIncludes();