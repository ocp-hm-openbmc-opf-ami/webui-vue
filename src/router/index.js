import Vue from 'vue';
import VueRouter from 'vue-router';
import BVToastMixin from '@/components/Mixins/BVToastMixin';

//Do not change store or routes import.
//Exact match alias set to support
//dotenv customizations.
import store from '../store';
import routes from './routes';
import Cookies from 'js-cookie';
import RuntimeConfig from '@/utilities/RuntimeConfig';
import { getDefaultLandingRoute } from '@/utilities/DefaultRoute';

Vue.use(VueRouter);

const router = new VueRouter({
  base: process.env.BASE_URL,
  routes,
  linkExactActiveClass: 'nav-link--current',
  scrollBehavior() {
    return { x: 0, y: 0 };
  },
});

function allowRouterToNavigate(to, next, currentUserRole) {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (store.getters['authentication/isLoggedIn']) {
      if (to.meta.exclusiveToRoles) {
        // The privilege for the specific router was verified using the
        // exclusiveToRoles roles in the router.
        if (to.meta.exclusiveToRoles.includes(currentUserRole)) {
          next();
        } else {
          next('*');
        }
        return;
      }
      next();
      return;
    }
    next('/login');
  } else {
    next();
  }
}

router.beforeEach((to, from, next) => {
  // Block user navigation while global processing overlay is active.
  // Never block /login: the forced redirect after a 401 logout must go through.
  if (
    store.getters['global/isProcessingActive'] &&
    to.path !== '/login' &&
    to.fullPath !== from.fullPath
  ) {
    next(false);
    return;
  }

  // UX only: real 2FA enforcement must be done by the BMC (session restricted until /verify_otp)
  // Must run before the dashboard prefetch below, whose failure path calls next() unchecked
  const tfaPending = store.getters['authentication/tfaPending'];
  const isLoggedIn = store.getters['authentication/isLoggedIn'];
  if (tfaPending && isLoggedIn) {
    if (to.path === '/two-factor-authentication') {
      return next();
    }
    if (to.path !== '/login') {
      return next('/two-factor-authentication');
    }
  }

  // Skip fetchDashboardData on login page or if not authenticated
  const isLoginPage = to.path === '/login';
  const isFromLoginPage = from.path === '/login';
  const isAuthenticated = store.getters['authentication/isLoggedIn'];
  const isDashboardDataLoaded = store.getters['dashboard/isLoaded'];

  // If routes haven't been initialized OR dashboard data not loaded
  // Skip if coming from login page - AppLayout will handle initial data fetch
  if (
    !isLoginPage &&
    !isFromLoginPage &&
    isAuthenticated &&
    (!RuntimeConfig.areRoutesAdded() || !isDashboardDataLoaded)
  ) {
    // Fetch dashboard data to register all routes (including page-not-found)
    store
      .dispatch('dashboard/fetchDashboardData')
      .then(() => {
        // Routes are now registered, continue with navigation
        next({ ...to, replace: true });
      })
      .catch(() => {
        // If fetch fails, continue anyway (will likely show 404 if route doesn't exist)
        next();
      });
    return;
  }

  if (Cookies.get('XSRF-TOKEN') && to.name === 'login') {
    setTimeout(() => {
      Cookies.set('loginSessionSuccess', 'true', {
        sameSite: 'Strict',
        secure: true,
      });
    }, 1500); // change the loginSessionSuccess to false to hide the same session popup when change the router manually to /login
    return next(getDefaultLandingRoute());
  } else {
    setTimeout(() => {
      Cookies.set('loginSessionSuccess', 'false', {
        sameSite: 'Strict',
        secure: true,
      });
    }, 500); // change the loginSessionSuccess to false to show the same session popup
  }
  if (from.matched.length) {
    from.matched.forEach((record) => {
      const mixins = record.instances?.default?.$options?.mixins || [];
      mixins.forEach((mixin) => {
        if (mixin === BVToastMixin && record.instances?.default?.clearToast) {
          record.instances.default.clearToast();
        }
      });
    });
  }
  let currentUserRole = store.getters['global/userPrivilege'];
  // condition will get satisfied if user refreshed after login
  if (!currentUserRole && store.getters['authentication/isLoggedIn']) {
    // invoke API call to get the role ID
    let username = localStorage.getItem('storedUsername');
    store
      .dispatch('authentication/getUserInfo', username)
      .then(async (response) => {
        const tfaStatus = response?.Oem?.Ami?.TwoFacEnableStatus;
        if (tfaStatus != undefined) {
          if (tfaStatus == 'N/A') {
            store.commit('authentication/setTfaFeatureEnabled', false);
          } else {
            store.commit('authentication/setTfaEnabled', tfaStatus);
            store.commit('authentication/setTfaFeatureEnabled', true);
          }
        }
        const isExternalUser =
          localStorage.getItem('isExternalUser') === 'true' ||
          !!response?.isRemoteAccount;
        let roleId = isExternalUser ? null : response?.Oem?.Ami?.WebRoleId;
        if (!roleId) {
          roleId =
            store.getters['authentication/loginRoleId'] ||
            localStorage.getItem('loginRoleId');
        }
        if (!roleId && isExternalUser) {
          roleId = await store.dispatch('authentication/getRemoteUserRole');
        }
        if (roleId) {
          localStorage.setItem('loginRoleId', roleId);
        }
        store.commit('global/setPrivilege', roleId);
        allowRouterToNavigate(to, next, roleId);
      })
      .catch(() => allowRouterToNavigate(to, next, null));
  } else {
    allowRouterToNavigate(to, next, currentUserRole);
  }
});

export default router;
