<template>
  <b-container fluid="xl" data-test-id="pamOrder-container-page">
    <div class="main-container">
      <!-- Main Header -->
      <div class="main-header" data-test-id="pamOrder-section-header">
        <div class="header-content">
          <div class="header-title-block">
            <h1 data-test-id="pamOrder-header-title">
              {{ $t('appPageTitle.pam') }}
            </h1>
            <div
              class="header-subtitle"
              data-test-id="pamOrder-text-description"
            >
              {{ $t('pagePamOrder.headerDescription') }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content Section -->
    <div class="pam-order-section" data-test-id="pamOrder-section-pamOrder">
      <div class="pam-order-card" data-test-id="pamOrder-card-pamOrder">
        <div class="pam-order-card-header">
          <h2
            class="pam-order-card-title"
            data-test-id="pamOrder-title-pamConfiguration"
          >
            <icon-security />
            {{ $t('appPageTitle.pam') }} Configuration
          </h2>
        </div>

        <div class="pam-order-card-content">
          <!-- Alert Section -->
          <b-row class="d-flex justify-content-center">
            <b-col sm="12" md="12">
              <alert
                v-if="samePamOrder"
                show
                variant="warning"
                :small="true"
                class="mt-4"
                data-test-id="pamOrder-alert-samePamOrder"
              >
                <p
                  class="col-form-label"
                  data-test-id="pamOrder-text-samePamOrder"
                >
                  {{ $t('pagePamOrder.samePamOrder') }}
                </p>
              </alert>
            </b-col>
          </b-row>

          <!-- Info Message -->
          <transition name="fade">
            <div class="pam-info-section" data-test-id="pamOrder-banner-info">
              <b-icon
                icon="info-circle-fill"
                variant="info"
                data-test-id="pamOrder-icon-info"
              ></b-icon>
              <span
                class="pam-info-text"
                data-test-id="pamOrder-text-informationMessage"
              >
                {{ $t('pagePamOrder.informationMessage') }}
              </span>
            </div>
          </transition>

          <!-- Draggable PAM List -->
          <div
            class="pam-list-container"
            data-test-id="pamOrder-container-list"
          >
            <draggable
              v-model="pamList"
              class="pam-list"
              tag="ul"
              v-bind="dragOptions"
              data-test-id="pamOrder-list-pamOrder"
              @start="isDragging = true"
              @end="isDragging = false"
            >
              <transition-group
                type="transition"
                name="flip-list"
                data-test-id="pamOrder-container-items"
              >
                <li
                  v-for="(name, index) in pamList"
                  :key="name"
                  class="pam-list-item"
                  :data-test-id="`pamOrder-item-${name}`"
                >
                  <div class="pam-item-content">
                    <span
                      class="pam-item-number"
                      :data-test-id="`pamOrder-value-position-${name}`"
                      >{{ index + 1 }}</span
                    >
                    <span
                      class="pam-item-name"
                      :data-test-id="`pamOrder-label-name-${name}`"
                    >
                      {{ name.includes('LDAP') ? 'LDAP/AD' : name }}
                    </span>
                    <icon-drag
                      class="pam-drag-icon"
                      :data-test-id="`pamOrder-handle-drag-${name}`"
                    />
                  </div>
                </li>
              </transition-group>
            </draggable>
          </div>
        </div>

        <!-- Action Section -->
        <div class="action-buttons">
          <b-button
            data-test-id="pamOrder-button-onSave"
            variant="primary"
            :disabled="isButtonDisable"
            @click="onSave"
          >
            <icon-save />
            {{ $t('global.action.save') }}
          </b-button>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import draggable from 'vuedraggable';
import { mapState } from 'vuex';
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import IconSave from '@carbon/icons-vue/es/save/20';
import IconSecurity from '@carbon/icons-vue/es/security/20';
import IconDrag from '@carbon/icons-vue/es/drag--vertical/20';
import Alert from '@/components/Global/Alert';
import { privilegesId } from '@/store/modules/GlobalStore';
import { mapGetters } from 'vuex';

export default {
  name: 'PamOrder',
  components: {
    draggable,
    IconSave,
    IconSecurity,
    IconDrag,
    Alert,
  },
  mixins: [LoadingBarMixin, BVToastMixin],
  data() {
    return {
      loading,
      pamList: [],
      initialPamList: [], // To store the initial order
      samePamOrder: false,
    };
  },
  computed: {
    ...mapState('pamOrder', ['pamOrderListData']),
    ...mapGetters('global', ['userPrivilege']),
    isButtonDisable() {
      return this.userPrivilege !== privilegesId.admin;
    },
    dragOptions() {
      return {
        animation: 0,
        group: 'description',
        disabled: false,
        ghostClass: 'ghost',
      };
    },
  },
  watch: {
    pamOrderListData() {
      this.pamOrderlist();
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('pamOrder/getPamOrderData')
      .finally(() => {
        this.endLoader();
      })
      .catch(({ message }) => this.errorToast(message));
  },
  methods: {
    onSave() {
      if (
        JSON.stringify(this.pamList) !== JSON.stringify(this.initialPamList)
      ) {
        this.$store
          .dispatch('pamOrder/updatePamOrderData', this.pamList)
          .then((success) => this.successToast(success))
          .catch(({ message }) => this.errorToast(message));
      } else {
        this.samePamOrder = true;
        setTimeout(() => {
          this.samePamOrder = false;
        }, 3000); // Show same pam order Configuration information for 3 seconds.
      }
    },
    pamOrderlist() {
      this.pamList = this.$store.getters['pamOrder/getPamOrderData'].map(
        (name) => name,
      );
      this.initialPamList = [...this.pamList]; // Store the initial order
    },
  },
};
</script>

<style lang="scss" scoped>
@import './PamOrder.module.scss';

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
