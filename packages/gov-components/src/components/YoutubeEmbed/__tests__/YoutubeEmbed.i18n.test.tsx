/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render } from '@testing-library/react';
import { YouTubeEmbed } from '../YouTubeEmbed';
import { i18n, NAMESPACE } from '../../../i18n';

const FR = {
  youtubeEmbed: {
    playAriaLabel: 'Lire {{title}}',
  },
};

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

describe('YoutubeEmbed — i18n', () => {
  it('play button aria-label uses translated string with title interpolation', () => {
    const { container } = render(
      <YouTubeEmbed videoId="abc123" title="Introduction" />
    );
    const playBtn = container.querySelector('[aria-label]');
    expect(playBtn?.getAttribute('aria-label')).toBe('Lire Introduction');
  });
});
