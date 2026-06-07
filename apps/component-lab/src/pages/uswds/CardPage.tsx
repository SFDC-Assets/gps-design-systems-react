import { Card, CardGroup } from '@sfgps-ds/react-uswds';

export default function CardPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Card</h1>
      <CardGroup>
        <Card heading="Card one" description="First card description." href="/card-1" />
        <Card heading="Card two" description="Second card description." href="/card-2" />
        <Card heading="Card three" description="Third card description." href="/card-3" />
      </CardGroup>
    </main>
  );
}
