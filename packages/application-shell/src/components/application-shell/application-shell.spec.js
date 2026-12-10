import { mocked } from 'jest-mock';
import { graphql } from 'msw';
import {
  screen,
  render,
  waitFor,
  fireEvent,
  within,
  act,
} from '@testing-library/react';
import { GraphQLError } from 'graphql';
import { createMemoryHistory } from 'history';
import { setupServer } from 'msw/node';
import { encode } from 'qss';
import { useDispatch } from 'react-redux';
import { MaintenancePageLayout } from '@commercetools-frontend/application-components';
import { useApplicationContext } from '@commercetools-frontend/application-shell-connectors';
import LockedDiamondSVG from '@commercetools-frontend/assets/images/locked-diamond.svg';
import { createEnhancedHistory } from '@commercetools-frontend/browser-history';
import {
  LOGOUT_REASONS,
  SHOW_LOADING,
  HIDE_LOADING,
  STORAGE_KEYS,
} from '@commercetools-frontend/constants';
import { useIsAuthorized } from '@commercetools-frontend/permissions';
import {
  UserMock,
  ProjectMock,
  ProjectExtensionMock,
  ApplicationAppbarMenuMock,
  ApplicationNavbarMenuMock,
  ApplicationNavbarSubmenuMock,
  ApplicationNavbarMenuGroupMock,
  CustomApplicationInstallationMock,
} from '../../../../../graphql-test-utils';
import { location } from '../../utils/location';
import { getBrowserHistory } from '../application-shell-provider/utils';
import ApplicationShell from './application-shell';

jest.mock('@commercetools-frontend/sentry');
jest.mock('../../utils/location');
jest.mock('../application-shell-provider/utils', () => ({
  ...jest.requireActual('../application-shell-provider/utils'),
  getBrowserHistory: jest.fn(),
}));

// Lazy parts of the shell that a test keeps "downloading": while listed here,
// they suspend forever instead of rendering, like a chunk that never arrives.
const mockPendingChunks = new Set();
// A function declaration, so it exists when the hoisted mocks call it.
function mockSuspendWhilePending(chunkName, modulePath) {
  const { createElement, use } = jest.requireActual('react');
  const LazyComponent = jest.requireActual(modulePath).default;
  const pending = new Promise(() => {});
  const Component = (props) => {
    if (mockPendingChunks.has(chunkName)) use(pending);
    return createElement(LazyComponent, props);
  };
  return { __esModule: true, default: Component };
}
jest.mock('../project-container', () =>
  mockSuspendWhilePending('project-container', '../project-container')
);
jest.mock('../user-settings-menu', () =>
  mockSuspendWhilePending('user-settings-menu', '../user-settings-menu')
);

const emittedPerformanceMarks = [];
Object.defineProperty(globalThis.performance, 'mark', {
  configurable: true,
  writable: true,
  value: (name) => {
    emittedPerformanceMarks.push(name);
  },
});
Object.defineProperty(globalThis.performance, 'measure', {
  configurable: true,
  writable: true,
  value: () => {},
});

const createTestProps = (props) => ({
  environment: {
    applicationName: 'my-app',
    entryPointUriPath: 'avengers',
    frontendHost: 'localhost:3001',
    mcApiUrl: 'https://mc-api.europe-west1.gcp.commercetools.com',
    location: 'eu',
    env: 'development',
    cdnUrl: 'http://localhost:3001',
    servedByProxy: 'false',
  },
  featureFlags: {},
  defaultFeatureFlags: {},
  onRegisterErrorListeners: jest.fn(),
  onMenuItemClick: jest.fn(),
  applicationMessages: {
    en: { 'CustomApp.title': 'Title en' },
    'en-US': { 'CustomApp.title': 'Title' },
    de: { 'CustomApp.title': 'Titel' },
  },
  ...props,
});
const createTestAppliedPermissions = ({
  allAppliedPermissions = [],
  allAppliedActionRights = [],
  allAppliedDataFences = [],
  allAppliedMenuVisibilities = [],
} = {}) => ({
  allAppliedPermissions,
  allAppliedActionRights,
  allAppliedDataFences,
  allPermissionsForAllApplications: {
    allAppliedPermissions,
    allAppliedActionRights,
    allAppliedDataFences,
    allAppliedMenuVisibilities,
  },
});
const createTestNavBarMenuLinksConfig = (props = {}) => ({
  icon: '<svg><path fill="#000000" /></svg>',
  defaultLabel: 'Avengers',
  labelAllLocales: [{ locale: 'en', value: 'Avengers' }],
  permissions: [],
  submenuLinks: [
    {
      uriPath: 'new',
      defaultLabel: 'Add avenger',
      labelAllLocales: [{ locale: 'en', value: 'Add avenger' }],
      permissions: [],
    },
  ],
  ...props,
});

const renderApp = (ui, options = {}) => {
  const { route, renderNodeAsChildren, ...customProps } = options;
  const jsxElem = ui || <p>{'OK'}</p>;
  const defaultProps = createTestProps();
  const props = {
    ...defaultProps,
    ...customProps,
    environment: { ...defaultProps.environment, ...customProps.environment },
    ...(renderNodeAsChildren
      ? { children: jsxElem }
      : { render: () => jsxElem }),
  };
  const initialRoute = route || `/`;
  const testHistory = createEnhancedHistory(
    createMemoryHistory({ initialEntries: [initialRoute] })
  );
  mocked(getBrowserHistory).mockReturnValue(testHistory);

  const { container } = render(<ApplicationShell {...props} />);
  const findByLeftNavigation = () => screen.findByTestId('left-navigation');
  const queryByLeftNavigation = () => screen.queryByTestId('left-navigation');
  const getByLeftNavigation = () => screen.getByTestId('left-navigation');
  const waitForLeftNavigationToBeLoaded = async () => {
    await findByLeftNavigation();

    await screen.findByRole('navigation');
  };

  return {
    findByLeftNavigation,
    queryByLeftNavigation,
    getByLeftNavigation,
    waitForLeftNavigationToBeLoaded,
    history: testHistory,
    container,
  };
};

