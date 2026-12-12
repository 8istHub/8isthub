import { useEffect } from 'react';

const BASE = '8ist Hub';

/** Sets the browser tab title, e.g. "Services | 8ist Hub". */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Brand Collabs, Page Management, Editing & Scripting`;
  }, [title]);
}
