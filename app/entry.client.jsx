import { RemixBrowser } from '@remix-run/react';
import { startTransition, StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { isStaticExport } from '~/utils/static-export';

// Netlify adds an HTML comment to <head> and a script tag after </html> on
// every page (the browser moves that one into <body>). React sees the extra
// nodes as a hydration mismatch and re-renders the whole page, so clear them
// out first. The browser has already picked the script up, so it still runs.
function removeHostInjectedNodes() {
  for (const parent of [document.head, document.body]) {
    for (const node of [...parent.childNodes]) {
      const isWhitespace = node.nodeType === Node.TEXT_NODE && !node.textContent.trim();
      const isHostComment =
        node.nodeType === Node.COMMENT_NODE && node.textContent.includes('Netlify');
      const isHostScript =
        node.nodeName === 'SCRIPT' && node.getAttribute('src')?.startsWith('/.netlify/');

      if (isWhitespace || isHostComment || isHostScript) node.remove();
    }
  }
}

function hydrate() {
  if (isStaticExport) removeHostInjectedNodes();

  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <RemixBrowser />
      </StrictMode>
    );
  });
}

// The injected tags only all exist once the whole document has been parsed
if (isStaticExport && document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrate, { once: true });
} else {
  hydrate();
}