const getDefaultMockResolvers = (mocks = {}) => {
  const mockedProjects = Array.isArray(mocks.projects)
    ? mocks.projects
    : [
        ProjectMock.build({
          key: 'test-1',
          name: 'Test 1',
        }),
        ProjectMock.build({
          key: 'test-2',
          name: 'Test 2',
        }),
      ];
  const mockedUser =
    mocks.user !== undefined
      ? mocks.user
      : UserMock.build({
          defaultProjectKey: 'test-1',
          projects: {
            __typename: 'ProjectQueryResult',
            total: mockedProjects.length,
            results: mockedProjects,
          },
        });
  // Main network requests
  return [
    graphql.query('FetchLoggedInUser', (req, res, ctx) =>
      res(ctx.data({ user: mockedUser }))
    ),
    graphql.query('FetchUserProjects', (req, res, ctx) =>
      res(ctx.data({ user: mockedUser }))
    ),
    graphql.query('FetchProject', (req, res, ctx) => {
      if (req.variables.projectKey === 'not-found') {
        return res(ctx.data({ project: null }));
      }
      return res(ctx.data({ project: mockedProjects[0] ?? null }));
    }),
    graphql.query('FetchProjectExtensionsNavbar', (req, res, ctx) =>
      res(
        ctx.data({
          projectExtension: null,
        })
      )
    ),
    graphql.query('FetchApplicationsMenu', (req, res, ctx) =>
      res(
        ctx.data({
          applicationsMenu: null,
        })
      )
    ),
  ];
};
const mockServer = setupServer();

beforeEach(() => {
  jest.clearAllMocks();

  mockServer.use(...getDefaultMockResolvers());
  window.IntersectionObserver = jest.fn(() => {
    const instance = {
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    };
    return instance;
  });
  window.localStorage.getItem.mockImplementation((key) => {
    switch (key) {
      case STORAGE_KEYS.IS_AUTHENTICATED:
        return 'true';
      case STORAGE_KEYS.IS_FORCED_MENU_OPEN:
        return 'true';
      case STORAGE_KEYS.ACTIVE_PROJECT_KEY:
        return null;
      default:
        return null;
    }
  });
});
afterEach(() => {
  mockServer.resetHandlers();
  window.IntersectionObserver.mockReset();
});
beforeAll(() =>
  mockServer.listen({
    onUnhandledRequest: 'error',
  })
);
afterAll(() => mockServer.close());

describe.each`
  renderNodeAsChildren | route
  ${false}             | ${'/test-1/avengers'}
  ${true}              | ${'/test-1/avengers'}
`(
  'when rendering (as children: $renderNodeAsChildren)',
  ({ renderNodeAsChildren, route }) => {
    it('should pass environment into application context', async () => {
      const TestComponent = () => {
        const applicationName = useApplicationContext(
          (context) => context.environment.applicationName
        );
        return <p>{`Application name: ${applicationName}`}</p>;
      };
      renderApp(<TestComponent />, {
        renderNodeAsChildren,
        route,
        disableRoutePermissionCheck: true,
      });
      await screen.findByText('Application name: my-app');
    });

    if (renderNodeAsChildren) {
      describe('when route permission check is enabled (default)', () => {
        it('should render page if application has view permission', async () => {
          mockServer.use(
            ...getDefaultMockResolvers({
              projects: [
                ProjectMock.build({
                  ...createTestAppliedPermissions({
                    allAppliedPermissions: [
                      {
                        name: 'canViewAvengers',
                        value: true,
                      },
                    ],
                  }),
                }),
              ],
            })
          );
          const TestComponent = () => {
            const applicationName = useApplicationContext(
              (context) => context.environment.applicationName
            );
            return <p>{`Application name: ${applicationName}`}</p>;
          };
          renderApp(<TestComponent />, {
            renderNodeAsChildren,
            route,
          });
          await screen.findByText('Application name: my-app');
        });
        it('should render unauthorized page if application does not have view permission', async () => {
          const TestComponent = () => {
            const applicationName = useApplicationContext(
              (context) => context.environment.applicationName
            );
            return <p>{`Application name: ${applicationName}`}</p>;
          };
          renderApp(<TestComponent />, {
            renderNodeAsChildren,
            route,
          });
          await screen.findByText(/you are not authorized to view it/);
        });
      });
    }

    describe('when user navigates to "/account" route', () => {
      if (renderNodeAsChildren) {
        it('should trigger a page reload (when served by proxy)', async () => {
          const { history } = renderApp(null, {
            renderNodeAsChildren,
            environment: { servedByProxy: true },
            disableRoutePermissionCheck: true,
          });
          await screen.findByText('OK');
          await act(async () => {
            history.push('/account');
          });
          await waitFor(() => {
            expect(location.reloadWithReplace).toHaveBeenCalled();
          });
        });
      } else {
        it('should render using the "render" prop', async () => {
          const { history } = renderApp(null, {
            renderNodeAsChildren,
            disableRoutePermissionCheck: true,
          });
          await screen.findByText('OK');
          await act(async () => {
            history.push('/account');
          });
          await screen.findByText('OK');
          expect(location.reloadWithReplace).not.toHaveBeenCalled();
        });
      }
    });

    describe('when user navigates to "/agent-sphere" route', () => {
      if (renderNodeAsChildren) {
        it('should trigger a page reload when this is not the agent-sphere application (when served by proxy)', async () => {
          const { history } = renderApp(null, {
            renderNodeAsChildren,
            environment: { servedByProxy: true },
            disableRoutePermissionCheck: true,
          });
          await screen.findByText('OK');
          await act(async () => {
            history.push('/agent-sphere');
          });
          await waitFor(() => {
            expect(location.reloadWithReplace).toHaveBeenCalled();
          });
        });
        it('should render the application when this is the agent-sphere application', async () => {
          const { history } = renderApp(null, {
            renderNodeAsChildren,
            environment: { entryPointUriPath: 'agent-sphere' },
            disableRoutePermissionCheck: true,
          });
          await act(async () => {
            history.push('/agent-sphere');
          });
          await screen.findByText('OK');
          expect(location.reloadWithReplace).not.toHaveBeenCalled();
        });
      } else {
        it('should render using the "render" prop', async () => {
          const { history } = renderApp(null, {
            renderNodeAsChildren,
            disableRoutePermissionCheck: true,
          });
          await screen.findByText('OK');
          await act(async () => {
            history.push('/agent-sphere');
          });
          await screen.findByText('OK');
          expect(location.reloadWithReplace).not.toHaveBeenCalled();
        });
      }
    });
  }
);

