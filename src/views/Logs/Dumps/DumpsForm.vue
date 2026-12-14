<template>
  <div class="dumps-form-inline">
    <b-form
      id="form-new-dump"
      data-test-id="dumpsForm-container-form"
      class="d-flex align-items-center"
      novalidate
      @submit.prevent="handleSubmit"
    >
      <label
        for="selectDumpType"
        class="form-label mb-0 mr-2"
        data-test-id="dumpsForm-label-selectDumpType"
      >
        {{ $t('pageDumps.form.selectDumpType') }}
      </label>

      <b-form-select
        id="selectDumpType"
        v-model="selectedDumpType"
        data-test-id="dumpsForm-select-selectDumpType"
        :options="dumpTypeOptions"
        :state="getValidationState($v.selectedDumpType)"
        class="form-select mr-2"
      >
        <template #first>
          <b-form-select-option
            :value="null"
            disabled
            data-test-id="dumpsForm-option-selectAnOption"
          >
            {{ $t('global.form.selectAnOption') }}
          </b-form-select-option>
        </template>
      </b-form-select>

      <b-button
        data-test-id="dumpsForm-button-submit"
        variant="primary"
        type="submit"
        form="form-new-dump"
        :disabled="isButtonDisable"
        class="btn-initiate"
      >
        <icon-touch data-test-id="dumpsForm-icon-touch" />
        {{ $t('pageDumps.form.initiateDump') }}
      </b-button>
    </b-form>

    <!-- Keep alert for system dump info if needed, but hide it in header context -->
    <alert
      variant="info"
      class="d-none"
      data-test-id="dumpsForm-alert-systemDumpInfo"
      :show="selectedDumpType === 'system'"
    >
      {{ $t('pageDumps.form.systemDumpInfo') }}
    </alert>

    <modal-confirmation @ok="createSystemDump" />
  </div>
</template>

<script>
import { required } from 'vuelidate/lib/validators';
import ModalConfirmation from './DumpsModalConfirmation';
import Alert from '@/components/Global/Alert';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconTouch from '@carbon/icons-vue/es/touch--interaction/20';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  components: { Alert, ModalConfirmation, IconTouch },
  mixins: [BVToastMixin, VuelidateMixin],
  data() {
    return {
      selectedDumpType: 'bmc',
      dumpTypeOptions: [
        { value: 'bmc', text: this.$t('pageDumps.form.bmcDump') },
      ],
    };
  },
  computed: {
    ...mapGetters('global', ['userPrivilege']),
    ...mapGetters('dumps', ['hasActiveDumpTask']),
    isButtonDisable() {
      return (
        this.userPrivilege !== privilegesId.admin || this.hasActiveDumpTask
      );
    },
  },
  validations() {
    return {
      selectedDumpType: { required },
    };
  },
  mounted() {
    this.$store.dispatch('dumps/checkActiveDumpTasks');
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      // System dump initiation
      if (this.selectedDumpType === 'system') {
        this.showConfirmationModal();
      }
      // BMC dump initiation
      else if (this.selectedDumpType === 'bmc') {
        this.$bvModal
          .msgBoxConfirm(this.$t('pageDumps.toast.createDumpConfirmation'), {
            title: this.$t('pageDumps.form.initiateDump'),
            okTitle: this.$t('global.action.ok'),
            cancelTitle: this.$t('global.action.cancel'),
            autoFocusButton: 'ok',
          })
          .then((confirmed) => {
            if (confirmed) {
              this.$store
                .dispatch('dumps/createBmcDump')
                .then(() => {
                  this.infoToast(
                    this.$t('pageDumps.toast.successStartBmcDump'),
                    {
                      title: this.$t(
                        'pageDumps.toast.successStartBmcDumpTitle',
                      ),
                      timestamp: true,
                    },
                  );
                  this.pollUntilDumpComplete();
                })
                .catch(({ message }) => this.errorToast(message));
            }
          });
      }
    },
    // Poll every 3s until the active task finishes and re-enables the button
    pollUntilDumpComplete() {
      const poll = setInterval(async () => {
        await this.$store.dispatch('dumps/checkActiveDumpTasks');
        if (!this.hasActiveDumpTask) {
          clearInterval(poll);
          this.$store.dispatch('dumps/getAllDumps');
        }
      }, 3000);
    },
    showConfirmationModal() {
      this.$bvModal.show('modal-confirmation');
    },
    createSystemDump() {
      this.$store
        .dispatch('dumps/createSystemDump')
        .then(() =>
          this.infoToast(this.$t('pageDumps.toast.successStartSystemDump'), {
            title: this.$t('pageDumps.toast.successStartSystemDumpTitle'),
            timestamp: true,
          }),
        )
        .catch(({ message }) => this.errorToast(message));
    },
  },
};
</script>
<style scoped>
.dumps-form-inline {
  display: flex;
  align-items: center;
}

.form-label {
  color: #fff;
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
  margin-right: 0.5rem;
}

.form-select {
  min-width: 150px;
  max-width: 200px;
  background: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Cpath fill='%233f3f3f' d='M2 0L0 2h4zm0 5L0 3h4z'/%3E%3C/svg%3E")
    right 0.75rem center / 8px 10px no-repeat rgb(255, 255, 255);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  color: #333;
  font-size: 0.875rem;
  padding: 0.375rem 0.75rem;
  margin-right: 0.75rem;
}

.form-select:focus {
  background: #fff;
  border-color: rgba(255, 255, 255, 0.8);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.25);
}

.btn-initiate {
  background: linear-gradient(90deg, #d99b51 0%, #cb2026 100%);
  border: none;
  color: #fff;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.btn-initiate:hover {
  background: linear-gradient(90deg, #c8894a 0%, #b61d23 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.btn-initiate:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.25);
}

.btn-initiate:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* Responsive behavior */
@media (max-width: 768px) {
  .dumps-form-inline .d-flex {
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .form-label {
    width: 100%;
    margin-bottom: 0.25rem;
  }

  .form-select {
    flex: 1;
    min-width: 120px;
    margin-right: 0.5rem;
  }

  .btn-initiate {
    flex-shrink: 0;
  }
}
</style>
