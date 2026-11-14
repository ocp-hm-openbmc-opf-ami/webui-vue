import Vue from 'vue';
import { mount, createLocalVue } from '@vue/test-utils';
import { BootstrapVue } from 'bootstrap-vue';
import MemoryResilienceTechnology from '@/views/MemoryResilienceTechnology/MemoryResilienceTechnology.vue';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';

jest.mock('@/components/Mixins/LoadingBarMixin', () => ({
  methods: { startLoader: jest.fn(), endLoader: jest.fn() },
}));
jest.mock('@/components/Mixins/BVToastMixin', () => ({
  methods: { errorToast: jest.fn() },
}));

const localVue = createLocalVue();
localVue.use(BootstrapVue);

describe('MemoryResilienceTechnology', () => {
  let wrapper;

  const createWrapper = (
    rows = [],
    loading = false,
    request = Promise.resolve(),
  ) => {
    const getters = Vue.observable({
      'memoryResilienceTechnology/getMemoryResilienceRows': rows,
      'memoryResilienceTechnology/getIsMemoryResilienceLoading': loading,
    });
    const dispatch = jest.fn(() => request);
    wrapper = mount(MemoryResilienceTechnology, {
      localVue,
      mocks: {
        $t: (key) => key,
        $store: { getters, dispatch },
      },
    });
    return { getters, dispatch };
  };

  afterEach(() => {
    if (wrapper) wrapper.destroy();
    jest.clearAllMocks();
  });

  it.each([
    [100, 'healthy', 'healthy'],
    [99, 'healthyWithCe', 'healthy-with-ce'],
    [90, 'healthyWithCe', 'healthy-with-ce'],
    [89, 'degraded', 'degraded'],
    [75, 'degraded', 'degraded'],
    [74, 'unhealthy', 'unhealthy'],
    [1, 'unhealthy', 'unhealthy'],
    [0, 'critical', 'critical'],
    ['0', 'critical', 'critical'],
    ['80', 'degraded', 'degraded'],
    ['--', 'unavailable', 'unavailable'],
    [null, 'unavailable', 'unavailable'],
    [undefined, 'unavailable', 'unavailable'],
    ['', 'unavailable', 'unavailable'],
    [' ', 'unavailable', 'unavailable'],
    [false, 'unavailable', 'unavailable'],
    [-1, 'unavailable', 'unavailable'],
    [101, 'unavailable', 'unavailable'],
    [75.5, 'unavailable', 'unavailable'],
  ])('renders score %s as %s', (score, statusKey, statusClass) => {
    createWrapper([{ id: 'DIMM-from-store', dimmScore: score }]);
    expect(wrapper.find('.mrt-dimm').classes()).toContain(
      `mrt-health-${statusClass}`,
    );
    expect(wrapper.find('.mrt-health-label').text()).toBe(
      `pageMemoryResilienceTechnology.health.${statusKey}`,
    );
    expect(wrapper.find('.mrt-score-ring strong').text()).toBe(
      statusKey === 'unavailable' ? '--' : String(score),
    );
  });

  it.each([
    [200, 'healthy', 'healthy'],
    [201, 'lowSeverity', 'low-severity'],
    [202, 'mediumSeverity', 'medium-severity'],
    [203, 'highSeverity', 'high-severity'],
    [204, 'critical', 'critical'],
    [199, 'unavailable', 'unavailable'],
    [205, 'unavailable', 'unavailable'],
  ])('uses the Hynix profile for score %s', (score, statusKey, statusClass) => {
    createWrapper([
      {
        id: 'Hynix-DIMM',
        manufacturer: 'SK Hynix',
        deviceLocator: 'CPU0_DIMM_A1',
        dimmScore: score,
      },
    ]);
    expect(wrapper.vm.scoreProfile).toBe('hynix');
    expect(wrapper.find('.mrt-profile-label').text()).toBe(
      'pageMemoryResilienceTechnology.profiles.hynix',
    );
    expect(wrapper.find('.mrt-dimm').classes()).toContain(
      `mrt-health-${statusClass}`,
    );
    expect(wrapper.find('.mrt-health-label').text()).toBe(
      `pageMemoryResilienceTechnology.health.${statusKey}`,
    );
    expect(wrapper.find('.mrt-manufacturer').text()).toContain('SK Hynix');
    expect(wrapper.find('.mrt-score-ring').classes()).toContain(
      'mrt-score-ring-categorical',
    );
    expect(wrapper.find('.mrt-score-ring strong').text()).toBe(
      statusKey === 'unavailable' ? '--' : String(score),
    );
  });

  it('uses the Hynix profile on mixed manufacturers when all scores are Hynix codes', () => {
    createWrapper([
      { id: 'Hynix-DIMM', manufacturer: 'SK Hynix', dimmScore: 204 },
      { id: 'Samsung-DIMM', manufacturer: 'Samsung', dimmScore: 200 },
    ]);
    expect(wrapper.vm.scoreProfile).toBe('hynix');
    const cards = wrapper.findAll('.mrt-dimm');
    expect(cards.at(0).classes()).toContain('mrt-health-critical');
    expect(cards.at(1).classes()).toContain('mrt-health-healthy');
    expect(wrapper.find('.mrt-mixed-notice').exists()).toBe(true);
    expect(
      wrapper.findAll('.mrt-score-row dt').wrappers.map((dt) => dt.text()),
    ).toEqual(['200', '201', '202', '203', '204']);
  });

  it('uses the Intel profile when Hynix DIMMs report Intel-range scores', () => {
    createWrapper([
      { id: 'Hynix-DIMM', manufacturer: 'SK Hynix', dimmScore: 95 },
    ]);
    expect(wrapper.vm.scoreProfile).toBe('intel');
    expect(wrapper.find('.mrt-dimm').classes()).toContain(
      'mrt-health-healthy-with-ce',
    );
    expect(wrapper.find('.mrt-mixed-notice').exists()).toBe(false);
    expect(
      wrapper.findAll('.mrt-score-row dt').wrappers.map((dt) => dt.text()),
    ).toEqual(['100', '90-99', '75-89', '1-74', '0']);
  });

  it('uses the Intel profile if enabled DIMMs are mixed or manufacturer is unknown', () => {
    const mixed = createWrapper([
      { id: 'Hynix-DIMM', manufacturer: 'SK Hynix', dimmScore: 200 },
      { id: 'Intel-DIMM', manufacturer: 'Intel', dimmScore: 90 },
    ]);
    expect(wrapper.vm.scoreProfile).toBe('intel');
    expect(wrapper.findAll('.mrt-score-ring-categorical').length).toBe(0);
    expect(wrapper.findAll('.mrt-dimm').at(0).classes()).toContain(
      'mrt-health-unavailable',
    );
    expect(wrapper.findAll('.mrt-dimm').at(1).classes()).toContain(
      'mrt-health-healthy-with-ce',
    );

    mixed.getters['memoryResilienceTechnology/getMemoryResilienceRows'] = [
      { id: 'Unknown-DIMM', dimmScore: 95 },
    ];
    return Vue.nextTick().then(() => {
      expect(wrapper.vm.scoreProfile).toBe('intel');
      expect(wrapper.find('.mrt-dimm').classes()).toContain(
        'mrt-health-healthy-with-ce',
      );
    });
  });

  it('renders all store inventory values, preserving zero locations', () => {
    createWrapper([
      {
        id: 'Actual-Redfish-ID',
        manufacturer: 'Hynix',
        deviceLocator: 'Actual-ServiceLabel',
        socket: 0,
        memoryController: 0,
        channel: 0,
        slot: 0,
        dimmScore: 100,
      },
    ]);
    expect(wrapper.find('h3').text()).toBe('Actual-Redfish-ID');
    expect(wrapper.find('.mrt-manufacturer').text()).toContain('Hynix');
    expect(wrapper.find('.mrt-device-locator strong').text()).toBe(
      'Actual-ServiceLabel',
    );
    expect(
      wrapper
        .findAll('dd')
        .wrappers.slice(-4)
        .map((entry) => entry.text()),
    ).toEqual(['0', '0', '0', '0']);
    expect(wrapper.find('button').exists()).toBe(false);
    expect(wrapper.find('table').exists()).toBe(false);
  });

  it('renders the empty state without invented DIMMs', () => {
    createWrapper();
    expect(wrapper.findAll('.mrt-dimm').length).toBe(0);
    expect(wrapper.find('.mrt-empty').text()).toBe('global.table.emptyMessage');
  });

  it('hides cards while loading and updates reactively from the store', async () => {
    const { getters } = createWrapper([{ id: 'DIMM', dimmScore: 80 }], true);
    expect(wrapper.find('.spinner-border').exists()).toBe(true);
    expect(wrapper.find('.mrt-grid').exists()).toBe(false);
    getters['memoryResilienceTechnology/getIsMemoryResilienceLoading'] = false;
    await Vue.nextTick();
    expect(wrapper.find('.mrt-score-ring strong').text()).toBe('80');
    getters['memoryResilienceTechnology/getMemoryResilienceRows'] = [
      { id: 'DIMM', dimmScore: 65 },
    ];
    await Vue.nextTick();
    expect(wrapper.find('.mrt-score-ring strong').text()).toBe('65');
  });

  it('keeps the existing fetch action and error handling', async () => {
    const { dispatch } = createWrapper(
      [],
      false,
      Promise.reject(new Error('Fetch failed')),
    );
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith(
      'memoryResilienceTechnology/fetchMemoryResilienceData',
    );
    expect(BVToastMixin.methods.errorToast).toHaveBeenCalledWith(
      'Fetch failed',
    );
    expect(LoadingBarMixin.methods.endLoader).toHaveBeenCalled();
  });
});