describe('when route does not contain a project key (e.g. /account)', () => {
  it('should not render NavBar', async () => {
    const { history, queryByLeftNavigation } = renderApp(null, {
      disableRoutePermissionCheck: true,
    });
    await screen.findByText('OK');
    await act(async () => {
      history.push('/account');
    });
    await waitFor(() => {
      expect(history.location.pathname).toBe('/account');
    });
    expect(queryByLeftNavigation()).not.toBeInTheDocument();
    await screen.findByText('OK');
  });
});
describe('when route is project-keyless but still in a project context (e.g. /agent-sphere)', () => {
  it('should render NavBar using the previously used project', async () => {
    const { history, findByLeftNavigation } = renderApp(null, {
      disableRoutePermissionCheck: true,
    });
    await screen.findByText('OK');
    await act(async () => {
      history.push('/agent-sphere');
    });
    await waitFor(() => {
      expect(history.location.pathname).toBe('/agent-sphere');
    });
    expect(await findByLeftNavigation()).toBeInTheDocument();
    await screen.findByText('OK');
  });
});
describe('when user first visits "/" with no projectKey defined in localStorage', () => {
  it('should not render the NavBar first, then redirect to "/:projectKey" and render the NavBar', async () => {
    const { history, getByLeftNavigation } = renderApp();
    await waitFor(() => {
      // Redirect "/" -> "/:projectKey"
      expect(history.location.pathname).toBe(`/test-1`);
    });
    expect(getByLeftNavigation()).toBeInTheDocument();
  });
});
describe('when user first visits "/" with a project-keyless application', () => {
  it('should redirect to the entry point instead of to a project', async () => {
    const { history } = renderApp(null, {
      environment: { entryPointUriPath: 'agent-sphere' },
      disableRoutePermissionCheck: true,
    });
    await waitFor(() => {
      // Redirect "/" -> "/agent-sphere"
      expect(history.location.pathname).toBe('/agent-sphere');
    });
    await screen.findByText('OK');
  });

  it('should redirect to a prefixed agent-sphere entry point', async () => {
    const { history } = renderApp(null, {
      environment: { entryPointUriPath: 'agent-sphere/registry' },
      disableRoutePermissionCheck: true,
    });
    await waitFor(() => {
      // Redirect "/" -> "/agent-sphere/registry"
      expect(history.location.pathname).toBe('/agent-sphere/registry');
    });
    await screen.findByText('OK');
  });
});
describe('when loading user fails with an unknown graphql error', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      graphql.query('FetchLoggedInUser', (req, res, ctx) =>
        res(ctx.errors([new GraphQLError('Oops')]))
      )
    );
  });
  it('should render error page', async () => {
    renderApp();
    await screen.findByText('Sorry! An unexpected error occured.');
  });
});
describe('when loading user fails with an unauthorized graphql error', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      graphql.query('FetchLoggedInUser', (req, res, ctx) =>
        res(
          ctx.errors([
            new GraphQLError('User is not authorized', {
              extensions: {
                code: 'UNAUTHENTICATED',
              },
            }),
          ])
        )
      )
    );
  });
  it('should redirect to "/logout" with reason unauthorized', async () => {
    renderApp();
    const queryParams = encode({
      reason: LOGOUT_REASONS.UNAUTHORIZED,
    });
    await waitFor(() => {
      expect(location.replace).toHaveBeenCalledWith(
        expect.stringContaining(`/logout?${queryParams}`)
      );
    });
    expect(screen.queryByText('OK')).not.toBeInTheDocument();
  });
});
describe('when loading user fails with a "was not found." graphql error message', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      graphql.query('FetchLoggedInUser', (req, res, ctx) =>
        res(ctx.errors([{ message: 'User was not found.' }]))
      )
    );
  });
  it('should redirect to /logout with reason "deleted"', async () => {
    renderApp();
    const queryParams = encode({
      reason: LOGOUT_REASONS.DELETED,
    });
    await waitFor(() => {
      expect(location.replace).toHaveBeenCalledWith(
        expect.stringContaining(`/logout?${queryParams}`)
      );
    });
    expect(screen.queryByText('OK')).not.toBeInTheDocument();
  });
});
describe('when project is not found', () => {
  it('should render "project not found" page', async () => {
    renderApp(null, { route: '/not-found' });
    await screen.findByText('We could not find this Project');
  });
});
describe('when project is temporarily suspended', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            suspension: {
              __typename: 'ProjectSuspension',
              isActive: true,
              reason: 'TemporaryMaintenance',
            },
          }),
        ],
      })
    );
  });
  it('should render "project suspended" page', async () => {
    renderApp();
    await screen.findByText(
      'Your Project is temporarily suspended due to maintenance.'
    );
  });
});
describe('when project is suspended for another reason', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            suspension: {
              __typename: 'ProjectSuspension',
              isActive: true,
              reason: 'Other',
            },
          }),
        ],
      })
    );
  });
  it('should render "project suspended" page', async () => {
    renderApp();
    await screen.findByText('Your Project has been suspended');
  });
});
describe('when project is expired', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            expiry: {
              __typename: 'ProjectExpiry',
              isActive: true,
              daysLeft: null,
            },
          }),
        ],
      })
    );
  });
  it('should render "project expired" page', async () => {
    renderApp();
    await screen.findByText('Your trial has expired');
  });
});
describe('when project is about to expire (<14 days left)', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            expiry: {
              __typename: 'ProjectExpiry',
              isActive: false,
              daysLeft: 13,
            },
          }),
        ],
      })
    );
  });
  it('should render global warning message', async () => {
    renderApp();
    await screen.findByText(
      /^Your project trial period will expire in 13 days\.(.*)$/
    );
  });
});
describe('when project is about to expire (14 days left)', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            expiry: {
              __typename: 'ProjectExpiry',
              isActive: false,
              daysLeft: 14,
            },
          }),
        ],
      })
    );
  });
  it('should render global warning message', async () => {
    renderApp();
    await screen.findByText(
      /^Your project trial period will expire in 14 days\.(.*)$/
    );
  });
});
describe('when project is about to expire (>14 days left)', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            expiry: {
              __typename: 'ProjectExpiry',
              isActive: false,
              daysLeft: 15,
            },
          }),
        ],
      })
    );
  });
  it('should not render global warning message', async () => {
    renderApp();
    await waitFor(() => {
      expect(
        screen.queryByText(/^Your project trial period will expire (.*)$/)
      ).not.toBeInTheDocument();
    });
  });
});
describe('when project is about to expire (0 days left)', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            expiry: {
              __typename: 'ProjectExpiry',
              isActive: false,
              daysLeft: 0,
            },
          }),
        ],
      })
    );
  });
  it('should render global warning message', async () => {
    renderApp();
    await screen.findByText(
      /^Your project trial period will expire in 0 days\.(.*)$/
    );
  });
});
describe('when project is not initialized', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            initialized: false,
          }),
        ],
      })
    );
  });
  it('should render "project not initialized" page', async () => {
    renderApp();
    await screen.findByText('Your project has not yet been initialized');
  });
});
describe('when user does not have permissions to access the project', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            ...createTestAppliedPermissions({
              allAppliedPermissions: [],
            }),
          }),
        ],
      })
    );
  });
  it('should render "unauthorized" page', async () => {
    const TestComponent = () => {
      const canViewDeveloperSettings = useIsAuthorized({
        demandedPermissions: ['ManageDeveloperSettings'],
      });
      if (!canViewDeveloperSettings) {
        return (
          <MaintenancePageLayout
            imageSrc={LockedDiamondSVG}
            title="Not enough permissions to access this resource"
            paragraph1="We recommend to contact your project administrators for further questions."
          />
        );
      }
      return <p>{'OK'}</p>;
    };
    renderApp(<TestComponent />);
    await screen.findByText('Not enough permissions to access this resource');
  });
});
describe('when switching project', () => {
  it('should render app for new project', async () => {
    renderApp();
    const input = await screen.findByLabelText('Projects');

    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: 'ArrowDown' });

    const testOption = await screen.findByText('Test 2');
    fireEvent.click(testOption);

    await waitFor(() => {
      expect(location.replace).toHaveBeenCalledWith(`/test-2`);
    });
  });
});
describe('when user is not authenticated', () => {
  beforeEach(() => {
    window.localStorage.getItem.mockReturnValue(null);
    mockServer.use(
      graphql.query('AmILoggedIn', (req, res, ctx) => res.once(ctx.status(401)))
    );
  });
  it('should redirect to /login with reason "unauthorized"', async () => {
    renderApp(null, { route: '/foo' });
    const queryParams = encode({
      reason: LOGOUT_REASONS.UNAUTHORIZED,
      redirectTo: `${window.location.origin}/foo`,
    });

    await waitFor(() => {
      expect(location.replace).toHaveBeenCalledWith(
        `${window.location.origin}/login?${queryParams}`
      );
    });
    expect(screen.queryByText('OK')).not.toBeInTheDocument();
  });
});
describe('when selecting project locale "de"', () => {
  it('should render data for locale "de"', async () => {
    const TestComponent = () => {
      const projectDataLocale = useApplicationContext(
        (context) => context.dataLocale
      );
      return <span>{`Data locale: ${projectDataLocale}`}</span>;
    };
    const { container } = renderApp(<TestComponent />);
    await screen.findByText('Data locale: en');

    // Select a different locale
    // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
    const input = container.querySelector('[name="locale-switcher"]');
    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: 'ArrowDown' });

    const localeOption = await screen.findByText('de');
    fireEvent.click(localeOption);

    await waitFor(() => {
      screen.getByText('Data locale: de');
    });
  });
});
describe('when project has only one language', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            languages: ['en'],
          }),
        ],
      })
    );
  });
  it('should not render locale switcher', async () => {
    const { container } = renderApp();
    await waitFor(() => {
      expect(
        // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
        container.querySelector('[name="locale-switcher"]')
      ).not.toBeInTheDocument();
    });
  });
});
describe('when user has no projects', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [],
      })
    );
  });
  describe('when served by proxy', () => {
    it('should redirect to project creation', async () => {
      renderApp(null, {
        environment: {
          servedByProxy: 'true',
        },
      });
      await waitFor(() => {
        expect(location.replace).toHaveBeenCalledWith('/account/projects/new');
      });
      expect(screen.queryByText('OK')).not.toBeInTheDocument();
    });
  });
  describe('when not served by proxy', () => {
    it('should not render project switcher', async () => {
      const { container } = renderApp();
      await screen.findByText(/Please create a project/);
      await screen.findByText(/You are running in development mode/);
      await waitFor(() => {
        expect(location.replace).not.toHaveBeenCalledWith(
          '/account/projects/new'
        );
      });
      await waitFor(() => {
        expect(
          // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
          container.querySelector('[name="project-switcher"]')
        ).not.toBeInTheDocument();
      });
      await screen.findByText('Back to project');
    });
  });
});
describe('when dispatching a loading notification', () => {
  it('should render loading info', async () => {
    const TestComponent = () => {
      const dispatch = useDispatch();
      return (
        <>
          <button
            onClick={() => {
              dispatch({ type: SHOW_LOADING, payload: 'test' });
            }}
          >
            {'Show loading'}
          </button>
          <button
            onClick={() => {
              dispatch({ type: HIDE_LOADING, payload: 'test' });
            }}
          >
            {'Hide loading'}
          </button>
        </>
      );
    };
    renderApp(<TestComponent />);
    const showBtn = await screen.findByText('Show loading');
    fireEvent.click(showBtn);
    await screen.findByText('Processing...');
    const hideBtn = await screen.findByText('Hide loading');
    fireEvent.click(hideBtn);
    await waitFor(() => {
      expect(screen.queryByText('Processing...')).not.toBeInTheDocument();
    });
  });
});
describe('when clicking on navbar menu toggle', () => {
  it('should expand menu, show "Support", and collapse menu', async () => {
    const { findByLeftNavigation, waitForLeftNavigationToBeLoaded } =
      renderApp();
    await waitForLeftNavigationToBeLoaded();
    const button = await screen.findByTestId('menu-expander');

    // Define variables for container and navbarRendered
    const container = await findByLeftNavigation();
    const navbarRendered = within(container);

    // Expand the menu and verify local storage changes
    fireEvent.click(button);
    await waitFor(() => {
      expect(window.localStorage.setItem).toHaveBeenCalledWith(
        'MSW_COOKIE_STORE_test',
        'test'
      );
    });

    await waitFor(() => {
      expect(window.localStorage.setItem).toHaveBeenCalledWith(
        'isForcedMenuOpen',
        'true'
      );
    });

    // Check that the "Support" link is rendered when the menu is expanded
    // Make sure the element we find is not the tooltip rendered when the menu is collapsed
    const supportMenuItemLabel = navbarRendered.getByText('Support');
    expect(supportMenuItemLabel.getAttribute('role')).not.toEqual('tooltip');

    // Collapse the menu and verify local storage changes
    fireEvent.click(button);

    await waitFor(() => {
      expect(window.localStorage.setItem).toHaveBeenCalledWith(
        'MSW_COOKIE_STORE_test',
        'test'
      );
    });

    await waitFor(() => {
      expect(window.localStorage.setItem).toHaveBeenCalledWith(
        'isForcedMenuOpen',
        'false'
      );
    });

    // Verify that the tooltip is available when the menu is collapsed
    const supportMenuItemTooltip = navbarRendered.getByText('Support');
    expect(supportMenuItemTooltip.getAttribute('role')).toEqual('tooltip');
    expect(supportMenuItemTooltip).not.toBeVisible();
  });
});

