import { describe, expect, it } from 'vitest';
import { getProjectBySlug, projects } from './projects';

describe('projects catalog integrity', () => {
  it('contains exactly the three verified source repositories', () => {
    expect(projects.map((project) => project.slug)).toEqual([
      'repairshop',
      'sap',
      'ppe-landing-page',
    ]);
  });

  it('uses verified GitHub URLs and omits unverified demo links', () => {
    expect(getProjectBySlug('repairshop')?.repoUrl).toBe(
      'https://github.com/ThanhQuy-coder/RepairShop',
    );
    expect(getProjectBySlug('sap')?.repoUrl).toBe('https://github.com/ThanhQuy-coder/SAP');
    expect(getProjectBySlug('ppe-landing-page')?.repoUrl).toBe(
      'https://github.com/ThanhQuy-coder/PPE.LandingPage',
    );

    for (const project of projects) {
      expect(project.demoUrl).toBeUndefined();
    }
  });

  it('omits unverified names, leaked business contacts, SAP versions, and em-dashes', () => {
    const serialized = JSON.stringify(projects);

    expect(serialized).not.toMatch(/Fixora/i);
    expect(serialized).not.toMatch(/FlashCart|TracePulse|Simple Chat/i);
    expect(serialized).not.toMatch(/client work|freelance/i);
    expect(serialized).not.toMatch(/0901290023|0967 497 709|Gia Hoàng|baohohopnhat/i);
    expect(serialized).not.toMatch(/\u2014|\s\u2013\s/);

    const sapSerialized = JSON.stringify(getProjectBySlug('sap'));
    expect(sapSerialized).not.toMatch(/V1\.1\.1|0\.1\.0/);
  });
});
