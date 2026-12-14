<template>
  <div class="bond-card-container">
    <div class="bond-card" data-test-id="bond-card-bond">
      <div class="bond-card-header" data-test-id="bond-container-header">
        <div class="header-left">
          <h1 data-test-id="bond-text-title">
            {{ $t('appPageTitle.Bond') || 'Network Bond' }}
          </h1>
        </div>
        <div class="header-right">
          <b-form-checkbox
            id="enableBonding"
            v-model="form.enableBonding"
            data-test-id="networkbond-enableBonding"
            :disabled="bondInterfaceOptions.length <= 1"
            switch
            class="header-switch"
          >
            <span class="switch-label" data-test-id="bond-label-enableBonding">
              {{ $t('bond.enableBonding') }}
              <b-icon-question-circle
                v-if="showFieldHelp"
                v-b-tooltip.hover
                class="ml-1 align-middle"
                :title="$t('bond.helpEnableBonding')"
                data-test-id="bond-icon-helpEnableBonding"
              />
            </span>
          </b-form-checkbox>
        </div>
      </div>
      <div class="bond-card-body">
        <div v-if="interfacechecking" class="bond-alert-row">
          <b-alert
            show
            variant="warning"
            data-test-id="bond-alert-bondWithSingleInterface"
          >
            {{ $t('bond.BondWithSingleInterface') }}
          </b-alert>
        </div>
        <div v-else>
          <div v-if="sameBondSettings" class="bond-alert-row">
            <b-alert
              show
              variant="warning"
              data-test-id="bond-alert-sameBondSettings"
            >
              {{ $t('bond.sameBondSettings') }}
            </b-alert>
          </div>
          <form
            id="form-enableBond"
            data-test-id="bond-form-enableBond"
            @submit.prevent="onSave"
          >
            <div class="bond-fields-layout">
              <!-- Single row: MII Monitoring, Bond Interface & Save Button -->
              <div class="bond-fields-row">
                <div class="field">
                  <label data-test-id="bond-label-mitMonitorinms">
                    {{ $t('bond.mitMonitorinms') }}
                    <b-icon-question-circle
                      v-if="showFieldHelp"
                      v-b-tooltip.hover
                      class="ml-1 align-middle"
                      :title="
                        $t('bond.helpMitMonitorinms') ||
                        'Set MII monitoring interval in ms.'
                      "
                      data-test-id="bond-icon-helpMitMonitorinms"
                    />
                  </label>
                  <b-form-input
                    id="miiMonitorinms"
                    v-model="form.miiMonitorinms"
                    type="text"
                    data-test-id="miiMonitorinms-input"
                    :state="getValidationState($v.form.miiMonitorinms)"
                    :disabled="enabledinputfield"
                  />
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="bond-text-miiMonitorinmsInvalid"
                  >
                    <template v-if="!$v.form.miiMonitorinms.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                    <template
                      v-if="
                        $v.form.miiMonitorinms.required &&
                        !$v.form.miiMonitorinms.pattern
                      "
                    >
                      {{ $t('bond.miiRangeRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>
                <div class="field">
                  <label data-test-id="bond-label-bondInterface">
                    {{ $t('bond.bondInterface') }}
                    <b-icon-question-circle
                      v-if="showFieldHelp"
                      v-b-tooltip.hover
                      class="ml-1 align-middle"
                      :title="
                        $t('bond.helpBondInterface') ||
                        'Select the bond interface.'
                      "
                      data-test-id="bond-icon-helpBondInterface"
                    />
                  </label>
                  <b-form-select
                    id="protocol"
                    v-model="form.bondInterface"
                    class="form-select"
                    :options="bondInterfaceOptions"
                    data-test-id="bondInterface-option"
                    :state="getValidationState($v.form.bondInterface)"
                    :disabled="!form.enableBonding"
                  >
                    <template #first>
                      <b-form-select-option :value="valuedefault" disabled>
                        {{ $t('global.form.selectAnOption') }}
                      </b-form-select-option>
                    </template>
                  </b-form-select>
                  <b-form-invalid-feedback
                    role="alert"
                    data-test-id="bond-text-bondInterfaceInvalid"
                  >
                    <template v-if="!$v.form.bondInterface.required">
                      {{ $t('global.form.fieldRequired') }}
                    </template>
                  </b-form-invalid-feedback>
                </div>
                <!-- Save button in the same row -->
                <div class="field button-field">
                  <label class="invisible-label">&nbsp;</label>
                  <button
                    data-test-id="bond-button-submit"
                    type="submit"
                    variant="primary"
                    :disabled="
                      bondInterfaceOptions.length <= 1 || isButtonDisable
                    "
                    class="bond-save-btn"
                  >
                    <icon-save />
                    {{ $t('global.action.save') }}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import { requiredIf } from 'vuelidate/lib/validators';
import { mapState } from 'vuex';
import IconSave from '@carbon/icons-vue/es/save/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';
export default {
  components: {
    IconSave,
  },
  mixins: [LoadingBarMixin, VuelidateMixin, BVToastMixin],
  props: {
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      currentHostname: '',
      currentMacAddress: '',
      defaultGateway: '',
      loading,
      valuedefault: '',
      bondInterfaceOptions: [],
      InterfaceOptionData: [],
      checkBondStatus: false,
      bondoldVal: {},
      sameBondSettings: false,
      interfacechecking: false,
      form: {
        miiMonitorinms: '',
        bondInterface: '',
        enableBonding: false,
      },
    };
  },
  computed: {
    ...mapState('bond', ['interfaceData']),
    enabledinputfield() {
      if (!this.form.enableBonding || this.checkBondStatus) {
        return true;
      } else {
        return false;
      }
    },
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
  },
  watch: {
    interfaceData() {
      this.getInterfaceInfo();
    },
  },
  created() {
    this.startLoader();
    this.$store.dispatch('bond/getBondEthernetData').finally(() => {
      this.endLoader();
    });
  },

  validations() {
    return {
      form: {
        miiMonitorinms: {
          required: requiredIf(function (form) {
            if (form.enableBonding) {
              return true;
            }
          }),
          pattern: function (val) {
            return this.miiMonitorinmsCountValidation(val);
          },
        },
        bondInterface: {
          required: requiredIf(function (form) {
            if (form.enableBonding) {
              return true;
            }
          }),
        },
      },
    };
  },
  methods: {
    onSave() {
      if (
        this.checkBondStatus != this.form.enableBonding ||
        (this.bondoldVal.bondInterface != undefined &&
          this.bondoldVal.bondInterface != this.form.bondInterface) ||
        (this.bondoldVal.miiMonitorinms != undefined &&
          this.bondoldVal.miiMonitorinms != this.form.miiMonitorinms) ||
        (this.bondoldVal.enableBonding != undefined &&
          this.bondoldVal.enableBonding != this.form.enableBonding)
      ) {
        this.$v.$touch();
        if (this.$v.$invalid) return;
        this.$bvModal
          .msgBoxConfirm(this.$t('bond.confirmMsg'), {
            title: this.$tc('bond.bond'),
            okTitle: this.$tc('bond.confirmOk'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          })
          .then((deleteConfirmed) => {
            if (deleteConfirmed) {
              this.startLoader();
              if (this.form.enableBonding) {
                if (!this.checkBondStatus) {
                  //Bond enabled for the first time
                  this.$store
                    .dispatch('bond/setBondEthernetData', this.form)
                    .then(() => {
                      this.logout();
                    })
                    .catch(({ message }) => this.errorToast(message))
                    .finally(() => this.endLoader());
                } else {
                  //Bond enabled and tried to change the interface
                  this.$store
                    .dispatch('bond/setChangeActiveSlave', this.form)
                    .then(() => {
                      this.logout();
                    })
                    .catch(({ message }) => this.errorToast(message))
                    .finally(() => this.endLoader());
                }
              } else {
                this.$store
                  .dispatch('bond/deleteBondEthernetData')
                  .then(() => {
                    this.logout();
                  })
                  .catch(({ message }) => this.errorToast(message))
                  .finally(() => this.endLoader());
              }
            }
          });
      } else {
        this.sameBondSettings = true;
        setTimeout(() => {
          this.sameBondSettings = false;
        }, 5000);
      }
    },
    miiMonitorinmsCountValidation(value) {
      if (
        (this.form.enableBonding &&
          !(parseInt(value) >= 1 && parseInt(value) <= 100)) ||
        !/^[0-9]*$/.test(value)
      ) {
        return false;
      } else {
        return true;
      }
    },
    getInterfaceInfo() {
      this.InterfaceOptionData = this.$store.getters['bond/getInterfaceData'];
      this.InterfaceOptionData.forEach((val) => {
        if (!val.includes('usb') && !val.includes('bond')) {
          let interfaceoptions = {
            text: val,
            value: val,
          };
          this.bondInterfaceOptions.push(interfaceoptions);
        }
        if (val.includes('bond')) {
          // assign true when the bond is enabled and check for old value
          this.checkBondStatus = true;
          this.startLoader();
          this.$store
            .dispatch('bond/getbondData')
            .then(() => {
              this.bondEnabledDataBind();
            })
            .catch(({ message }) => this.errorToast(message))
            .finally(() => {
              this.endLoader();
            });
        }
      });
      //checking the singleInterface avaiability show/hide the warning message
      if (this.bondInterfaceOptions.length <= 1) {
        this.interfacechecking = true;
      } else {
        this.interfacechecking = false;
      }
    },
    async bondEnabledDataBind() {
      var getbonddata = this.$store.getters['bond/getBondEnabledData'];
      let res = getbonddata.ActiveSlave['@odata.id'].split('/');
      let lastElement = res[res.length - 1];
      this.bondoldVal.bondInterface = lastElement;
      (this.bondoldVal.miiMonitorinms = getbonddata.MIIMonitorinms),
        (this.bondoldVal.enableBonding = true),
        (this.form.miiMonitorinms = getbonddata.MIIMonitorinms),
        (this.form.bondInterface = lastElement),
        (this.form.enableBonding = true);
    },
    logout() {
      //due to ip change API call failed so customized the cookies
      this.$store.dispatch('authentication/customizedResetLogout');
    },
  },
};
</script>

<style lang="scss" scoped>
@import './bond.module.scss';
</style>
