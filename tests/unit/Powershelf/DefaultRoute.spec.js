import {
  getDefaultLandingRoute,
  POWER_SHELF_LANDING_ROUTE,
} from '@/utilities/DefaultRoute';

describe('getDefaultLandingRoute', () => {
  const original = process.env.VUE_APP_ONETREE_PSM_ENABLED;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.VUE_APP_ONETREE_PSM_ENABLED;
    } else {
      process.env.VUE_APP_ONETREE_PSM_ENABLED = original;
    }
  });

  it('returns the power shelf overview when PSM is enabled', () => {
    process.env.VUE_APP_ONETREE_PSM_ENABLED = 'true';
    expect(getDefaultLandingRoute()).toBe(POWER_SHELF_LANDING_ROUTE);
    expect(POWER_SHELF_LANDING_ROUTE).toBe('/power-shelf/overview');
  });

  it('returns the root route when PSM is disabled', () => {
    process.env.VUE_APP_ONETREE_PSM_ENABLED = 'false';
    expect(getDefaultLandingRoute()).toBe('/');
  });

  it('returns the root route when PSM is not set', () => {
    delete process.env.VUE_APP_ONETREE_PSM_ENABLED;
    expect(getDefaultLandingRoute()).toBe('/');
  });
});
