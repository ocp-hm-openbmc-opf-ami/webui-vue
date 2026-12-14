<template>
  <b-modal
    id="modal-role-group"
    ref="modal"
    data-test-id="modalAddRoleGroup-modal-roleGroup"
    hide-footer
    size="md"
    content-class="ldap-modal-card"
    @ok="onOk"
    @hidden="resetForm"
  >
    <template #modal-title>
      <span
        class="d-flex align-items-center"
        data-test-id="modalAddRoleGroup-title-modal"
      >
        <span
          v-if="roleGroup"
          data-test-id="modalAddRoleGroup-text-editRoleGroup"
          >{{ $t('pageLdap.modal.editRoleGroup') }}</span
        >
        <span v-else data-test-id="modalAddRoleGroup-text-addNewRoleGroup">{{
          $t('pageLdap.modal.addNewRoleGroup')
        }}</span>

        <b-icon-question-circle
          v-b-tooltip.click
          data-test-id="modalAddRoleGroup-icon-helpToggle"
          :title="$t('pageLdap.addRoleGroupHelpToggle')"
          class="help-toggle-icon ml-2"
          style="cursor: pointer; vertical-align: middle"
          @click.stop="showHelp = !showHelp"
        />
      </span>
    </template>
    <div class="ldap-modal-body">
      <b-form
        id="role-group"
        data-test-id="modalAddRoleGroup-container-roleGroupForm"
        @submit.prevent="handleSubmit"
      >
        <div class="mb-3">
          <template v-if="roleGroup !== null">
            <div class="ldap-modal-field">
              <label
                class="ldap-modal-label"
                data-test-id="modalAddRoleGroup-label-groupName"
                >{{ $t('pageLdap.modal.groupName') }}</label
              >
              <div
                class="ldap-modal-value"
                data-test-id="modalAddRoleGroup-value-groupName"
              >
                {{ form.groupName }}
              </div>
            </div>
          </template>
          <template v-else>
            <b-form-group
              label-for="role-group-name"
              class="ldap-modal-form-group"
              data-test-id="modalAddRoleGroup-group-groupName"
            >
              <template #label>
                <span
                  class="d-flex align-items-center"
                  data-test-id="modalAddRoleGroup-label-groupName"
                >
                  {{ $t('pageLdap.modal.groupName') }}
                  <b-icon-question-circle
                    v-if="showHelp"
                    v-b-tooltip.hover
                    data-test-id="modalAddRoleGroup-icon-groupNameHelp"
                    :title="$t('pageLdap.groupNameHelp')"
                    class="ml-1"
                  />
                </span>
              </template>
              <b-form-input
                id="role-group-name"
                v-model="form.groupName"
                data-test-id="modalAddRoleGroup-input-roleGroupName"
                :state="getValidationState($v.form.groupName)"
                class="ldap-modal-input"
                @input="$v.form.groupName.$touch()"
              />
              <b-form-invalid-feedback
                role="alert"
                data-test-id="modalAddRoleGroup-text-groupNameInvalid"
              >
                {{ $t('global.form.fieldRequired') }}
              </b-form-invalid-feedback>
            </b-form-group>
          </template>
        </div>
        <div class="mb-3">
          <b-form-group
            label-for="privilege"
            class="ldap-modal-form-group"
            data-test-id="modalAddRoleGroup-group-groupPrivilege"
          >
            <template #label>
              <span
                class="d-flex align-items-center"
                data-test-id="modalAddRoleGroup-label-groupPrivilege"
              >
                {{ $t('pageLdap.modal.groupPrivilege') }}
                <b-icon-question-circle
                  v-if="showHelp"
                  v-b-tooltip.hover
                  data-test-id="modalAddRoleGroup-icon-groupPrivilegeHelp"
                  :title="$t('pageLdap.groupPrivilegeHelp')"
                  class="ml-1"
                />
              </span>
            </template>
            <b-form-select
              id="privilege"
              v-model="form.groupPrivilege"
              data-test-id="modalAddRoleGroup-select-privilege"
              :options="accountRoles"
              :state="getValidationState($v.form.groupPrivilege)"
              class="ldap-modal-input"
              @input="$v.form.groupPrivilege.$touch()"
            >
              <template v-if="!roleGroup" #first>
                <b-form-select-option :value="null" disabled>
                  {{ $t('global.form.selectAnOption') }}
                </b-form-select-option>
              </template>
            </b-form-select>
            <b-form-invalid-feedback
              role="alert"
              data-test-id="modalAddRoleGroup-text-groupPrivilegeInvalid"
            >
              {{ $t('global.form.fieldRequired') }}
            </b-form-invalid-feedback>
          </b-form-group>
        </div>
        <div class="ldap-modal-footer">
          <div class="d-flex justify-content-end gap-2">
            <button
              data-test-id="modalAddRoleGroup-button-closeModal"
              type="button"
              class="ldap-modal-btn ldap-modal-btn-cancel"
              @click="closeModal"
            >
              <icon-cancel class="me-1" />
              <span>{{ $t('global.action.cancel') }}</span>
            </button>
            <b-button
              data-test-id="modalAddRoleGroup-button-submit"
              variant="primary"
              form="role-group"
              type="submit"
              class="ldap-modal-btn ldap-modal-btn-primary btn-add"
            >
              <template v-if="roleGroup">
                <icon-save class="me-1" />
                <span>{{ $t('global.action.save') }}</span>
              </template>
              <template v-else>
                <icon-add class="me-1" />
                <span>{{ $t('global.action.add') }}</span>
              </template>
            </b-button>
          </div>
        </div>
      </b-form>
    </div>
  </b-modal>
