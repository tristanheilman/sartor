/**
 * Labelled bullet pairs for tuning `DUPLICATE_THRESHOLD`.
 *
 * Every line here is synthetic. None comes from a real person's resume.
 *
 * `same-fact` means a reader would say the two bullets record one accomplishment,
 * so storing the second as a variant of the first is right. `different-fact`
 * means they record separate work, so merging them would lose a bullet.
 *
 * Kinds:
 *   - `rewording`   the same fact in different words
 *   - `elaboration` the same fact with a metric or detail added
 *   - `different`   separate work, often in the same domain
 */

export type PairLabel = 'same-fact' | 'different-fact';
export type PairKind = 'rewording' | 'elaboration' | 'different';

export interface BulletPair {
  a: string;
  b: string;
  label: PairLabel;
  kind: PairKind;
}

const same = (kind: 'rewording' | 'elaboration', a: string, b: string): BulletPair => ({
  a,
  b,
  label: 'same-fact',
  kind,
});
const different = (a: string, b: string): BulletPair => ({ a, b, label: 'different-fact', kind: 'different' });

export const BULLET_PAIRS: BulletPair[] = [
  // --- rewording ---------------------------------------------------------
  same(
    'rewording',
    'Built a FHIR ingestion pipeline for hospital claims data',
    'Developed an ingestion pipeline for hospital claims data using FHIR',
  ),
  same(
    'rewording',
    'Migrated the billing service from a monolith to Kubernetes microservices',
    'Moved the billing service off the monolith onto Kubernetes microservices',
  ),
  same(
    'rewording',
    'Reduced checkout page load time by caching product catalog queries in Redis',
    'Cut checkout page load time by caching product catalog queries with Redis',
  ),
  same(
    'rewording',
    'Designed a REST API for partner inventory synchronization',
    'Created a REST API that synchronizes partner inventory',
  ),
  same(
    'rewording',
    'Mentored junior engineers on Kubernetes deployments and Terraform workflows',
    'Coached junior engineers on Terraform workflows and Kubernetes deployments',
  ),
  same(
    'rewording',
    'Automated nightly regression testing with Playwright and GitHub Actions',
    'Set up automated nightly regression tests using Playwright in GitHub Actions',
  ),
  same(
    'rewording',
    'Implemented OAuth login with Google and Microsoft identity providers',
    'Added OAuth sign-in supporting Google and Microsoft identity providers',
  ),
  same(
    'rewording',
    'Wrote Terraform modules for provisioning staging and production AWS environments',
    'Authored Terraform modules to provision AWS staging and production environments',
  ),
  same(
    'rewording',
    'Rebuilt the mobile onboarding flow in React Native with animated progress indicators',
    'Rebuilt onboarding for the mobile app in React Native, adding animated progress indicators',
  ),
  same(
    'rewording',
    'Led the migration of customer analytics dashboards from Tableau to Metabase',
    'Led migrating customer analytics dashboards from Tableau over to Metabase',
  ),
  same(
    'rewording',
    'Optimized PostgreSQL indexes for slow reporting queries',
    'Tuned PostgreSQL indexes behind slow reporting queries',
  ),
  same(
    'rewording',
    'Introduced code review guidelines and pull request templates across the platform team',
    'Introduced pull request templates and code review guidelines for the platform team',
  ),

  // --- elaboration -------------------------------------------------------
  same(
    'elaboration',
    'Built a FHIR ingestion pipeline',
    'Built a FHIR ingestion pipeline handling 40 million records per day',
  ),
  same(
    'elaboration',
    'Migrated the billing service to Kubernetes',
    'Migrated the billing service to Kubernetes, cutting infrastructure cost by 35%',
  ),
  same(
    'elaboration',
    'Reduced checkout page load time with Redis caching',
    'Reduced checkout page load time from 4.1s to 1.2s with Redis caching',
  ),
  same(
    'elaboration',
    'Designed a REST API for partner inventory synchronization',
    'Designed a REST API for partner inventory synchronization used by 120 retail partners',
  ),
  same(
    'elaboration',
    'Mentored junior engineers on Kubernetes deployments',
    'Mentored four junior engineers on Kubernetes deployments, two of whom were promoted',
  ),
  same(
    'elaboration',
    'Automated regression testing with Playwright',
    'Automated regression testing with Playwright, covering 300 end-to-end scenarios',
  ),
  same(
    'elaboration',
    'Implemented OAuth login for the customer portal',
    'Implemented OAuth login for the customer portal, raising sign-up conversion by 18%',
  ),
  same(
    'elaboration',
    'Wrote Terraform modules for AWS environments',
    'Wrote Terraform modules for AWS environments, shrinking provisioning from two days to 20 minutes',
  ),
  same(
    'elaboration',
    'Optimized PostgreSQL indexes for reporting queries',
    'Optimized PostgreSQL indexes for reporting queries, reducing p95 latency by 70%',
  ),

  // --- different work ----------------------------------------------------
  different(
    'Built a FHIR ingestion pipeline for hospital claims data',
    'Built a FHIR validation service for clinical lab results',
  ),
  different(
    'Migrated the billing service to Kubernetes',
    'Migrated the notification service to serverless functions',
  ),
  different(
    'Reduced checkout page load time by caching product catalog queries in Redis',
    'Reduced mobile app crash rate by fixing memory leaks in the image gallery',
  ),
  different(
    'Designed a REST API for partner inventory synchronization',
    'Designed a GraphQL API for the customer loyalty program',
  ),
  different(
    'Mentored junior engineers on Kubernetes deployments and Terraform workflows',
    'Interviewed and hired six backend engineers for the payments team',
  ),
  different(
    'Automated nightly regression testing with Playwright and GitHub Actions',
    'Wrote Terraform modules to provision AWS staging and production environments',
  ),
  different(
    'Implemented OAuth login with Google and Microsoft identity providers',
    'Implemented role-based access control for the admin dashboard',
  ),
  different(
    'Built a real-time fraud scoring service in Go processing card transactions',
    'Built a batch reconciliation job in Go matching card transactions to bank statements',
  ),
  different(
    'Developed a React dashboard visualizing warehouse throughput',
    'Developed a React component library documented in Storybook',
  ),
  different(
    'Optimized PostgreSQL indexes for slow reporting queries',
    'Optimized Docker image sizes and build caching for CI pipelines',
  ),
  different(
    'Created a Python script that exports invoices to CSV for finance',
    'Created a Python service that scores support tickets by urgency',
  ),
  different(
    'Led the migration of customer analytics dashboards from Tableau to Metabase',
    'Led the migration of the user database from MySQL to PostgreSQL',
  ),
  different(
    'Built a data pipeline in Python using Airflow for marketing attribution',
    'Built a data pipeline in Python using Airflow for payroll reporting',
  ),
  different(
    'Developed a Spark job in Scala aggregating clickstream events for recommendations',
    'Developed a Spark job in Scala aggregating billing events for finance',
  ),
  different(
    'Wrote unit tests in Jest for the checkout form validation',
    'Wrote unit tests in Jest for the profile settings page',
  ),
  different(
    'Presented quarterly engineering roadmap updates to executive stakeholders',
    'Presented a conference talk on observability with OpenTelemetry',
  ),
];
