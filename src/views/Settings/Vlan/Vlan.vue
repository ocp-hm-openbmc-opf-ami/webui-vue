<template>
  <b-container fluid="xl">
    <!-- Header Section (Network style) -->
    <!-- <div class="vlan-header">
      <div class="vlan-header-content">
        <div class="d-flex justify-content-between align-items-start w-100">
          <div class="vlan-header-left">
            <div class="d-flex align-items-center">
              <h1>
                {{ $t('appPageTitle.vlan') || 'VLAN' }}
              </h1>
              <b-icon-question-circle
                class="help-toggle-icon ml-2"
                aria-label="Toggle help"
                :title="$t('pageVlan.helpToggleMessage') || 'Toggle help'"
                font-scale="1"
                @click="toggleFieldHelp"
              />
            </div>
            <p class="header-description mb-0">
              {{
                $t('pageVlan.headerDescription') ||
                'Manage VLAN configurations and network segmentation'
              }}
            </p>
          </div>
          <div class="vlan-header-right">
            <div class="vlan-stats-cards d-flex">
              <div class="ldap-status-card enabled">
                <div class="ldap-status-content">
                  <div class="ldap-status-title">
                    {{ $t('pageVlan.total') || 'TOTAL' }}
                  </div>
                  <div class="ldap-status-desc">{{ totalVlans }}</div>
                </div>
              </div>
              <div class="ldap-status-card unsecured">
                <div class="ldap-status-content">
                  <div class="ldap-status-title">
                    {{ $t('pageVlan.active') || 'ACTIVE' }}
                  </div>
                  <div class="ldap-status-desc">{{ activeVlans }}</div>
                </div>
              </div>
              <div class="ldap-status-card missing">
                <div class="ldap-status-content">
                  <div class="ldap-status-title">
                    {{ $t('pageVlan.inactive') || 'INACTIVE' }}
                  </div>
                  <div class="ldap-status-desc">{{ inactiveVlans }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
 -->
    <!-- Add VLAN Configuration Form (above tabs for better UX) -->
    <vlan-add-form :tab-id="tabId" :show-field-help="showFieldHelp" />

    <!-- Interface tabs with Network styling -->
    <div v-show="filteredTabData.length > 0">
      <b-card class="vlan-tabs-row" data-test-id="vlan-tabs-interfaceTabs">
        <div class="vlan-tabs-group">
          <button
            v-for="(data, index) in filteredTabData"
            :key="data.Id"
            :data-test-id="`vlan-button-getTabIndex-${index}`"
            class="vlan-tab-btn"
            :class="{ active: activeTabIndex === index }"
            @click="getTabIndex(data.Id, index)"
          >
            <span class="vlan-tab-label">{{ data.Id }}</span>
          </button>
        </div>
      </b-card>

      <!-- Tab Content -->
      <div
        v-for="(data, index) in filteredTabData"
        v-show="activeTabIndex === index"
        :key="data.Id"
        :data-test-id="`vlan-section-vlanList-${index}`"
      >
        <vlan-list-table :tab-id="data.Id" :show-field-help="showFieldHelp" />
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-show="filteredTabData.length === 0"
      class="vlan-card"
      data-test-id="vlan-container-emptyState"
    >
      <div class="vlan-card-content text-center py-5">
        <b-icon-diagram3
          class="empty-icon mb-3"
          style="font-size: 3rem; color: #6c757d"
        />
        <h3 class="mb-2" data-test-id="vlan-title-noVlansFound">
          {{ $t('pageVlan.noVlansFound') || 'No VLANs Found' }}
        </h3>
        <p class="text-muted" data-test-id="vlan-text-noVlansMessage">
          {{
            $t('pageVlan.noVlansMessage') ||
            'No VLAN configurations are available at the moment.'
          }}
        </p>
      </div>
    </div>
  </b-container>
</template>

<script>
import LoadingBarMixin, { loading } from '@/components/Mixins/LoadingBarMixin';
import VlanListTable from './VlanListTable.vue';
import VlanAddForm from './VlanAddForm.vue';
import { mapState } from 'vuex';

export default {
  name: 'Vlan',
  components: {
    VlanListTable,
    VlanAddForm,
  },
  mixins: [LoadingBarMixin],
  props: {
    showFieldHelp: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      loading,
      tabIndex: 0,
      tabId: '',
      tabData: [],
      activeTabIndex: 0,
      searchQuery: '',
    };
  },
  computed: {
    ...mapState('vlan', ['vlanAllData']),
    filteredTabData() {
      if (!this.searchQuery) return this.tabData;
      return this.tabData.filter((data) =>
        data.Id.toLowerCase().includes(this.searchQuery.toLowerCase()),
      );
    },
    totalVlans() {
      return this.tabData.length;
    },
    activeVlans() {
      return this.tabData.filter((data) => data.VLANEnable).length;
    },
    inactiveVlans() {
      return this.tabData.filter((data) => !data.VLANEnable).length;
    },
  },
  watch: {
    vlanAllData() {
      this.tabData = [];
      this.vlanAllData.map((data) => {
        if (!data.Id.includes('usb') && !data.Id.includes('_')) {
          this.tabData.push(data);
        }
      });
      // Set initial tab if data exists
      if (this.tabData.length > 0) {
        this.getTabIndex(this.tabData[0].Id, 0);
      }
    },
  },
  created() {
    this.startLoader();
    Promise.all([this.$store.dispatch('vlan/getEthernetData')]).finally(() =>
      this.endLoader(),
    );
  },
  methods: {
    getTabIndex(id, selectedIndex) {
      this.tabIndex = selectedIndex;
      this.tabId = id;
      this.activeTabIndex = selectedIndex;
    },
  },
};
</script>

<style lang="scss" scoped>
@import './VlanSettings.scss';
</style>
