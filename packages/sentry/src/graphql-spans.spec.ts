import { graphqlClientIntegration } from '@sentry/browser';
import * as Sentry from '@sentry/react';
import sentryTestkit from 'sentry-testkit';
import waitForExpect from 'wait-for-expect';
import { graphqlSpanAttributesIntegration } from './sentry';

const { testkit, sentryTransport } = sentryTestkit();

const DUMMY_DSN = 'https://acacaeaccacacacabcaacdacdacadaca@sentry.io/000001';
const GRAPHQL_URL = 'https://mc-api.example.com/graphql';
type TSpan = { data: Record<string, unknown> };

describe('GraphQL spans', () => {
  const originalFetch = window.fetch;

  beforeAll(() => {
    // jsdom has no Performance Timeline; the tracing integration reads it.
    window.performance.getEntriesByType = jest.fn(() => []);
    // The SDK wraps `window.fetch` during init, so stub it first.
    window.fetch = jest.fn(async () => new Response('{}', { status: 200 }));
    Sentry.init({
      dsn: DUMMY_DSN,
      release: 'test',
      transport: sentryTransport,
      tracesSampleRate: 1,
      integrations: [
        // Provides the `http.client` fetch spans, as in `boot()`.
        Sentry.browserTracingIntegration({
          instrumentPageLoad: false,
          instrumentNavigation: false,
        }),
        graphqlClientIntegration({ endpoints: [/\/graphql$/] }),
        graphqlSpanAttributesIntegration(),
      ],
    });
  });

  beforeEach(() => {
    testkit.reset();
  });

  afterAll(() => {
    window.fetch = originalFetch;
  });

  it('names the http.client span after the GraphQL operation', async () => {
    await Sentry.startSpan({ name: 'test-transaction', op: 'test' }, () =>
      window.fetch(GRAPHQL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: 'query FetchProject { project { key } }',
          operationName: 'FetchProject',
        }),
      })
    );

    await waitForExpect(() => expect(testkit.transactions()).toHaveLength(1));
    const spans = testkit.transactions()[0].spans ?? [];
    expect(spans.map((span) => span.description)).toEqual([
      'POST https://mc-api.example.com/graphql (query FetchProject)',
    ]);
  });

  it('leaves non-GraphQL requests without GraphQL attributes', async () => {
    await Sentry.startSpan({ name: 'test-transaction', op: 'test' }, () =>
      window.fetch('https://mc-api.example.com/rest/status', {
        method: 'POST',
        headers: { 'X-Graphql-Target': 'mc' },
        body: JSON.stringify({ operationName: 'NotGraphql' }),
      })
    );

    await waitForExpect(() => expect(testkit.transactions()).toHaveLength(1));
    const [span] = testkit.transactions()[0].spans as unknown as TSpan[];
    expect(span.data).not.toHaveProperty('graphql.operation.name');
    expect(span.data).not.toHaveProperty('graphql.target');
  });

  it('sets operation, type, target and application attributes on the span', async () => {
    // @ts-expect-error: only the fields the integration reads.
    window.app = { applicationName: 'test-app' };
    await Sentry.startSpan({ name: 'test-transaction', op: 'test' }, () =>
      window.fetch(GRAPHQL_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Graphql-Target': 'mc',
        },
        body: JSON.stringify({
          query: 'query FetchProject { project { key } }',
          operationName: 'FetchProject',
        }),
      })
    );

    await waitForExpect(() => expect(testkit.transactions()).toHaveLength(1));
    const [span] = testkit.transactions()[0].spans as unknown as TSpan[];
    expect(span.data).toEqual(
      expect.objectContaining({
        'graphql.operation.name': 'FetchProject',
        'graphql.operation.type': 'query',
        'graphql.target': 'mc',
        'mc.application.name': 'test-app',
      })
    );
  });
});
