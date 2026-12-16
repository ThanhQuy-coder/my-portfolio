import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { siteConfig } from '@/config/site';
import { mockProjects } from '@/features/projects';
import App from './App';

describe('App', () => {
  it('renders the owner name and sample project card', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: siteConfig.ownerName }),
    ).toBeInTheDocument();

    const sampleProject = mockProjects.find((project) => project.featured) ?? mockProjects[0];
    expect(sampleProject).toBeDefined();

    if (sampleProject) {
      expect(
        screen.getByRole('heading', { level: 3, name: sampleProject.title }),
      ).toBeInTheDocument();
    }
  });
});
