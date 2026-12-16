import { describe, expect, it } from 'vitest';
import { normalizeBasePath, stripBasePath, withBasePath } from './router-context';

describe('router-context base path helpers', () => {
  it('normalizes root and subpath bases', () => {
    expect(normalizeBasePath('/')).toBe('');
    expect(normalizeBasePath('')).toBe('');
    expect(normalizeBasePath('/my-portfolio/')).toBe('/my-portfolio');
    expect(normalizeBasePath('my-portfolio')).toBe('/my-portfolio');
  });

  it('strips configured base path from window pathnames', () => {
    expect(stripBasePath('/my-portfolio/', '/my-portfolio/')).toBe('/');
    expect(stripBasePath('/my-portfolio', '/my-portfolio/')).toBe('/');
    expect(stripBasePath('/my-portfolio/projects/sap', '/my-portfolio/')).toBe('/projects/sap');
    expect(stripBasePath('/projects/sap', '/')).toBe('/projects/sap');
  });

  it('prefixes internal routes and hashes with configured base path', () => {
    expect(withBasePath('/', '/my-portfolio/')).toBe('/my-portfolio/');
    expect(withBasePath('/#systems', '/my-portfolio/')).toBe('/my-portfolio/#systems');
    expect(withBasePath('/projects/sap', '/my-portfolio/')).toBe('/my-portfolio/projects/sap');
    expect(withBasePath('/projects/sap', '/')).toBe('/projects/sap');
  });
});
