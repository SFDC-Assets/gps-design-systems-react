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
  IconList,
  Alert,
  Sidenav,
} from '@sfgps-ds/react-uswds';

const ACCORDION_ITEMS = [
  {
    id: 'topic-minimum-wage',
    title: 'Minimum wage rules',
    content:
      '<p>The federal minimum wage is $7.25 per hour for covered nonexempt employees. Many states and cities have higher minimum wages. Employers must pay the highest applicable minimum wage. Tipped employees may be paid a lower cash wage, but their total compensation (cash wage plus tips) must equal at least the minimum wage.</p>',
  },
  {
    id: 'topic-overtime',
    title: 'Overtime calculation',
    content:
      '<p>Most employees must receive overtime pay at 1.5 times their regular rate for hours worked over 40 in a workweek. Some employees are exempt from overtime, including certain salaried executive, administrative, and professional employees earning above a threshold amount. Overtime is calculated on a workweek basis, not daily.</p>',
  },
  {
    id: 'topic-complaint',
    title: 'How to file a complaint',
    content:
      '<p>Workers can file complaints with the Wage and Hour Division (WHD) of the U.S. Department of Labor. Complaints can be filed online, by phone (1-866-487-9243), or in person at a local WHD office. You do not need to be a U.S. citizen to file a complaint. All complaints are confidential and retaliation against workers who file complaints is prohibited by law.</p>',
  },
];

const ICON_LIST_ITEMS = [
  { icon: 'work', content: 'WORK Center — Career resources and job training programs' },
  { icon: 'gavel', content: 'elaws Advisor — Interactive tools for understanding federal employment laws' },
  { icon: 'business', content: 'Employer.gov — Compliance assistance for businesses and organizations' },
];

const SIDENAV_ITEMS = [
  { label: 'Wages and Hours', href: '#', current: true },
  { label: 'Workplace Safety', href: '#' },
  { label: 'Discrimination', href: '#' },
  { label: 'Family and Medical Leave', href: '#' },
  { label: 'Workers Compensation', href: '#' },
];

export default function TopicPage() {
  return (
    <div>
      <SiteAlert
        variant="emergency"
        heading="Emergency notice"
        body="Federal offices closed until further notice due to severe weather. Call 1-800-555-0100 for urgent assistance."
        dismissible
      />

      <Hero
        heading="You have rights."
        paragraph="Every worker in the United States is protected by federal labor laws regardless of immigration status, industry, or employment type."
        buttonText="Learn your rights"
        buttonHref="#issues"
      />

      <div className="grid-container" style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', gap: '32px' }}>
          <aside style={{ minWidth: '220px' }}>
            <Sidenav items={SIDENAV_ITEMS} ariaLabel="Topic navigation" />
          </aside>

          <div style={{ flex: 1 }}>
            <h2 id="issues">Workplace Issues</h2>

            <CardGroup>
              <Card heading="Minimum Wage" headingLevel="h3" body="<p>Federal and state minimum wage laws protect your right to fair compensation.</p>">
                <Icon name="attach_money" title="Minimum wage" size="size-4" />
              </Card>
              <Card heading="Overtime Pay" headingLevel="h3" body="<p>You may be entitled to time-and-a-half for hours worked over 40 per week.</p>">
                <Icon name="schedule" title="Overtime" size="size-4" />
              </Card>
              <Card heading="Workplace Safety" headingLevel="h3" body="<p>OSHA ensures safe and healthful working conditions across all industries.</p>">
                <Icon name="health_and_safety" title="Safety" size="size-4" />
              </Card>
              <Card heading="Discrimination" headingLevel="h3" body="<p>Federal law prohibits employment discrimination based on protected characteristics.</p>">
                <Icon name="balance" title="Discrimination" size="size-4" />
              </Card>
              <Card heading="Family Leave" headingLevel="h3" body="<p>FMLA provides eligible employees up to 12 weeks of unpaid, job-protected leave.</p>">
                <Icon name="family_restroom" title="Family leave" size="size-4" />
              </Card>
              <Card heading="Workers Comp" headingLevel="h3" body="<p>Benefits for employees who are injured or become ill on the job.</p>">
                <Icon name="medical_services" title="Workers comp" size="size-4" />
              </Card>
            </CardGroup>

            <h2 style={{ marginTop: '32px' }}>Frequently Asked Questions</h2>

            <Accordion items={ACCORDION_ITEMS} bordered headingLevel="h3" />

            <h2 style={{ marginTop: '32px' }}>Resources</h2>

            <IconList
              items={ICON_LIST_ITEMS}
              size="lg"
              color="primary"
            />

            <div style={{ marginTop: '32px' }}>
              <Alert
                variant="info"
                slim
                body="Last updated June 2026. Information on this page is for general guidance only and does not constitute legal advice."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
