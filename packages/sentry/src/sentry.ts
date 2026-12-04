import type {
  Breadcrumb,
  Client,
  Extra,
  Extras,
  Event,
  ErrorEvent as SentryErrorEvent,
  TransactionEvent,
} from '@sentry/core';
import * as Sentry from '@sentry/react';
// eslint-disable-next-line import/order
import {
  globalHandlersIntegration,
  graphqlClientIntegration,
} from '@sentry/browser'; // Must import after `@sentry/react`
import history from '@commercetools-frontend/browser-history';
import type { ApplicationWindow } from '@commercetools-frontend/constants';
import { addPerformanceMeasurementsToTransaction } from './report-performance-marks';

declare let window: ApplicationWindow;

type ReportableEvent = ErrorEvent | PromiseRejectionEvent;
type Reportable = Error | ReportableEvent | string;

const makeErrorToCapture = (error: Error | ReportableEvent) => {
  if (error instanceof Error) return error;
  if (error instanceof ErrorEvent) return new Error(error.message);
  return new Error(
    JSON.stringify(error.reason || 'Unhandled rejection without a reason')
  );
};

const sendErrorToSentry = (error: Reportable) => {
  if (typeof error === 'string') return Sentry.captureMessage(error);
  const errorToCapture = makeErrorToCapture(error);
  return Sentry.captureException(errorToCapture);
};

type TReplacements = {
  [name: string]: string;
};
type TSource = {
  [name: string]: unknown;
};

const replaceEventValues = (
  source: TSource,
  replacements: TReplacements
): Event => {
  const replaceEventValue = (prop: string) => {
    source[prop] = replacements[prop];
  };

  for (const prop in source) {
    if (Object.prototype.hasOwnProperty.call(source, prop)) {
      const hasPropReplacement = Object.keys(replacements).includes(prop);

      switch (typeof source[prop]) {
        case 'string':
          if (hasPropReplacement) {
            replaceEventValue(prop);
          }

          break;
        case 'object':
          if (hasPropReplacement) {
            replaceEventValue(prop);
          } else {
            replaceEventValues(source[prop] as TSource, replacements);
          }

          break;
      }
    }
  }

  return source;
};

export const redactUnsafeEventFields = (event: Event) => {
  return replaceEventValues(event as TSource, {
    firstName: '[Redacted]',
    lastName: '[Redacted]',
    email: '[Redacted]',
  });
};

// The v8 SDK sent no IP itself; Sentry inferred it server-side (it feeds the
// geography shown on events). v10 tells Sentry `infer_ip: 'never'` unless
// `sendDefaultPii` is set, which would also send cookies, headers and bodies.
// So we opt into the inference on its own, as the SDK does for `userInfo`.
const AUTO_IP_ADDRESS = '{{auto}}';

// `graphqlClientIntegration` attaches the query text to breadcrumbs and spans
// by default, even without `sendDefaultPii`. A query with an inline literal
// could carry personal data, so we keep the operation name and drop the text.
const GRAPHQL_DOCUMENT = 'graphql.document';

const omitGraphqlDocument = <T extends Record<string, unknown> | undefined>(
  data: T
): T => {
  if (!data || !(GRAPHQL_DOCUMENT in data)) return data;
  const { [GRAPHQL_DOCUMENT]: _document, ...rest } = data;
  return rest as T;
};

const GRAPHQL_OPERATION_NAME = 'graphql.operation.name';
const GRAPHQL_OPERATION_TYPE = 'graphql.operation.type';
const GRAPHQL_TARGET = 'graphql.target';
const MC_APPLICATION_NAME = 'mc.application.name';
const GRAPHQL_PATH_REGEX = /\/graphql$/;

// Adds bounded identifiers to GraphQL `http.client` spans so they can be
// grouped by operation, target and application. Only the operation name, its
// type and the target header are read; the query text and variables are not.
export const graphqlSpanAttributesIntegration = () => ({
  name: 'GraphQLSpanAttributes',
  setup(client: Client) {
    client.on('beforeOutgoingRequestSpan', (span, hint) => {
      const { input } = hint as { input?: unknown[] };
      const url = typeof input?.[0] === 'string' ? input[0] : undefined;
      if (
        !url ||
        !GRAPHQL_PATH_REGEX.test(new URL(url, window.location.href).pathname)
      ) {
        return;
      }
      const init = (input?.[1] ?? {}) as RequestInit;
      if (typeof init.body !== 'string') return;
      let body: { operationName?: unknown; query?: unknown };
      try {
        body = JSON.parse(init.body);
      } catch {
        return;
      }
      const operationName =
        typeof body.operationName === 'string' ? body.operationName : undefined;
      const operationType =
        typeof body.query === 'string'
          ? body.query
              .trimStart()
              .match(/^(query|mutation|subscription)\b/)?.[1]
          : undefined;
      const headers = new Headers(init.headers);
      const target = headers.get('X-Graphql-Target') ?? undefined;
      const applicationName = window.app?.applicationName;

      span.setAttributes({
        ...(operationName && { [GRAPHQL_OPERATION_NAME]: operationName }),
        ...(operationType && { [GRAPHQL_OPERATION_TYPE]: operationType }),
        ...(target && { [GRAPHQL_TARGET]: target }),
        ...(applicationName && { [MC_APPLICATION_NAME]: applicationName }),
      });
    });
  },
});

