/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { Banner } from '@sfgps-ds/react-uswds';

export default function BannerPage() {
  return (
    <div>
      <h1>Banner fixture</h1>

      <Banner type="gov" />

      <div style={{ marginTop: '32px' }}>
        <Banner type="mil" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <Banner type="gov-es" />
      </div>
    </div>
  );
}