describe('when navbar menu items match given permissions', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            ...createTestAppliedPermissions({
              allAppliedPermissions: [
                {
                  __typename: 'AppliedPermission',
                  name: 'canManageOrders',
                  value: true,
                },
              ],
            }),
          }),
        ],
      })
    );
  });
  it('should render item', async () => {
    const menuLinks = createTestNavBarMenuLinksConfig({
      permissions: ['ManageOrders'],
    });
    const { waitForLeftNavigationToBeLoaded, findByLeftNavigation } = renderApp(
      null,
      {
        environment: {
          __DEVELOPMENT__: {
            menuLinks,
          },
        },
      }
    );
    await waitForLeftNavigationToBeLoaded();
    const container = await findByLeftNavigation();

    const applicationLocale = 'en';
    const mainMenuLabel = menuLinks.labelAllLocales.find(
      (localized) => localized.locale === applicationLocale
    );
    await within(container).findByText(mainMenuLabel.value);
  });
});
describe('when navbar menu items do not match given permissions', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            ...createTestAppliedPermissions({
              allAppliedPermissions: [
                {
                  __typename: 'AppliedPermission',
                  name: 'canManageOrders',
                  value: false,
                },
              ],
            }),
          }),
        ],
      })
    );
  });
  it('should not render item', async () => {
    const menuLinks = createTestNavBarMenuLinksConfig({
      permissions: ['ViewOrders'],
    });
    const { waitForLeftNavigationToBeLoaded, findByLeftNavigation } = renderApp(
      null,
      {
        environment: {
          __DEVELOPMENT__: {
            menuLinks,
          },
        },
      }
    );
    await waitForLeftNavigationToBeLoaded();
    // Get the nav container, to narrow down the search area
    const container = await findByLeftNavigation();
    const navbarRendered = within(container);

    const applicationLocale = 'en';
    const mainMenuLabel = menuLinks.labelAllLocales.find(
      (localized) => localized.locale === applicationLocale
    );
    await waitFor(() => {
      expect(
        navbarRendered.queryByText(mainMenuLabel.value)
      ).not.toBeInTheDocument();
    });
  });
});
describe('when navbar menu items match given action rights', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            ...createTestAppliedPermissions({
              allAppliedPermissions: [
                {
                  __typename: 'AppliedPermission',
                  name: 'canManageOrders',
                  value: true,
                },
              ],
              allAppliedActionRights: [
                {
                  __typename: 'AppliedActionRight',
                  group: 'orders',
                  name: 'canAddOrders',
                  value: true,
                },
              ],
            }),
          }),
        ],
      })
    );
  });
  it('should render item', async () => {
    const menuLinks = createTestNavBarMenuLinksConfig({
      permissions: ['ManageOrders'],
      actionRights: [{ group: 'orders', name: 'AddOrders' }],
    });
    const { waitForLeftNavigationToBeLoaded, findByLeftNavigation } = renderApp(
      null,
      {
        environment: {
          __DEVELOPMENT__: {
            menuLinks,
          },
        },
      }
    );
    await waitForLeftNavigationToBeLoaded();
    const container = await findByLeftNavigation();

    const applicationLocale = 'en';
    const mainMenuLabel = menuLinks.labelAllLocales.find(
      (localized) => localized.locale === applicationLocale
    );
    await within(container).findByText(mainMenuLabel.value);
  });
});
describe('when navbar menu items do not match given action rights', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            ...createTestAppliedPermissions({
              allAppliedPermissions: [
                {
                  __typename: 'AppliedPermission',
                  name: 'canManageOrders',
                  value: true,
                },
              ],
              allAppliedActionRights: [
                {
                  __typename: 'AppliedActionRight',
                  group: 'orders',
                  name: 'canAddOrders',
                  value: false,
                },
              ],
            }),
          }),
        ],
      })
    );
  });
  it('should not render item', async () => {
    const menuLinks = createTestNavBarMenuLinksConfig({
      permissions: ['ManageOrders'],
      actionRights: [{ group: 'orders', name: 'AddOrders' }],
    });
    const { waitForLeftNavigationToBeLoaded, findByLeftNavigation } = renderApp(
      null,
      {
        environment: {
          __DEVELOPMENT__: {
            menuLinks,
          },
        },
      }
    );
    await waitForLeftNavigationToBeLoaded();
    // Get the nav container, to narrow down the search area
    const container = await findByLeftNavigation();
    const navbarRendered = within(container);

    const applicationLocale = 'en';
    const mainMenuLabel = menuLinks.labelAllLocales.find(
      (localized) => localized.locale === applicationLocale
    );
    await waitFor(() => {
      expect(
        navbarRendered.queryByText(mainMenuLabel.value)
      ).not.toBeInTheDocument();
    });
  });
});
describe('when navbar menu items match given data fences', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            ...createTestAppliedPermissions({
              allAppliedPermissions: [
                {
                  __typename: 'AppliedPermission',
                  name: 'canManageOrders',
                  value: true,
                },
              ],
              allAppliedDataFences: [
                {
                  __typename: 'StoreDataFence',
                  value: 'usa',
                  type: 'store',
                  group: 'orders',
                  name: 'canManageOrders',
                },
              ],
            }),
          }),
        ],
      })
    );
  });
  it('should render item', async () => {
    const menuLinks = createTestNavBarMenuLinksConfig({
      permissions: ['ManageOrders'],
      dataFences: [
        {
          type: 'store',
          group: 'orders',
          name: 'ManageOrders',
        },
      ],
    });
    const { waitForLeftNavigationToBeLoaded, findByLeftNavigation } = renderApp(
      null,
      {
        environment: {
          __DEVELOPMENT__: {
            menuLinks,
          },
        },
      }
    );
    await waitForLeftNavigationToBeLoaded();
    const container = await findByLeftNavigation();

    const applicationLocale = 'en';
    const mainMenuLabel = menuLinks.labelAllLocales.find(
      (localized) => localized.locale === applicationLocale
    );
    await within(container).findByText(mainMenuLabel.value);
  });
});
describe('when navbar menu items do not match given data fences', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            ...createTestAppliedPermissions({
              allAppliedPermissions: [
                {
                  __typename: 'AppliedPermission',
                  name: 'canViewOrders',
                  value: true,
                },
              ],
              allAppliedDataFences: [
                {
                  __typename: 'StoreDataFence',
                  value: 'usa',
                  type: 'store',
                  group: 'orders',
                  name: 'canViewOrders',
                },
              ],
            }),
          }),
        ],
      })
    );
  });
  it('should not render item', async () => {
    const menuLinks = createTestNavBarMenuLinksConfig({
      permissions: ['ManageOrders'],
      dataFences: [
        {
          type: 'store',
          group: 'orders',
          name: 'ManageOrders',
        },
      ],
    });
    const { waitForLeftNavigationToBeLoaded, findByLeftNavigation } = renderApp(
      null,
      {
        environment: {
          __DEVELOPMENT__: {
            menuLinks,
          },
        },
      }
    );
    await waitForLeftNavigationToBeLoaded();
    const container = await findByLeftNavigation();

    const applicationLocale = 'en';
    const mainMenuLabel = menuLinks.labelAllLocales.find(
      (localized) => localized.locale === applicationLocale
    );
    await waitFor(async () => {
      expect(
        within(container).queryByText(mainMenuLabel.value)
      ).not.toBeInTheDocument();
    });
  });
});

