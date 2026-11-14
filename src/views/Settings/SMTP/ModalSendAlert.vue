<template>
  <b-modal
    id="modal-send-alert"
    ref="modal"
    size="lg"
    modal-class="smtp-modal"
    data-test-id="modalSendAlert-modal"
    @hidden="resetForm"
  >
    <template #modal-title>
      <div
        class="d-flex align-items-center"
        data-test-id="modalSendAlert-title-alertDestination"
      >
        <icon-email class="mr-2" />
        {{ $t('pageSmtp.alertDestination') }}
        <b-icon-question-circle
          v-b-tooltip.hover
          data-test-id="modalSendAlert-icon-helpToggle"
          :title="$t('pageSmtp.helpToggle')"
          class="help-toggle-icon ml-2"
          @click.stop="showHelp = !showHelp"
        />
      </div>
    </template>
    <b-form
      id="form-alert"
      data-test-id="modalSendAlert-container-form"
      @submit.prevent="sendTestAlert"
    >
      <b-container fluid>
        <b-row>
          <div class="smtp-col">
            <label
              for="subject"
              class="d-flex align-items-center"
              data-test-id="modalSendAlert-label-subject"
            >
              {{ $t('pageSmtp.modal.subject') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="modalSendAlert-icon-subjectHelp"
                :title="$t('pageSmtp.subjectHelp')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-group label-for="subject">
              <b-form-input
                id="subject"
                v-model="subject"
                data-test-id="modalSendAlert-input-subject"
                type="text"
                :state="getValidationState($v.subject)"
                @input="$v.subject.$touch()"
              />
              <b-form-invalid-feedback
                role="alert"
                data-test-id="modalSendAlert-text-subjectInvalid"
              >
                <template v-if="!$v.subject.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
              </b-form-invalid-feedback>
            </b-form-group>
          </div>
        </b-row>
        <b-row>
          <div class="smtp-col">
            <label
              for="mailContent"
              class="d-flex align-items-center"
              data-test-id="modalSendAlert-label-mailContent"
            >
              {{ $t('pageSmtp.modal.mailContent') }}
              <b-icon-question-circle
                v-if="showHelp"
                v-b-tooltip.hover
                data-test-id="modalSendAlert-icon-mailContentHelp"
                :title="$t('pageSmtp.mailContentHelp')"
                class="ml-1 align-middle"
              />
            </label>
            <b-form-group label-for="mailContent">
              <b-form-textarea
                id="mailContent"
                v-model="mailContent"
                data-test-id="modalSendAlert-textarea-mailContent"
                type="text"
                rows="4"
                :state="getValidationState($v.mailContent)"
                @input="$v.mailContent.$touch()"
              ></b-form-textarea>
              <b-form-invalid-feedback
                role="alert"
                data-test-id="modalSendAlert-text-mailContentInvalid"
              >
                <template v-if="!$v.mailContent.required">
                  {{ $t('global.form.fieldRequired') }}
                </template>
              </b-form-invalid-feedback>
            </b-form-group>
          </div>
        </b-row>
      </b-container>
    </b-form>
    <template #modal-footer="{ cancel }">
      <b-button
        data-test-id="modalSendAlert-button-cancel"
        variant="secondary"
        @click="cancel()"
      >
        <icon-close class="mr-1" />
        {{ $t('global.action.cancel') }}
      </b-button>
      <b-button
        data-test-id="modalSendAlert-button-submit"
        form="form-alert"
        type="submit"
        variant="primary"
        @click="onOk"
      >
        <icon-send class="mr-1" />
        {{ $t('global.action.send') }}
      </b-button>
    </template>
  </b-modal>
</template>

<script>
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import { required } from 'vuelidate/lib/validators';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconEmail from '@carbon/icons-vue/es/send--alt/20';
import IconSend from '@carbon/icons-vue/es/send--alt--filled/20';
import IconClose from '@carbon/icons-vue/es/close/20';

export default {
  components: {
    IconEmail,
    IconSend,
    IconClose,
  },
  mixins: [VuelidateMixin, BVToastMixin, LoadingBarMixin],
  data() {
    return {
      subject: 'Sample Mail',
      mailContent: 'Hi, This is just a sample mail!',
      showHelp: false,
    };
  },
  validations() {
    return {
      subject: {
        required,
      },
      mailContent: {
        required,
      },
    };
  },
  methods: {
    sendTestAlert() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      const data = {
        Subject: this.subject,
        MailContent: this.mailContent,
      };
      this.startLoader();
      this.$store
        .dispatch('smtp/sendTestAlert', data)
        .then((success) => {
          this.successToast(success);
        })
        .catch(({ message }) => {
          this.errorToast(message);
        })
        .finally(() => {
          this.endLoader();
          this.closeModal();
        });
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.sendTestAlert();
    },
    resetForm() {
      this.subject = 'Sample Mail';
      this.mailContent = 'Hi, This is just a sample mail!';
    },
  },
};
</script>
<style scoped lang="scss">
@import './smtpSettings.scss';
</style>
