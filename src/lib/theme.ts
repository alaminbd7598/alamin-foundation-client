export const STORAGE_KEY = 'alamin_foundation_theme';

// Runs before the first paint, so the page never flashes in the wrong theme.
export const themeScript = `try{if(localStorage.getItem('${STORAGE_KEY}')==='light'){document.documentElement.classList.remove('dark');document.documentElement.dataset.theme='light'}}catch{}`;
