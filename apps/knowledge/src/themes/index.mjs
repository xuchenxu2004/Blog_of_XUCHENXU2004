import starlightThemeNova from 'starlight-theme-nova';

const commonCss = './src/styles/knowledge.css';
import { sectionLinks } from '../lib/navigation.mjs';
const commonComponents = {
  PageTitle: './src/components/PageTitle.astro',
  Hero: './src/components/KnowledgeHero.astro',
  Footer: './src/components/KnowledgeFooter.astro',
};

export function resolveKnowledgeTheme(name = 'nova') {
  if (name === 'classic') {
    return {
      customCss: [commonCss, './src/themes/classic.css'],
      components: {
        ...commonComponents,
        Header: './src/themes/ClassicKnowledgeHeader.astro',
        MarkdownContent: './src/components/KnowledgeContent.astro',
      },
    };
  }
  if (name === 'nova') {
    return {
      plugins: [starlightThemeNova({
        stylingSystem: 'css',
        nav: sectionLinks.map(({ label, link }) => ({ label, href: link })),
      })],
      customCss: [commonCss, './src/themes/nova.css'],
      components: {
        ...commonComponents,
        Header: './src/components/KnowledgeHeader.astro',
        MarkdownContent: './src/themes/NovaKnowledgeContent.astro',
      },
    };
  }
  throw new Error(`Unknown KNOWLEDGE_THEME "${name}". Choose "nova" or "classic".`);
}
