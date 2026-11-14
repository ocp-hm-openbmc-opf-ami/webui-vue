<template>
  <div class="vlan-add-form-wrapper">
    <!-- VLAN Configuration Card -->
    <b-card class="vlan-card" data-test-id="vlanAddForm-card-addVlan">
      <div class="vlan-card-header">
        <div
          class="vlan-card-title"
          data-test-id="vlanAddForm-title-addVlanConfiguration"
        >
          <b-icon-plus-circle class="me-2" />
          {{ $t('pageVlan.addVlanConfiguration') || 'Add VLAN Configuration' }}
        </div>
      </div>
      <div class="vlan-card-content">
        <div class="d-flex gap-4 align-items-end">
          <div class="flex-fill">
            <label class="field-label" data-test-id="vlanAddForm-label-vlanId">
              {{ $t('pageVlan.table.id') || 'VLAN ID' }}
              <b-icon-question-circle
                v-if="showFieldHelp"
                v-b-tooltip.hover
                data-test-id="vlanAddForm-icon-vlanIdHelp"
                class="ml-1 align-middle"
                :title="
                  $t('pageVlan.helpVlanId') ||
                  'Enter VLAN ID (2-4094). Must be unique on the network.'
                "
              />
            </label>
            <b-form-group class="mb-0">
              <b-form-input
                id="vlanId"
                v-model="form.vlanId"
                data-test-id="vlanAddForm-input-vlanId"
                type="number"
                min="2"
                max="4094"
                class="form-control"
                :state="getValidationState($v.form.vlanId)"
                :disabled="isButtonDisable"
                :placeholder="$t('pageVlan.table.enterVlanId')"
              />
              <b-form-invalid-feedback
                role="alert"
                data-test-id="vlanAddForm-alert-vlanIdInvalid"
              >
                <template v-if="!$v.form.vlanId.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template v-else-if="!$v.form.vlanId.pattern">
                  {{
                    $t('pageVlan.vlanRangeLimits', {
                      min: 2,
                      max: 4094,
                    })
                  }}
                </template>
              </b-form-invalid-feedback>
            </b-form-group>
          </div>

          <div class="flex-fill">
            <label
              class="field-label"
              data-test-id="vlanAddForm-label-vlanPriority"
            >
              {{ $t('pageVlan.table.vlanPriority') || 'VLAN Priority' }}
              <b-icon-question-circle
                v-if="showFieldHelp"
                v-b-tooltip.hover
                data-test-id="vlanAddForm-icon-vlanPriorityHelp"
                class="ml-1 align-middle"
                :title="
                  $t('pageVlan.helpVlanPriority') ||
                  'Set VLAN priority (0-7). Higher numbers indicate higher priority.'
                "
              />
            </label>
            <b-form-group class="mb-0">
              <b-form-input
                id="vlanPriority"
                v-model="form.vlanPriority"
                data-test-id="vlanAddForm-input-vlanPriority"
                type="number"
                min="0"
                max="7"
                class="form-control"
                :state="getValidationState($v.form.vlanPriority)"
                :disabled="isButtonDisable"
                :placeholder="$t('pageVlan.table.enterVlanPriority')"
              />
              <b-form-invalid-feedback
                role="alert"
                data-test-id="vlanAddForm-alert-vlanPriorityInvalid"
              >
                <template v-if="!$v.form.vlanPriority.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
                <template v-else-if="!$v.form.vlanPriority.pattern">
                  {{
                    $t('pageVlan.vlanRangeLimits', {
                      min: 0,
                      max: 7,
                    })
                  }}
                </template>
              </b-form-invalid-feedback>
            </b-form-group>
          </div>

          <div class="flex-shrink-0">
            <b-button
              data-test-id="vlanAddForm-button-addVlan"
              variant="primary"
              :disabled="isButtonDisable"
              @click="addVlan()"
            >
              <icon-add class="me-2" />
              {{ $t('pageVlan.table.add') || 'Add' }}
            </b-button>
          </div>
        </div>
      </div>
    </b-card>
  </div>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import { mapState } from 'vuex';
import { required } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'VlanAddForm',
  components: { IconAdd },
  mixins: [BVToastMixin, LoadingBarMixin, VuelidateMixin],
  props: {
    tabId: {
      type: String,
      default: '',
    },
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      form: {
        vlanId: null,
        vlanPriority: null,
      },
    };
  },
  computed: {
    ...mapState('vlan', ['vlanAllData']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege === privilegesId.readOnly;
    },
  },
  validations() {
    return {
      form: {
        vlanId: {
          required,
          pattern: function (pw) {
            return this.vlanIdValidation(pw);
          },
        },
        vlanPriority: {
          required,
          pattern: function (pw) {
            return this.vlanPriorityValidation(pw);
          },
        },
      },
    };
  },
  methods: {
    tabIdFn() {
      var tabId = '';
      if (this.tabId == '') {
        tabId = this.$store.getters['vlan/vlanAllData'][0].Id;
      } else {
        tabId = this.tabId;
      }
      return tabId;
    },
    addVlan() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.$bvModal
        .msgBoxConfirm(this.$tc('pageVlan.modal.confirmMessage'), {
          title: this.$tc('pageVlan.modal.confirmTitle'),
          okTitle: this.$t('global.action.ok'),
          cancelTitle: this.$t('global.action.cancel'),
          autoFocusButton: 'ok',
        })
        .then((addConfirmed) => {
          if (addConfirmed) {
            if (this.form.vlanId != '' && this.form.vlanPriority != '') {
              this.startLoader();
              const vlanInputData = {
                VLANId: parseInt(this.form.vlanId),
                VLANPriority: parseInt(this.form.vlanPriority),
                VLANEnable: true,
                TabId: this.tabIdFn(),
              };
              this.$store
                .dispatch('vlan/addVlan', vlanInputData)
                .then((message) => {
                  this.$store.dispatch('vlan/getEthernetData');
                  this.successToast(message);
                  // Clear form after successful addition
                  this.form.vlanId = null;
                  this.form.vlanPriority = null;
                  this.$v.$reset();
                })
                .catch(({ message }) => {
                  this.errorToast(message);
                  this.endLoader();
                });
            } else {
              this.errorToast(this.$tc('pageVlan.toast.errorVlanId'));
            }
          }
        });
    },
    vlanIdValidation(val) {
      return /^\d+$/.test(val) && Number(val) >= 2 && Number(val) <= 4094;
    },
    vlanPriorityValidation(val) {
      return /^\d+$/.test(val) && Number(val) >= 0 && Number(val) <= 7;
    },
  },
};
</script>

<style lang="scss" scoped>
@import './VlanSettings.scss';
</style>
