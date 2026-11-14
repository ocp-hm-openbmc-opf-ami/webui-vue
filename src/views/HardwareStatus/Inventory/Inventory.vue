<template>
  <div class="inventory-page" data-test-id="inventory-container-page">
    <!-- Page Header -->
    <div class="page-header" data-test-id="inventory-header-page">
      <div class="header-title">
        <div class="header-left">
          <h1 data-test-id="inventory-title-page">
            {{ $t('appPageTitle.inventory') }}
          </h1>
          <div class="description" data-test-id="inventory-text-description">
            {{ $t('pageInventory.pageDescription') }}
          </div>
        </div>
      </div>
      <div class="header-stats">
        <div
          v-for="stat in statsData"
          :key="stat.id"
          :class="['stat-card', stat.type]"
          :data-test-id="`inventory-statCard-${stat.id}`"
        >
          <span
            class="stat-value"
            :data-test-id="`inventory-value-${stat.id}`"
            >{{ stat.value }}</span
          >
          <span
            class="stat-label"
            :data-test-id="`inventory-label-${stat.id}`"
            >{{ stat.label }}</span
          >
        </div>
      </div>
    </div>

    <!-- Quick Links Section -->
    <div class="quick-links-container">
      <div
        class="quick-links-section"
        data-test-id="inventory-section-quickLinks"
      >
        <div class="info-header">
          <h2 data-test-id="inventory-header-quickLinks">
            {{ $t('pageInventory.quicklinkTitle') }}
          </h2>
        </div>
        <div class="links-content">
          <a
            v-for="item in visibleLinks"
            :key="item.id"
            :href="item.href"
            class="quick-link"
            :class="{ active: activeSection === item.id }"
            :data-test-id="`inventory-link-${item.id}`"
            @click="handleClick($event, item.id)"
          >
            <led-icon v-if="item.id === 'led'" class="icon" />
            <chip-icon v-else-if="item.id === 'system'" class="icon" />
            <server-icon v-else-if="item.id === 'bmc'" class="icon" />
            <list-icon v-else-if="item.id === 'chassis'" class="icon" />
            {{ item.linkText }}
          </a>
        </div>
      </div>
    </div>

    <!-- Main Content Sections -->
    <div class="content-sections">
      <!-- LED Control Section -->
      <div
        id="led"
        class="content-section"
        data-test-id="inventory-section-led"
      >
        <h2 data-test-id="inventory-header-led">
          <led-icon class="icon" />{{
            $t('pageInventory.systemIndicator.sectionTitle')
          }}
        </h2>
        <service-indicator />
      </div>

      <!-- System Section -->
      <div
        id="system"
        class="content-section"
        data-test-id="inventory-section-system"
      >
        <h2 data-test-id="inventory-header-system">
          <chip-icon class="icon" /> {{ $t('pageInventory.system') }}
        </h2>
        <table-system
          v-if="isSystemInventoryEnabled"
          ref="system"
          class="data-table"
        />
      </div>

      <!-- BMC Manager Section -->
      <div
        id="bmc"
        class="content-section"
        data-test-id="inventory-section-bmc"
      >
        <h2 data-test-id="inventory-header-bmc">
          <server-icon class="icon" /> {{ $t('pageInventory.bmcManager') }}
        </h2>
        <table-bmc-manager ref="bmc" class="data-table" />
      </div>

      <!-- Chassis Section -->
      <div
        id="chassis"
        class="content-section"
        data-test-id="inventory-section-chassis"
      >
        <h2 class="section-title" data-test-id="inventory-header-chassis">
          <list-icon class="icon" />
          {{ $t('pageInventory.chassis') }}
        </h2>
        <table-chassis ref="chassis" class="data-table" />
      </div>
    </div>
  </div>
</template>

<script>
import TableSystem from './InventoryTableSystem';
import TableBmcManager from './InventoryTableBmcManager';
import TableChassis from './InventoryTableChassis';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import JumpLinkMixin from '@/components/Mixins/JumpLinkMixin';
import FeatureMixin, { deviceName } from '@/components/Mixins/FeatureMixin';
import ServiceIndicator from './InventoryServiceIndicator';
import ChipIcon from '@carbon/icons-vue/lib/chip/20';
import LedIcon from '@carbon/icons-vue/lib/flash--filled/20';
import ServerIcon from '@carbon/icons-vue/lib/settings/20';
import ListIcon from '@carbon/icons-vue/lib/list--bulleted/20';
import { chunk } from 'lodash';

