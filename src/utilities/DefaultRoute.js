export const POWER_SHELF_LANDING_ROUTE = '/power-shelf/overview';

export function getDefaultLandingRoute() {
  return process.env.VUE_APP_ONETREE_PSM_ENABLED === 'true'
    ? POWER_SHELF_LANDING_ROUTE
    : '/';
}