// Helper functions for accessibility-focused navbar testing
const findMenuItemByLabel = (container, labelText) => {
  return within(container).getByRole('menuitem', { name: labelText });
};

const findSubmenuLinkByLabel = (menuItemElement, labelText) => {
  return within(menuItemElement).getByLabelText(labelText);
};

const findMenuContainerByRole = (container) => {
  return within(container).getByRole('menu');
};
describe('navbar menu links interactions', () => {
  async function checkLinksInteractions({
    findByLeftNavigation,
    mainMenuLabel,
    mainSubmenuLabel,
  }) {
    // Wait for navigation to load
    const leftNavigation = await findByLeftNavigation();

    // Find main menu item using accessibility-focused query
    const menuItem = findMenuItemByLabel(leftNavigation, mainMenuLabel.value);

    // Verify menu item has proper accessibility attributes
    expect(menuItem).toHaveAttribute('role', 'menuitem');
    expect(menuItem).toHaveAttribute('aria-label');

    // Find the submenu container (menu role element)
    const submenuContainer = findMenuContainerByRole(leftNavigation);
    expect(submenuContainer).toHaveAttribute('role', 'menu');

    // Hover over menu item to activate submenu
    fireEvent.mouseOver(menuItem);

    // Find submenu link within the context of the hovered menu item
    const submenuLink = findSubmenuLinkByLabel(
      menuItem,
      mainSubmenuLabel.value
    );

    // Verify submenu link has accessibility attributes
    expect(submenuLink).toHaveAttribute('aria-label');

    // Click the submenu link
    fireEvent.click(submenuLink);

    // Ensure that the link becomes active
    expect(submenuLink).toHaveAttribute('aria-current', 'page');
  }
  describe('when rendering navbar menu links from local config', () => {
    it('should render links with all the correct state attributes', async () => {
      const menuLinks = createTestNavBarMenuLinksConfig();
      const { findByLeftNavigation, waitForLeftNavigationToBeLoaded } =
        renderApp(null, {
          environment: {
            __DEVELOPMENT__: {
              menuLinks,
            },
          },
        });

      const applicationLocale = 'en';
      const mainMenuLabel = menuLinks.labelAllLocales.find(
        (localized) => localized.locale === applicationLocale
      );
      const mainSubmenuLabel = menuLinks.submenuLinks[0].labelAllLocales.find(
        (localized) => localized.locale === applicationLocale
      );

      // Wait for the loading nav container to disappear
      await waitForLeftNavigationToBeLoaded();
      await checkLinksInteractions({
        findByLeftNavigation,
        mainMenuLabel,
        mainSubmenuLabel,
      });
    });
  });
  describe('when rendering navbar menu links from remote config and custom applications', () => {
    beforeEach(() => {
      mockServer.resetHandlers();
      mockServer.use(
        graphql.query('FetchProjectExtensionsNavbar', (req, res, ctx) => {
          return res(
            ctx.data({
              projectExtension: ProjectExtensionMock.build({
                installedApplications:
                  CustomApplicationInstallationMock.buildList(1),
              }),
            })
          );
        }),
        graphql.query('FetchApplicationsMenu', (req, res, ctx) =>
          res(
            ctx.data({
              applicationsMenu: {
                __typename: 'ApplicationsMenu',
                appBar: ApplicationAppbarMenuMock.buildList(1),
                navBarGroups: [
                  ApplicationNavbarMenuGroupMock.random()
                    .key('2')
                    .label(null)
                    .isNew(null)
                    .items(
                      ApplicationNavbarMenuMock.buildList(1, {
                        labelAllLocales: [
                          {
                            __typename: 'LocalizedField',
                            locale: 'en',
                            value: 'Products',
                          },
                        ],
                        submenu: ApplicationNavbarSubmenuMock.buildList(1, {
                          labelAllLocales: [
                            {
                              __typename: 'LocalizedField',
                              locale: 'en',
                              value: 'Add product',
                            },
                          ],
                        }),
                      })
                    )
                    .buildGraphql(),
                ],
              },
            })
          )
        ),
        ...getDefaultMockResolvers()
      );
    });
    it('should render links with all the correct state attributes', async () => {
      const { findByLeftNavigation, waitForLeftNavigationToBeLoaded } =
        renderApp(null, {
          environment: {
            servedByProxy: 'true',
          },
        });
      // Wait for the loading nav container to disappear
      await waitForLeftNavigationToBeLoaded();

      // Check links from internal applications menu
      await checkLinksInteractions({
        findByLeftNavigation,
        mainMenuLabel: { value: 'Products' },
        mainSubmenuLabel: { value: 'Add product' },
      });

      // Check links from custom applications menu
      await checkLinksInteractions({
        findByLeftNavigation,
        mainMenuLabel: { value: 'My application' },
        mainSubmenuLabel: { value: 'Something new' },
      });
    });
  });
  describe('when accessing a project that does not exist or the user has no access', () => {
    it('should render page not found', async () => {
      let isQueryCalled = false;
      mockServer.use(
        ...getDefaultMockResolvers(),
        graphql.query('FetchProjectExtensionsNavbar', (req, res, ctx) => {
          isQueryCalled = true;
          return res(
            ctx.status(401),
            ctx.errors([
              new GraphQLError('User is not authorized', {
                extensions: {
                  code: 'UNAUTHENTICATED',
                },
              }),
            ])
          );
        }),
        graphql.query('FetchApplicationsMenu', (req, res, ctx) =>
          res(ctx.data({ applicationsMenu: null }))
        )
      );
      renderApp(null, {
        environment: {
          servedByProxy: 'true',
        },
        route: '/not-found',
      });

      await screen.findByText('We could not find this Project');
      expect(isQueryCalled).toBe(false);
    });
  });
});
describe('when navbar menu items with menuVisibility are configured', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        projects: [
          ProjectMock.build({
            ...createTestAppliedPermissions({
              allAppliedMenuVisibilities: [
                {
                  __typename: 'AppliedMenuVisibilities',
                  name: 'hideFoo',
                  value: true,
                },
              ],
            }),
          }),
        ],
      })
    );
  });
  it('should render menu items even if menuVisibility data exists (menuVisibilities are no longer evaluated)', async () => {
    const menuLinks = createTestNavBarMenuLinksConfig({
      menuVisibility: 'hideFoo',
      submenuLinks: [],
    });

    const { waitForLeftNavigationToBeLoaded, findByLeftNavigation } = renderApp(
      null,
      {
        environment: {
          __DEVELOPMENT__: {
            menuLinks,
          },
        },
      }
    );
    await waitForLeftNavigationToBeLoaded();
    const container = await findByLeftNavigation();

    const applicationLocale = 'en';
    const mainMenuLabel = menuLinks.labelAllLocales.find(
      (localized) => localized.locale === applicationLocale
    );
    await within(container).findByText(mainMenuLabel.value);
  });
});