export default {
  components: {
    TableSystem,
    TableBmcManager,
    TableChassis,
    ServiceIndicator,
    ChipIcon,
    ServerIcon,
    ListIcon,
    LedIcon,
  },
  mixins: [LoadingBarMixin, JumpLinkMixin, FeatureMixin],
  beforeRouteLeave(to, from, next) {
    // Hide loader if user navigates away from page
    // before requests complete
    this.hideLoader();
    next();
  },
  data() {
    return {
      systemRecordCount: 0,
      bmcRecordCount: 0,
      chassisRecordCount: 0,
      activeSection: '',
      links: [
        {
          id: 'led',
          dataRef: 'led',
          href: '#led',
          linkText: this.$t('pageInventory.systemIndicator.sectionTitle'),
        },
        {
          id: 'system',
          dataRef: 'system',
          href: '#system',
          linkText: this.$t('pageInventory.system'),
        },
        {
          id: 'bmc',
          dataRef: 'bmc',
          href: '#bmc',
          linkText: this.$t('pageInventory.bmcManager'),
        },
        {
          id: 'chassis',
          dataRef: 'chassis',
          href: '#chassis',
          linkText: this.$t('pageInventory.chassis'),
        },
      ],
    };
  },
  computed: {
    statsData() {
      return [
        {
          id: 'systems',
          type: 'success',
          value: this.systemCount,
          label: 'Systems',
        },
        {
          id: 'bmc',
          type: 'warning',
          value: this.bmcCount,
          label: deviceName,
        },
        {
          id: 'chassis',
          type: 'error',
          value: this.chassisCount,
          label: 'Chassis',
        },
      ];
    },
    quicklinkColumns() {
      // Chunk links array to 3 array's to display 3 items per column
      return chunk(this.links, 3);
    },
    visibleLinks() {
      return this.links.filter(
        (item) => item.id !== 'system' || this.isSystemInventoryEnabled,
      );
    },
    systemCount() {
      return this.systemRecordCount;
    },
    bmcCount() {
      return this.bmcRecordCount;
    },
    isSystemInventoryEnabled() {
      return (
        process.env.VUE_APP_ONETREE_RTP_ENABLED === 'true' &&
        !this.isFeatureEnabled('VUE_APP_ONETREE_PSM_ENABLED')
      );
    },
    chassisCount() {
      return this.chassisRecordCount;
    },
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
    this.handleScroll(); // Initial check
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  created() {
    this.startLoader();
    const bmcManagerTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-bmc-manager-complete', (data) => {
        this.bmcRecordCount = data?.length || 1;
        resolve();
      });
    });
    const chassisTablePromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-chassis-complete', (data) => {
        this.chassisRecordCount = data?.length || 2;
        resolve();
      });
    });
    const serviceIndicatorPromise = new Promise((resolve) => {
      this.$root.$on('hardware-status-service-complete', () => resolve());
    });
    let systemTablePromise = Promise.resolve();
    if (this.isSystemInventoryEnabled) {
      systemTablePromise = new Promise((resolve) => {
        this.$root.$on('hardware-status-system-complete', (data) => {
          this.systemRecordCount = data?.length || 0;
          resolve();
        });
      });
    }
    // Combine all child component Promises to indicate
    // when page data load complete
    Promise.all([
      bmcManagerTablePromise,
      chassisTablePromise,
      serviceIndicatorPromise,
      systemTablePromise,
    ]).finally(() => this.endLoader());
  },
  methods: {
    handleScroll() {
      const sections = this.visibleLinks.map((link) =>
        document.getElementById(link.id),
      );
      const scrollPosition = window.scrollY + 100; // Offset for better UX

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          this.activeSection = this.visibleLinks[i].id;
          break;
        }
      }
    },
    handleClick(event, sectionId) {
      event.preventDefault();
      this.activeSection = sectionId;
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
  },
};
</script>
<style lang="scss" scoped src="./Inventory.scss"></style>
