import { useState } from 'react';
import { SocialShare } from '@gov-ido/gov-components';

export default function SocialSharePage() {
  const [shared, setShared] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SocialShare</h1>
      <SocialShare
        url="https://benefits.gov/program"
        title="Apply for benefits"
        platforms={['twitter', 'facebook', 'email']}
        onShare={(platform) => setShared(platform)}
      />
      <p data-testid="result">{shared ? `Shared via: ${shared}` : 'Not shared yet'}</p>
    </main>
  );
}