const removeGraphqlDocumentFromBreadcrumb = (breadcrumb: Breadcrumb) =>
  breadcrumb.data
    ? { ...breadcrumb, data: omitGraphqlDocument(breadcrumb.data) }
    : breadcrumb;

const removeGraphqlDocumentFromTransaction = (event: TransactionEvent) => {
  const trace = event.contexts?.trace;
  return {
    ...event,
    contexts: trace
      ? {
          ...event.contexts,
          trace: { ...trace, data: omitGraphqlDocument(trace.data) },
        }
      : event.contexts,
    spans: event.spans?.map((span) => ({
      ...span,
      data: omitGraphqlDocument(span.data),
    })),
  };
};

export const boot = () => {
  if (window.app.trackingSentry && window.app.trackingSentry !== 'null') {
    Sentry.init({
      dsn: window.app.trackingSentry,
      release: window.app.revision,
      environment: `${window.app.env}-${window.app.location}`,
      // In order to reduce the noise in sentry we only track errors that come
      // from our code and ignore errors that come from other services
      // https://blog.sentry.io/2017/03/27/tips-for-reducing-javascript-error-noise.html
      allowUrls: [window.app.cdnUrl, window.app.frontendHost],
      // suppress any resize observer errors, see
      // https://github.com/vercel/next.js/discussions/51551
      ignoreErrors: [
        /ResizeObserver loop (limit exceeded|completed with undelivered notifications)/i,
      ],
      integrations: [
        globalHandlersIntegration({
          onunhandledrejection: false,
          onerror: false,
        }),
        Sentry.reactRouterV5BrowserTracingIntegration({
          history,
        }),
        // Names GraphQL `http.client` spans after the operation instead of
        // `POST https://mc-api.../graphql`.
        graphqlClientIntegration({ endpoints: [/\/graphql$/] }),
        graphqlSpanAttributesIntegration(),
      ],
      // Sending 5% of transactions. We can adjust that as we see a need to.
      // Generally we need to find a balance between performance and data volume.
      // If we need more flexible and dynamic way of gathering important samples,
      // we can implement the `tracesSampler` function.
      // https://docs.sentry.io/platforms/javascript/guides/react/configuration/sampling/#sampling-transaction-events
      tracesSampleRate: 0.05,
      // v8 requires the hint parameter which provides additional error context.
      // We only redact PII from event fields, so hint is unused for now.
      beforeSend(event, _hint) {
        return redactUnsafeEventFields(event) as SentryErrorEvent;
      },
      beforeBreadcrumb: removeGraphqlDocumentFromBreadcrumb,
      beforeSendTransaction: (event) =>
        removeGraphqlDocumentFromTransaction(
          addPerformanceMeasurementsToTransaction(event)
        ),
      _metadata: { sdk: { settings: { infer_ip: 'auto' } } },
    });
    Sentry.getClient()?.on('beforeSendSession', (session) => {
      if ('aggregates' in session) {
        session.attrs = { ip_address: AUTO_IP_ADDRESS, ...session.attrs };
      } else if (session.ipAddress === undefined) {
        session.ipAddress = AUTO_IP_ADDRESS;
      }
    });
    const sentryScope = Sentry.getCurrentScope();
    sentryScope.setTag('role', 'frontend');
    sentryScope.setTag('applicationName', window.app.applicationName);
    sentryScope.setTag(
      'service',
      `merchant-center-frontend-${window.app.applicationName}`
    );
  }
};

const isExtraAsObject = (
  extrasOrExtra: Extra | Extras
): extrasOrExtra is Extras => typeof extrasOrExtra === 'object';

export const reportErrorToSentry = (
  error: Reportable,
  extraInfo?: { extra?: Extra | Extras },
  getIsEnabled?: () => boolean
): string | undefined => {
  const isEnabled = getIsEnabled
    ? getIsEnabled()
    : Boolean(window.app.trackingSentry);

  if (typeof error === 'string' && !isEnabled) {
    console.warn(
      '[SENTRY]: You called "reportErrorToSentry" with a string argument. ' +
        '"Error" objects should be preferred so that a stack-trace can be made available in Sentry. ' +
        'See: https://docs.sentry.io/clients/javascript/usage/#try-catch'
    );
  }

  if (isEnabled) {
    if (extraInfo?.extra) {
      if (isExtraAsObject(extraInfo.extra)) {
        // See https://docs.sentry.io/platforms/javascript/react/
        Sentry.setExtras(extraInfo.extra);
      } else {
        Sentry.setExtra('extra', extraInfo.extra);
      }
    } else if (error instanceof ErrorEvent) {
      Sentry.setExtras({
        filename: error.filename,
        lineno: error.lineno,
        colno: error.colno,
        error: error.error,
      });
    }
    // Generate a unique ID referring to the last generated Sentry error
    const errorId = sendErrorToSentry(error);

    // The error stack should be available in Sentry, so there is no
    // need to print it in the console as well.
    // We just notify that an error occurred and provide the error ID.
    console.error(`[SENTRY]: An error occurred (ID: ${errorId}).`);
    return errorId;
  }

  console.error('[SENTRY]:', error);
  return undefined;
};
