import { Follow } from '@gov-ido/gov-components';

export default function FollowPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Follow</h1>
      <Follow
        heading="Follow us"
        links={[
          { platform: 'twitter', href: 'https://twitter.com/example', label: 'Follow on Twitter' },
          { platform: 'facebook', href: 'https://facebook.com/example', label: 'Follow on Facebook' },
          { platform: 'youtube', href: 'https://youtube.com/example', label: 'Subscribe on YouTube' },
        ]}
      />
    </main>
  );
}
