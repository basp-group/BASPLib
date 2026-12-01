/** Keep library navigation and assets under Astro's configured deployment base. */
export const href = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export const sectionFor = (pathname: string) => {
  const page = pathname.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '').replace(/^\/|\/$/g, '').replace(/\.html$/, '');
  if (!page) return 'home';
  if (page === 'benchmarking') return 'benchmarking';
  if (/^(measurement-operators|measurment_model|RI_measurment_operator|MRI_measurement_operator|MROP|PHI_codes|Tutorial_MROP|tutorial_ri_)/.test(page)) return 'operators';
  if (/^(imaging-algorithms|R2D2|S-R2D2|AIRI|uAIRI|cAIRI|HyperAIRI|SARA|uSARA|HyperSARA|Faceted_HyperSARA|Joint_SARA|Polarised_SARA|EIRA|BUQO|tutorial_(airi|usara|r2d2))/.test(page)) return 'imaging';
  return undefined;
};