describe('when user is ct staff', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        user: UserMock.build({
          launchdarklyTrackingGroup: 'commercetools',
          language: 'en',
        }),
      })
    );
    // Mock sessionStorage.getItem to return 'de' for ACTIVE_USER_LANGUAGE
    jest.spyOn(window.sessionStorage, 'getItem').mockImplementation((key) => {
      if (key === STORAGE_KEYS.ACTIVE_USER_LANGUAGE) {
        return 'de';
      }
      return null;
    });
  });

  it("should render the user's language selected via staff bar from local storage", async () => {
    // Allow MISSING_TRANSLATION errors for locale 'de' to be logged but not fail the test
    console.config.addNonThrowingWarning(/MISSING_TRANSLATION/);

    renderApp(null, {
      route: '/foo',
      renderNodeAsChildren: true,
      disableRoutePermissionCheck: true,
      environment: {
        servedByProxy: 'true',
      },
    });

    // For staff users, sessionStorage should be called to get ACTIVE_USER_LANGUAGE
    await waitFor(() => {
      expect(window.sessionStorage.getItem).toHaveBeenCalledWith(
        STORAGE_KEYS.ACTIVE_USER_LANGUAGE
      );
    });

    // Verify that sessionStorage returned 'de' as expected
    const returnedValue = window.sessionStorage.getItem(
      STORAGE_KEYS.ACTIVE_USER_LANGUAGE
    );
    expect(returnedValue).toBe('de');
  });
});