</template>

<script>
import { required, requiredIf } from 'vuelidate/lib/validators';
import VuelidateMixin from '@/components/Mixins/VuelidateMixin.js';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconCancel from '@carbon/icons-vue/es/rule--cancelled/20';
import IconAdd from '@carbon/icons-vue/es/add--alt/20';

export default {
  components: { IconSave, IconCancel, IconAdd },
  mixins: [VuelidateMixin],
  props: {
    roleGroup: {
      type: Object,
      default: null,
      validator: (prop) => {
        if (prop === null) return true;
        return (
          Object.prototype.hasOwnProperty.call(prop, 'groupName') &&
          Object.prototype.hasOwnProperty.call(prop, 'groupPrivilege')
        );
      },
    },
  },
  data() {
    return {
      form: {
        groupName: null,
        groupPrivilege: null,
      },
      showHelp: false,
    };
  },
  computed: {
    accountRoles() {
      return this.$store.getters['userManagement/accountRoles'];
    },
  },
  watch: {
    roleGroup: function (value) {
      if (value === null) return;
      this.form.groupName = value.groupName;
      this.form.groupPrivilege = value.groupPrivilege;
    },
  },
  validations() {
    return {
      form: {
        groupName: {
          required: requiredIf(function () {
            return !this.roleGroup;
          }),
        },
        groupPrivilege: {
          required,
        },
      },
    };
  },
  methods: {
    handleSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;
      this.$emit('ok', {
        addNew: !this.roleGroup,
        groupName: this.form.groupName,
        groupPrivilege: this.form.groupPrivilege,
      });
      this.closeModal();
    },
    closeModal() {
      this.$nextTick(() => {
        this.$refs.modal.hide();
      });
    },
    resetForm() {
      this.form.groupName = null;
      this.form.groupPrivilege = null;
      this.$v.$reset();
      this.$emit('hidden');
    },
    onOk(bvModalEvt) {
      // prevent modal close
      bvModalEvt.preventDefault();
      this.handleSubmit();
    },
  },
};
</script>

<style lang="scss" src="./Ldap.scss"></style>
