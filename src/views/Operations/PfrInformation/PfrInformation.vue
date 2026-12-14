<template>
  <b-container fluid="xl">
    <div class="pfr-page-header">
      <page-title
        :custom-title="$t('pagePfrInformation.title')"
        :description="$t('pagePfrInformation.description')"
      />
    </div>

    <div class="pfr-section" data-test-id="pfrInformation-card-pfrInformation">
      <div class="pfr-section-header">
        <icon-info-square class="mr-2" />
        <h2 data-test-id="pfrInformation-text-title">
          {{ $t('pagePfrInformation.provisioningInformation') }}
        </h2>
        <info-tooltip
          class="pfr-section-help"
          variant="question"
          :title="$t('pagePfrInformation.helpText')"
          data-test-id="pfrInformation-tooltip-help"
        />
      </div>

      <div class="pfr-section-content">
        <div class="pfr-card-grid">
          <section
            v-for="group in pfrGroups"
            :key="group.key"
            class="pfr-card"
            :data-test-id="`pfrInformation-card-${group.key}`"
          >
            <h3 class="pfr-card-header">
              {{ group.title }}
            </h3>
            <dl class="pfr-card-body">
              <div
                v-for="item in group.items"
                :key="item.key"
                class="pfr-row"
                :data-test-id="`pfrInformation-row-${item.key}`"
              >
                <dt>{{ item.label }}</dt>
                <dd :data-test-id="`pfrInformation-text-${item.key}`">
                  {{ item.value }}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  </b-container>
</template>

<script>
import PageTitle from '@/components/Global/PageTitle';
import InfoTooltip from '@/components/Global/InfoTooltip';
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import IconInfoSquare from '@carbon/icons-vue/es/information/20';

const PROVISIONING_STATUS_KEYS = {
  NotProvisioned: 'notProvisioned',
  ProvisionedButNotLocked: 'provisioned',
  ProvisionedAndLocked: 'provisionedAndLocked',
};

export default {
  name: 'PfrInformation',
  components: { PageTitle, InfoTooltip, IconInfoSquare },
  mixins: [LoadingBarMixin, BVToastMixin],
  beforeRouteLeave(to, from, next) {
    this.hideLoader();
    next();
  },
  computed: {
    pfrInformation() {
      return this.$store.getters['pfrInformation/pfrInformation'];
    },
    pfrGroups() {
      const info = this.pfrInformation;
      const createItems = (items) =>
        items.map(([key, value]) => ({
          key,
          label: this.$t(`pagePfrInformation.${key}`),
          value: this.displayValue(value),
        }));

      return [
        ...(process.env.VUE_APP_ONETREE_INTEL_PFR_ENABLED === 'true'
          ? [
              {
                key: 'provisioning',
                title: this.$t('pagePfrInformation.groups.provisioning'),
                items: createItems([
                  ['provisionStatus', this.provisioningStatusLabel],
                  ['platformState', info.platformState],
                ]),
              },
            ]
          : []),
        ...(process.env.VUE_APP_ONETREE_AMI_PFR_ENABLED === 'true'
          ? [
              {
                key: 'provisioning',
                title: this.$t('pagePfrInformation.groups.provisioning'),
                items: createItems([
                  ['provisionStatus', this.provisioningStatusLabel],
                  [
                    'BIOSProvisioned',
                    this.formatProvisionedValue(info.BIOSProvisioned),
                  ],
                  [
                    'BMCProvisioned',
                    this.formatProvisionedValue(info.BMCProvisioned),
                  ],
                ]),
              },
            ]
          : []),
        {
          key: 'cpld',
          title: this.$t('pagePfrInformation.groups.cpld'),
          items: createItems([
            ['cpldReleaseVersion', info.cpldReleaseVersion],
            ['cpldSvn', info.cpldSvn],
          ]),
        },
        {
          key: 'pch',
          title: this.$t('pagePfrInformation.groups.pch'),
          items: createItems([
            ['pchActiveVersion', info.pchActiveVersion],
            ['pchActiveSvn', info.pchActiveSvn],
            ['pchRecoveryVersion', info.pchRecoveryVersion],
            ['pchRecoverySvn', info.pchRecoverySvn],
          ]),
        },
        {
          key: 'bmc',
          title: this.$t('pagePfrInformation.groups.bmc'),
          items: createItems([
            ['bmcActiveVersion', info.bmcActiveVersion],
            ['bmcActiveSvn', info.bmcActiveSvn],
            ['bmcRecoveryVersion', info.bmcRecoveryVersion],
            ['bmcRecoverySvn', info.bmcRecoverySvn],
          ]),
        },
      ];
    },
    provisioningStatusLabel() {
      const status = this.pfrInformation.provisioningStatus;
      const key = PROVISIONING_STATUS_KEYS[status];
      return key ? this.$t(`pagePfrInformation.status.${key}`) : status;
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('pfrInformation/getPfrInformation')
      .catch(({ message }) => this.errorToast(message))
      .finally(() => this.endLoader());
  },
  methods: {
    formatProvisionedValue(value) {
      return typeof value === 'boolean' ? (value ? 'True' : 'False') : value;
    },
    displayValue(value) {
      return value === null || value === undefined || value === ''
        ? '--'
        : value;
    },
  },
};
</script>

<style lang="scss" scoped>
.pfr-page-header {
  background: linear-gradient(90deg, #466d89 0%, #3b5d6b 100%);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(65, 111, 137, 0.22);
  color: #fff;
  margin: 1.5rem 0;
  padding: 1rem 1.5rem;

  ::v-deep .page-title {
    margin: 0;

    h1 {
      color: #fff;
      font-size: 1.2rem;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 0.35rem;
    }

    p {
      color: #eaf2fa;
      font-size: 1rem;
      line-height: 1.4;
      margin: 0;
      max-width: 72ch;
    }
  }
}

.pfr-section {
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 10px 36px rgba(65, 111, 137, 0.26);
  margin-bottom: 1.25rem;
  overflow: hidden;
}

.pfr-section-header {
  align-items: center;
  background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
  color: #fff;
  display: flex;
  min-height: 44px;
  padding: 0.5rem 0.875rem;

  h2 {
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0;
  }

  .pfr-section-help {
    color: #fff;
    margin-left: auto;
  }
}

.pfr-section-content {
  padding: 0.75rem;
}

.pfr-card-grid {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}

.pfr-card {
  background: #fff;
  border: 1px solid #e6ebef;
  border-radius: 10px;
  min-width: 0;
}

.pfr-card-header {
  background: #f2f6f8;
  border-bottom: 1px solid #e6ebef;
  color: #416f89;
  font-size: 0.95rem;
  font-weight: 700;
  margin: 0;
  padding: 0.7rem 0.875rem;
}

.pfr-card-body {
  margin: 0;
  padding: 0.35rem 0.875rem;
}

.pfr-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  justify-content: space-between;
  padding: 0.65rem 0;

  & + & {
    border-top: 1px solid #edf0f2;
  }

  dt {
    color: #416f89;
    flex: 1 1 55%;
    font-size: 0.8rem;
    font-weight: 600;
    margin: 0;
  }

  dd {
    color: #222;
    flex: 1 1 45%;
    font-size: 0.85rem;
    margin: 0;
    text-align: right;
    word-break: break-word;
  }
}

@media (max-width: 768px) {
  .pfr-page-header {
    border-radius: 12px;
    margin: 4rem 0 1rem;
    padding: 1rem;
  }

  .pfr-section-content {
    padding: 0.6rem;
  }

  .pfr-card-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 420px) {
  .pfr-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.25rem;

    dd {
      text-align: left;
    }
  }
}
</style>
