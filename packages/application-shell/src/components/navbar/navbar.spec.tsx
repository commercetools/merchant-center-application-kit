import type { ComponentProps } from 'react';
import { fireEvent } from '@testing-library/react';
import type { RouteComponentProps } from 'react-router-dom';
import { renderApp, screen } from '../../test-utils';
import type { TNavbarMenu } from '../../types/generated/proxy';
import { ApplicationMenu } from './navbar';

// The legacy heart icon never finishes "downloading": it suspends forever,
// like a lazy chunk that never arrives. The other tests use inline SVG icons.
jest.mock('./legacy-icons/heart', () => {
  const { use } = jest.requireActual('react');
  const pending = new Promise(() => {});
  const HeartIcon = () => use(pending);
  return { __esModule: true, default: HeartIcon };
});

type TApplicationMenuProps = ComponentProps<typeof ApplicationMenu>;

const createTestLocation = (pathname: string) =>
  ({
    pathname,
    search: '',
    hash: '',
    state: undefined,
  } as RouteComponentProps['location']);

const createTestMenu = (menu: Partial<TNavbarMenu> = {}): TNavbarMenu => ({
  key: 'products',
  uriPath: 'products',
  icon: '<svg><path fill="#000000" /></svg>',
  labelAllLocales: [{ locale: 'en', value: 'Products' }],
  permissions: [],
  submenu: [
    {
      key: 'products-new',
      uriPath: 'products/new',
      labelAllLocales: [{ locale: 'en', value: 'Add product' }],
      permissions: [],
    },
  ],
  ...menu,
});

const createTestProps = (
  props: Partial<TApplicationMenuProps> = {}
): TApplicationMenuProps => ({
  location: createTestLocation('/test-project/products'),
  menu: createTestMenu(),
  // The submenu is only rendered for the active menu item.
  isActive: true,
  isMenuOpen: true,
  shouldCloseMenuFly: jest.fn(),
  isUserAdminOfCurrentProject: true,
  projectPermissions: {
    permissions: null,
    actionRights: null,
    dataFences: null,
  },
  handleToggleItem: jest.fn(),
  applicationLocale: 'en',
  projectKey: 'test-project',
  useFullRedirectsForLinks: false,
  onMouseMove: jest.fn(),
  mousePosition: { clientX: 0, clientY: 0 },
  ...props,
});

const renderApplicationMenu = (
  props: Partial<TApplicationMenuProps> = {},
  route: string
) => {
  const testProps = createTestProps({
    location: createTestLocation(route),
    ...props,
  });
  return renderApp(<ApplicationMenu {...testProps} />, {
    disableAutomaticEntryPointRoutes: true,
    route,
  });
};

// The submenu list is only revealed on hover, so its links are not part of the
// accessibility tree and can't be queried by role.
const findSubmenuLink = (name: string) => screen.findByLabelText(name);

beforeEach(() => {
  window.IntersectionObserver = jest.fn(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  })) as unknown as typeof window.IntersectionObserver;
});

describe('when the menu item belongs to a project-scoped application', () => {
  it('should link to the routes prefixed with the project key', async () => {
    renderApplicationMenu({}, '/test-project/products');

    expect(
      await screen.findByRole('link', { name: 'Products' })
    ).toHaveAttribute('href', '/test-project/products');
    expect(await findSubmenuLink('Add product')).toHaveAttribute(
      'href',
      '/test-project/products/new'
    );
  });

  it('should mark the links of the current route as active', async () => {
    renderApplicationMenu({}, '/test-project/products/new');

    expect(
      await screen.findByRole('link', { name: 'Products' })
    ).toHaveAttribute('aria-current', 'page');
    expect(await findSubmenuLink('Add product')).toHaveAttribute(
      'aria-current',
      'page'
    );
  });
});

describe('when the menu item uses a legacy icon that is still downloading', () => {
  it('should render the menu item without waiting for the icon', async () => {
    renderApplicationMenu(
      { menu: createTestMenu({ icon: 'HeartIcon' }) },
      '/test-project/products'
    );

    expect(
      await screen.findByRole('link', { name: 'Products' })
    ).toHaveAttribute('href', '/test-project/products');
    // The test utilities' own Suspense fallback.
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });
});