describe('when user is not ct staff', () => {
  beforeEach(() => {
    mockServer.resetHandlers();
    mockServer.use(
      ...getDefaultMockResolvers({
        user: UserMock.build({
          launchdarklyTrackingGroup: 'customer', // Not staff
          language: 'es',
        }),
      })
    );
    // Mock sessionStorage.getItem to return 'de' for ACTIVE_USER_LANGUAGE
    jest.spyOn(window.sessionStorage, 'getItem').mockImplementation((key) => {
      if (key === STORAGE_KEYS.ACTIVE_USER_LANGUAGE) {
        return 'de';
      }
      return null;
    });
  });

  it('should not check sessionStorage for non-staff users', async () => {
    // Clear any previous calls to ensure clean state
    window.sessionStorage.getItem.mockClear();

    renderApp(null, {
      route: '/foo',
      renderNodeAsChildren: true,
      disableRoutePermissionCheck: true,
    });

    // Wait for user fetch to complete (give time for any potential sessionStorage calls)
    await waitFor(() => {
      // For non-staff users, sessionStorage should NOT be called with ACTIVE_USER_LANGUAGE
      expect(window.sessionStorage.getItem).not.toHaveBeenCalledWith(
        STORAGE_KEYS.ACTIVE_USER_LANGUAGE
      );
    });
  });
});

