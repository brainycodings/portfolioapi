import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext.jsx';
import { useLang } from '../contexts/LanguageContext.jsx';


export default function Header() {
const { theme, toggle } = useTheme();
const { lang, toggleLang } = useLang();
const isDark = theme === 'dark';


return (
<header>
<nav style={{ display:'flex', gap:12, alignItems:'center' }}>
<Link to="/" className="btn">Accueil</Link>
<Link to="/projects" className="btn">Projets</Link>
<a href="https://github.com/brainycodings" target="_blank" rel="noreferrer" className="btn" aria-label="GitHub">GitHub</a>
</nav>
<div style={{ display:'flex', gap:12 }}>
<button onClick={toggle}>{isDark ? 'Mode jour' : 'Mode nuit'}</button>
<button onClick={toggleLang}>{lang === 'fr' ? 'FR' : 'EN'}</button>
<button onClick={toggle}>{theme === 'dark' ? 'Mode jour' : 'Mode nuit'}</button>

</div>
</header>
);
}