/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  SiteAlert,
  Hero,
  CardGroup,
  Card,
  Icon,
  Accordion,
  Alert,
  Breadcrumb,
  InPageNav,
  ProseBlock,
  SummaryBox,
} from '@sfgps-ds/react-uswds';

export default function CivicPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/home' },
    { label: 'Civic Info', current: true },
  ];

  const inPageNavItems = [
    { label: 'Voting Options', href: '#voting-options' },
    { label: 'Frequently Asked Questions', href: '#faq' },
    { label: 'Your State', href: '#your-state' },
  ];

  const accordionItems = [
    {
      id: 'faq-mailin',
      title: 'Mail-in ballot FAQ',
      content:
        '<p>Every state allows some form of mail-in or absentee voting. Requirements vary: some states require an excuse, while others offer universal mail-in voting. Contact your local election office for deadlines and requirements specific to your jurisdiction.</p>',
    },
    {
      id: 'faq-early',
      title: 'Early voting rules',
      content:
        '<p>Early voting periods vary by state, typically beginning 10 to 45 days before Election Day. Check your state election website for specific dates, polling locations, and hours of operation during the early voting window.</p>',
    },
    {
      id: 'faq-id',
      title: 'Voter ID requirements',
      content:
        '<p>Voter ID laws differ significantly by state. Some require photo ID, others accept non-photo identification, and some have no ID requirement at all. Visit your Secretary of State website for exact requirements.</p>',
    },
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />

      <SiteAlert
        variant="warning"
        heading="Registration deadline approaching"
        body="The voter registration deadline for the upcoming election is October 7, 2026. Register now to ensure your eligibility."
        dismissible
      />

      <Hero
        heading="Know Your Vote"
        paragraph="Find information about voting options, registration, and election resources in your state."
        buttonText="Check registration"
        buttonHref="#your-state"
      />

      <div className="grid-container" style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', gap: '32px' }}>
          <InPageNav items={inPageNavItems} titleText="On this page" titleHeadingLevel="h2" />

          <div style={{ flex: 1 }}>
            <h2 id="voting-options">Voting Options</h2>

            <CardGroup>
              <Card heading="Mail-in Voting" headingLevel="h3" body="<p>Request and submit your ballot by mail without visiting a polling place.</p>">
                <Icon name="mail" title="Mail" size="size-4" />
              </Card>
              <Card heading="Early Voting" headingLevel="h3" body="<p>Cast your ballot in person before Election Day at designated locations.</p>">
                <Icon name="schedule" title="Schedule" size="size-4" />
              </Card>
              <Card heading="Voter ID" headingLevel="h3" body="<p>Learn what identification you need to bring on Election Day.</p>">
                <Icon name="badge" title="Badge" size="size-4" />
              </Card>
              <Card heading="Polling Places" headingLevel="h3" body="<p>Find your assigned polling location and check hours of operation.</p>">
                <Icon name="location_on" title="Location" size="size-4" />
              </Card>
              <Card heading="Election Day" headingLevel="h3" body="<p>Know your rights and what to expect when you arrive to vote.</p>">
                <Icon name="how_to_vote" title="Vote" size="size-4" />
              </Card>
              <Card heading="Registration" headingLevel="h3" body="<p>Register to vote or update your existing registration information.</p>">
                <Icon name="person_add" title="Register" size="size-4" />
              </Card>
            </CardGroup>

            <h2 id="faq" style={{ marginTop: '32px' }}>Frequently Asked Questions</h2>

            <Accordion items={accordionItems} bordered multiselect headingLevel="h3" />

            <h2 id="your-state" style={{ marginTop: '32px' }}>Your State</h2>

            <Alert
              variant="success"
              heading="Good news"
              headingLevel="h3"
              body="Your state supports early voting. Early voting begins September 22, 2026."
            />

            <ProseBlock
              content="<p>Each state administers its own elections and sets its own rules for voter registration, early voting, and mail-in ballots. Use the resources above to find specific information for your state. If you have questions about your eligibility or polling location, contact your local election office directly.</p>"
            />

            <SummaryBox heading="Key facts">
              <ul className="usa-list">
                <li>All 50 states offer some form of absentee or mail-in voting</li>
                <li>46 states and D.C. offer early in-person voting</li>
                <li>Election Day is always the first Tuesday after the first Monday in November</li>
              </ul>
            </SummaryBox>
          </div>
        </div>
      </div>
    </div>
  );
}