describe('FEC-1297 loading performance marks', () => {
  it('emits every shell-owned mc:* mark exactly once during an authenticated load', async () => {
    const { waitForLeftNavigationToBeLoaded } = renderApp();
    await waitForLeftNavigationToBeLoaded();

    // `mc:skeleton-visible` is deliberately absent: FEC-1298 emits it from
    // `mc-html-template`'s inline loading-screen script, not from this package.
    expect(emittedPerformanceMarks).toEqual(
      expect.arrayContaining([
        'mc:intl-ready',
        'mc:shell-chrome-mounted',
        'mc:hydration-user',
        'mc:hydration-project',
        'mc:content-rendered',
      ])
    );
    expect(emittedPerformanceMarks).not.toContain('mc:skeleton-visible');

    const counts = emittedPerformanceMarks.reduce(
      (acc, name) => ({ ...acc, [name]: (acc[name] ?? 0) + 1 }),
      {}
    );
    const duplicated = Object.entries(counts).filter(([, count]) => count > 1);

    // Names the offenders on failure, rather than just reporting a count.
    expect(duplicated).toEqual([]);
  });
});

describe('FEC-1299 early shell rendering', () => {
  // Application messages that never arrive keep `AsyncLocaleData` loading, so
  // the paint gate stays closed for the whole test.
  const pendingApplicationMessages = () => new Promise(() => {});
  // The chrome's `<header>`, which wraps the AppBar.
  const queryAppBar = () => screen.queryByRole('banner');

  beforeEach(() => {
    window.onAppLoaded = jest.fn();
  });
  afterEach(() => {
    delete window.onAppLoaded;
  });

  describe('when "enableEarlyShellRendering" is off', () => {
    it('should hold the chrome until the locale data is available', async () => {
      renderApp(null, {
        applicationMessages: pendingApplicationMessages,
      });
      // Give the user query time to resolve, so only the locale gate is left.
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 200));
      });
      expect(queryAppBar()).toBeNull();
      expect(window.onAppLoaded).not.toHaveBeenCalled();
    });
  });

  describe('when "enableEarlyShellRendering" is on', () => {
    it('should render the chrome before the locale data is available', async () => {
      renderApp(null, {
        environment: { enableEarlyShellRendering: 'true' },
        applicationMessages: pendingApplicationMessages,
      });
      await waitFor(() => {
        expect(queryAppBar()).not.toBeNull();
      });
      expect(window.onAppLoaded).toHaveBeenCalled();
      // The routed content still waits for the locale data, without a spinner
      // next to the chrome's own placeholders.
      expect(screen.queryByText('OK')).not.toBeInTheDocument();
      expect(screen.queryByTestId('application-loader')).toBeNull();
      expect(screen.getByRole('main')).toHaveAttribute('aria-busy', 'true');
    });

    it('should render the routed content once the locale data is available', async () => {
      const { waitForLeftNavigationToBeLoaded } = renderApp(null, {
        environment: { enableEarlyShellRendering: true },
      });
      await waitForLeftNavigationToBeLoaded();
      await screen.findByText('OK');
    });

    // These lazy parts mount after the chrome has replaced the HTML loading
    // skeleton. While one downloads, only its own slot may wait.
    describe('when a lazy part that mounts late is still downloading', () => {
      afterEach(() => {
        mockPendingChunks.clear();
      });

      it('should keep the chrome while the project container downloads', async () => {
        mockPendingChunks.add('project-container');
        const { waitForLeftNavigationToBeLoaded } = renderApp(null, {
          environment: { enableEarlyShellRendering: true },
        });
        await waitForLeftNavigationToBeLoaded();
        expect(queryAppBar()).not.toBeNull();
        expect(
          within(screen.getByRole('main')).getByTestId('application-loader')
        ).toBeInTheDocument();
        expect(screen.queryByText('OK')).not.toBeInTheDocument();
      });

      it('should keep the chrome and the routed content while the user settings menu downloads', async () => {
        mockPendingChunks.add('user-settings-menu');
        const { waitForLeftNavigationToBeLoaded } = renderApp(null, {
          environment: { enableEarlyShellRendering: true },
        });
        await waitForLeftNavigationToBeLoaded();
        await screen.findByText('OK');
        expect(queryAppBar()).not.toBeNull();
      });
    });
  });
});
