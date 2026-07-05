/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Replaces sfGpsDsUsGovAssets.js — resolves static asset URLs relative to
 * the assetsBasePath provided by <SfGpsDsUsGovProvider>.
 */
import { useSfGpsDsUsGov } from '../context/SfGpsDsUsGovContext';

export interface AssetUrls {
  spriteUrl: string;
  fontsBaseUrl: string;
  flagUrl: string;
  dotGovIconUrl: string;
  httpsIconUrl: string;
}

export function useAssets(): AssetUrls {
  const { assetsBasePath } = useSfGpsDsUsGov();
  const base = assetsBasePath.replace(/\/$/, '');
  return {
    spriteUrl: `${base}/img/sprite.svg`,
    fontsBaseUrl: `${base}/fonts`,
    flagUrl: `${base}/img/us_flag_small.png`,
    dotGovIconUrl: `${base}/img/icon-dot-gov.svg`,
    httpsIconUrl: `${base}/img/icon-https.svg`,
  };
}
