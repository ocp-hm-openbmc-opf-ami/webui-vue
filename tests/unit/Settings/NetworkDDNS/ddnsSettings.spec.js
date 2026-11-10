import { mount, createLocalVue } from '@vue/test-utils';
import Vuex from 'vuex';
import Vuelidate from 'vuelidate';
import { BootstrapVue } from 'bootstrap-vue';
import DdnsSettings from '@/views/Settings/NetworkDDNS/ddnsSettings.vue';

jest.mock('@/store/modules/GlobalStore', () => ({ privilegesId: {} }));

const localVue = createLocalVue();
localVue.use(Vuex);
localVue.use(Vuelidate);
localVue.use(BootstrapVue);

const createWrapper = ({ hostName = 'Manual', staticHostName = '' } = {}) => {
  const saveHostConfigurations = jest.fn(() => Promise.resolve());
  const store = new Vuex.Store({
    modules: {
      ddnsNetwork: {
        namespaced: true,
        state: {
          ipPriority: '1',
          hostName,
          staticHostName,
          defaultHostName: 'default-host',
          nsUpdateEnabled: false,
        },
        getters: {
          ipPriority: (state) => state.ipPriority,
          hostName: (state) => state.hostName,
          staticHostName: (state) => state.staticHostName,
          defaultHostName: (state) => state.defaultHostName,
          nsUpdateEnabled: (state) => state.nsUpdateEnabled,
        },
        actions: { saveHostConfigurations },
      },
    },
  });
  const wrapper = mount(DdnsSettings, {
    localVue,
    store,
    propsData: { isButtonDisable: false },
    mocks: { $t: (key) => key },
  });
  return { wrapper, saveHostConfigurations };
};

describe('ddnsSettings.vue hostname validation', () => {
  describe('Manual mode', () => {
    it('flags an empty hostname as required', () => {
      const { wrapper } = createWrapper({ staticHostName: '' });
      expect(wrapper.vm.$v.StaticHostName.required).toBe(false);
      expect(wrapper.vm.$v.StaticHostName.$invalid).toBe(true);
    });

    it.each([
      ['host1', true],
      ['a', true],
      ['a-b-c', true],
      ['a'.repeat(63), true],
      ['a'.repeat(64), false],
      ['-host', false],
      ['host-', false],
      ['ho--st', false],
      ['host_name', false],
      ['host.name', false],
    ])('validates hostname "%s" as valid=%s', (value, valid) => {
      const { wrapper } = createWrapper({ staticHostName: value });
      expect(wrapper.vm.$v.StaticHostName.pattern).toBe(valid);
    });

    it('does not save when the hostname is invalid', () => {
      const { wrapper, saveHostConfigurations } = createWrapper({
        staticHostName: 'ho--st',
      });
      wrapper.vm.saveConfigurations();
      expect(saveHostConfigurations).not.toHaveBeenCalled();
      expect(wrapper.vm.$v.StaticHostName.$error).toBe(true);
    });
  });

  describe('Auto mode', () => {
    it('ignores an invalid stored hostname', () => {
      const { wrapper } = createWrapper({
        hostName: 'Auto',
        staticHostName: 'ho--st',
      });
      expect(wrapper.vm.$v.StaticHostName.pattern).toBe(true);
      expect(wrapper.vm.$v.StaticHostName.$invalid).toBe(false);
    });

    it('ignores an empty stored hostname and still saves', () => {
      const { wrapper, saveHostConfigurations } = createWrapper({
        hostName: 'Auto',
        staticHostName: '',
      });
      expect(wrapper.vm.$v.StaticHostName.$invalid).toBe(false);
      wrapper.vm.saveConfigurations();
      expect(saveHostConfigurations).toHaveBeenCalledTimes(1);
    });
  });
});
