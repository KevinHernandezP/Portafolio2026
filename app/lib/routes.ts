export const NAV_PAGES = ['Home', 'About', 'Experience', 'Work', 'Contact'] as const;

export const getPageHref = (page: string): string =>
  page === 'Home' ? '/' : `/${page.toLowerCase()}`;