describe('when the menu item belongs to a project-keyless application', () => {
  const menu = createTestMenu({
    key: 'agent-sphere',
    uriPath: 'agent-sphere',
    labelAllLocales: [{ locale: 'en', value: 'Agent Sphere' }],
    submenu: [
      {
        key: 'agent-sphere-conversations',
        uriPath: 'agent-sphere/conversations',
        labelAllLocales: [{ locale: 'en', value: 'Conversations' }],
        permissions: [],
      },
    ],
  });

  it('should link to the routes without the project key', async () => {
    renderApplicationMenu({ menu }, '/agent-sphere');

    expect(
      await screen.findByRole('link', { name: 'Agent Sphere' })
    ).toHaveAttribute('href', '/agent-sphere');
    expect(await findSubmenuLink('Conversations')).toHaveAttribute(
      'href',
      '/agent-sphere/conversations'
    );
  });

  it('should mark the links of the current route as active', async () => {
    renderApplicationMenu({ menu }, '/agent-sphere/conversations');

    expect(
      await screen.findByRole('link', { name: 'Agent Sphere' })
    ).toHaveAttribute('aria-current', 'page');
    expect(await findSubmenuLink('Conversations')).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('should link to prefixed agent-sphere entry points without the project key', async () => {
    const registryMenu = createTestMenu({
      key: 'agent-sphere-registry',
      uriPath: 'agent-sphere/registry',
      labelAllLocales: [{ locale: 'en', value: 'Registry' }],
      submenu: [
        {
          key: 'agent-sphere-registry-details',
          uriPath: 'agent-sphere/registry/details',
          labelAllLocales: [{ locale: 'en', value: 'Details' }],
          permissions: [],
        },
      ],
    });

    renderApplicationMenu({ menu: registryMenu }, '/agent-sphere/registry');

    expect(
      await screen.findByRole('link', { name: 'Registry' })
    ).toHaveAttribute('href', '/agent-sphere/registry');
    expect(await findSubmenuLink('Details')).toHaveAttribute(
      'href',
      '/agent-sphere/registry/details'
    );
  });
});

describe('when the mouse moves over a menu item with a submenu', () => {
  beforeEach(() => {
    // jsdom does no layout, so give the safe area a size to place the pointer in.
    jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 400,
    } as DOMRect);
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  // The safe area's tip must not sit under the pointer, or it takes the
  // release of a click on the menu item's label.
  it('should start the safe area 2px below the pointer when the submenu opens downward', async () => {
    renderApplicationMenu({}, '/test-project/products');
    await findSubmenuLink('Add product');
    const submenu = screen.getByTestId('group-group-products');

    fireEvent.mouseMove(window, { clientX: 50, clientY: 100 });

    expect(submenu.style.getPropertyValue('--safe-start')).toBe(
      '25% calc(25% + 2px)'
    );
  });

  it('should start the safe area 2px above the pointer when the submenu opens upward', async () => {
    // The submenu is taller than the room below the menu item, so it flips up.
    window.IntersectionObserver = jest.fn((callback) => ({
      observe: jest.fn(() =>
        callback([{ boundingClientRect: { height: 1000 } }])
      ),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    })) as unknown as typeof window.IntersectionObserver;
    renderApplicationMenu({}, '/test-project/products');
    await findSubmenuLink('Add product');
    const submenu = screen.getByTestId('group-group-products');

    fireEvent.mouseMove(window, { clientX: 50, clientY: 100 });

    expect(submenu.style.getPropertyValue('--safe-start')).toBe(
      '25% calc(25% - 2px)'
    );
  });

  // In the collapsed navbar the submenu opens below the menu item, so the
  // pointer is above the safe area and an offset would open a gap under it.
  it('should start the safe area at its edge, without an offset, when the pointer is above it', async () => {
    renderApplicationMenu({}, '/test-project/products');
    await findSubmenuLink('Add product');
    const submenu = screen.getByTestId('group-group-products');

    fireEvent.mouseMove(window, { clientX: 50, clientY: -20 });

    expect(submenu.style.getPropertyValue('--safe-start')).toBe('25% 0%');
  });
});

describe('when the mouse wheel is used over the submenu', () => {
  it('should scroll the navbar scroll container and cancel the native scroll', async () => {
    const testProps = createTestProps();
    renderApp(
      <div data-scrollable-menu data-testid="scroll-container">
        <ApplicationMenu {...testProps} />
      </div>,
      {
        disableAutomaticEntryPointRoutes: true,
        route: '/test-project/products',
      }
    );
    await findSubmenuLink('Add product');

    const scrollBy = jest.fn();
    screen.getByTestId('scroll-container').scrollBy = scrollBy;

    // `fireEvent` returns `false` when the event was cancelled, which stops
    // the browser from also scrolling natively (that would double the scroll).
    const wasNotCancelled = fireEvent.wheel(
      screen.getByTestId('group-group-products'),
      { deltaX: 0, deltaY: 120 }
    );

    expect(wasNotCancelled).toBe(false);
    expect(scrollBy).toHaveBeenCalledWith({ left: 0, top: 120 });
  });

  it('should not interfere with zooming (ctrl + wheel)', async () => {
    const testProps = createTestProps();
    renderApp(
      <div data-scrollable-menu data-testid="scroll-container">
        <ApplicationMenu {...testProps} />
      </div>,
      {
        disableAutomaticEntryPointRoutes: true,
        route: '/test-project/products',
      }
    );
    await findSubmenuLink('Add product');

    const scrollBy = jest.fn();
    screen.getByTestId('scroll-container').scrollBy = scrollBy;

    const wasNotCancelled = fireEvent.wheel(
      screen.getByTestId('group-group-products'),
      { deltaY: 120, ctrlKey: true }
    );

    expect(wasNotCancelled).toBe(true);
    expect(scrollBy).not.toHaveBeenCalled();
  });
});
