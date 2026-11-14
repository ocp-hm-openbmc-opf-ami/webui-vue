<template>
  <b-container fluid="xl" class="mrt-page">
    <header class="mrt-header">
      <div class="mrt-header-content">
        <h1>{{ $t('appPageTitle.memoryResilienceTechnology') }}</h1>
        <p>{{ $t('pageMemoryResilienceTechnology.description') }}</p>
      </div>
      <div class="mrt-total">
        <span class="mrt-total-value">{{ rows.length }}</span>
        <span class="mrt-total-label">
          {{ $t('pageMemoryResilienceTechnology.totalDimms') }}
        </span>
      </div>
    </header>

    <section class="mrt-inventory">
      <div class="mrt-section-header">
        <h2>
          <icon-list class="mrt-section-icon" />
          {{ $t('appPageTitle.memoryResilienceTechnology') }}
        </h2>
      </div>

      <div class="mrt-section-body">
        <div v-if="scoreProfile" class="mrt-score-guide-card">
          <div class="mrt-score-guide-card-header">
            <h3 class="mrt-score-guide-heading">DIMM Score Information</h3>
          </div>
          <div class="mrt-score-guide-card-body">
            <div class="mrt-score-grid">
              <div
                v-for="range in scoreRanges"
                :key="range.score"
                class="mrt-score-item"
              >
                <div class="mrt-score-badge">{{ range.score }}</div>
                <div class="mrt-score-text">{{ range.description }}</div>
              </div>
            </div>
          </div>
        </div>

        <alert
          v-if="hasMixedManufacturers"
          variant="info"
          class="mrt-mixed-notice"
        >
          {{
            $t('pageMemoryResilienceTechnology.mixedManufacturers', {
              profile: $t(
                `pageMemoryResilienceTechnology.profiles.${scoreProfile}`,
              ),
            })
          }}
        </alert>

        <div :aria-busy="isLoading" aria-live="polite">
          <div v-if="isLoading" class="mrt-empty" role="status">
            <b-spinner :label="$t('pageMemoryResilienceTechnology.loading')" />
          </div>
          <p v-else-if="!rows.length" class="mrt-empty">
            {{ $t('global.table.emptyMessage') }}
          </p>
          <div v-else class="mrt-grid">
            <article
              v-for="(card, index) in dimmCards"
              :key="card.row.id || index"
              class="mrt-dimm"
              :class="`mrt-health-${card.status}`"
            >
              <!-- New Card Design -->
              <header class="mrt-dimm-header-new">
                <div class="mrt-header-top">
                  <div class="mrt-memory-icon">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="4"
                        y="8"
                        width="32"
                        height="24"
                        rx="2"
                        fill="#1b5e20"
                        stroke="#1b5e20"
                        stroke-width="1"
                      />
                      <rect
                        x="6"
                        y="14"
                        width="4"
                        height="12"
                        fill="#4caf50"
                        opacity="0.8"
                      />
                      <rect
                        x="12"
                        y="14"
                        width="4"
                        height="12"
                        fill="#4caf50"
                        opacity="0.8"
                      />
                      <rect
                        x="18"
                        y="14"
                        width="4"
                        height="12"
                        fill="#4caf50"
                        opacity="0.8"
                      />
                      <rect
                        x="24"
                        y="14"
                        width="4"
                        height="12"
                        fill="#4caf50"
                        opacity="0.8"
                      />
                      <rect
                        x="30"
                        y="14"
                        width="4"
                        height="12"
                        fill="#4caf50"
                        opacity="0.8"
                      />
                    </svg>
                  </div>
                  <div class="mrt-header-info">
                    <h3>{{ displayValue(card.row.id) }}</h3>
                    <div class="mrt-location">
                      <span class="mrt-location-icon">📍</span>
                      <span class="mrt-location-text">{{
                        displayValue(card.row.deviceLocator)
                      }}</span>
                    </div>
                  </div>
                  <span
                    :class="['mrt-health-badge', `mrt-health-${card.status}`]"
                  >
                    <span class="mrt-health-dot"></span>
                    {{
                      $t(
                        `pageMemoryResilienceTechnology.health.${card.statusKey}`,
                      )
                    }}
                  </span>
                </div>
              </header>

              <div class="mrt-dimm-body-new">
                <!-- Left Section: DIMM Score Only -->
                <div class="mrt-left-section">
                  <div class="mrt-score-circle">
                    <svg class="mrt-score-svg" viewBox="0 0 120 120">
                      <!-- Background circle -->
                      <circle
                        cx="60"
                        cy="60"
                        r="55"
                        fill="none"
                        stroke="#e0e0e0"
                        stroke-width="3"
                      />
                      <!-- Score circle -->
                      <circle
                        cx="60"
                        cy="60"
                        r="55"
                        fill="none"
                        :stroke="getScoreColor(card.status)"
                        stroke-width="5"
                        stroke-dasharray="345.575"
                        :stroke-dashoffset="calculateDashOffset(card.score)"
                        stroke-linecap="round"
                        style="transition: stroke-dashoffset 0.5s ease"
                      />
                    </svg>
                    <div class="mrt-score-text">
                      <strong class="mrt-score-value">{{
                        card.score === null ? '--' : card.score
                      }}</strong>
                      <span class="mrt-score-label">{{
                        $t('pageMemoryResilienceTechnology.columns.dimmScore')
                      }}</span>
                    </div>
                  </div>
                </div>

                <!-- Right Section: Manufacturer & Memory Topology -->
                <div class="mrt-right-section">
                  <div class="mrt-manufacturer-section">
                    <span class="mrt-manufacturer-label">
                      {{
                        $t(
                          'pageMemoryResilienceTechnology.columns.manufacturer',
                        )
                      }}:
                    </span>
                    <strong class="mrt-manufacturer-value">{{
                      displayValue(card.row.manufacturer)
                    }}</strong>
                  </div>
                  <div class="mrt-topology-card">
                    <div class="mrt-topology-card-header">
                      <h4 class="mrt-topology-title">Memory Topology</h4>
                    </div>
                    <div class="mrt-topology-card-body">
                      <div class="mrt-topology-grid">
                        <div class="mrt-topology-item">
                          <span class="mrt-topology-label">Socket:</span>
                          <span class="mrt-topology-value">{{
                            displayValue(card.row.socket)
                          }}</span>
                        </div>
                        <div class="mrt-topology-item">
                          <span class="mrt-topology-label">Controller:</span>
                          <span class="mrt-topology-value">{{
                            displayValue(card.row.memoryController)
                          }}</span>
                        </div>
                        <div class="mrt-topology-item">
                          <span class="mrt-topology-label">Channel:</span>
                          <span class="mrt-topology-value">{{
                            displayValue(card.row.channel)
                          }}</span>
                        </div>
                        <div class="mrt-topology-item">
                          <span class="mrt-topology-label">Slot:</span>
                          <span class="mrt-topology-value">{{
                            displayValue(card.row.slot)
                          }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  </b-container>
</template>

<script>
import BVToastMixin from '@/components/Mixins/BVToastMixin';
import LoadingBarMixin from '@/components/Mixins/LoadingBarMixin';
import Alert from '@/components/Global/Alert';
import IconList from '@carbon/icons-vue/es/list/20';
import {
  SCORE_PROFILES,
  classifyScore,
  formatRange,
  getScoreProfile,
  isHynixManufacturer,
} from './scoreProfiles';

const toCssClass = (status) =>
  status.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export default {
  name: 'MemoryResilienceTechnology',
  components: { Alert, IconList },
  mixins: [BVToastMixin, LoadingBarMixin],
  data() {
    return {
      locationFields: [
        {
          key: 'socket',
          label: this.$t('pageMemoryResilienceTechnology.columns.socket'),
        },
        {
          key: 'memoryController',
          label: this.$t(
            'pageMemoryResilienceTechnology.columns.memoryController',
          ),
        },
        {
          key: 'channel',
          label: this.$t('pageMemoryResilienceTechnology.columns.channel'),
        },
        {
          key: 'slot',
          label: this.$t('pageMemoryResilienceTechnology.columns.slot'),
        },
      ],
    };
  },
  computed: {
    rows() {
      return this.$store.getters[
        'memoryResilienceTechnology/getMemoryResilienceRows'
      ];
    },
    isLoading() {
      return this.$store.getters[
        'memoryResilienceTechnology/getIsMemoryResilienceLoading'
      ];
    },
    scoreProfile() {
      return getScoreProfile(this.rows);
    },
    hasMixedManufacturers() {
      const known = this.rows.filter(({ manufacturer }) => manufacturer);
      const hynixCount = known.filter(({ manufacturer }) =>
        isHynixManufacturer(manufacturer),
      ).length;
      return hynixCount > 0 && hynixCount < known.length;
    },
    scoreRanges() {
      if (!this.scoreProfile) return [];
      return SCORE_PROFILES[this.scoreProfile].map((range) => ({
        score: formatRange(range),
        description: this.$t(
          `pageMemoryResilienceTechnology.scoreRanges.${this.scoreProfile}.${range.status}`,
        ),
      }));
    },
    dimmCards() {
      const profile = this.scoreProfile || 'intel';
      return this.rows.map((row) => {
        const { score, status } = classifyScore(row.dimmScore, profile);
        return {
          row,
          score,
          status: toCssClass(status),
          statusKey: status,
          profile,
        };
      });
    },
  },
  created() {
    this.startLoader();
    this.$store
      .dispatch('memoryResilienceTechnology/fetchMemoryResilienceData')
      .catch(({ message }) => {
        if (message) this.errorToast(message);
      })
      .finally(() => this.endLoader());
  },
  methods: {
    displayValue(value) {
      return value === null || value === undefined || value === ''
        ? '--'
        : value;
    },
    getScoreColor(status) {
      const colorMap = {
        healthy: '#00c853',
        'healthy-with-ce': '#00c853',
        degraded: '#ffa000',
        'low-severity': '#00bcd4',
        'medium-severity': '#ffa000',
        'high-severity': '#f44336',
        unhealthy: '#ffa000',
        critical: '#f44336',
      };
      return colorMap[status] || '#00c853';
    },
    calculateDashOffset(score) {
      if (score === null) return 345.575;
      const percentage = Math.min(Math.max(score, 0), 100) / 100;
      return 345.575 * (1 - percentage);
    },
  },
};
</script>

<style lang="scss" scoped>
.mrt-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacer;
  margin: 1.5rem 0;
  padding: 1rem 1.5rem;
  color: $white;
  background: linear-gradient(90deg, #466d89 0%, #3b5d6b 100%);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(65, 111, 137, 0.22);
}

.mrt-page {
  max-width: 1260px;
}

.mrt-header-content {
  min-width: 0;

  h1 {
    margin: 0 0 0.25rem;
    font-size: 1.2rem;
    font-weight: 700;
    line-height: 1.2;
  }

  p {
    max-width: 72ch;
    margin: 0;
    color: #eaf2fa;
    font-size: 1rem;
    line-height: 1.4;
  }
}

.mrt-total {
  display: flex;
  width: 75px;
  height: 52px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 6px 5px;
  color: #1e293b;
  text-align: center;
  background: #f4f6ff;
  border-radius: 8px;
}

.mrt-total-value {
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.2;
}

.mrt-total-label {
  color: #64748b;
  font-size: 0.6rem;
}

.mrt-inventory {
  margin-bottom: $spacer * 4;
}

.mrt-section-header {
  display: flex;
  align-items: center;
  gap: $spacer;
  padding: 1rem 1.5rem;
  color: $white;
  background: linear-gradient(90deg, #416f89 0%, #3b5d6b 100%);
  border-radius: 8px 8px 0 0;
}

.mrt-section-header > h2 {
  display: flex;
  align-items: center;
  gap: $spacer;
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.mrt-section-body {
  background: #ffffff;
  border: 1px solid #e3e8eb;
  border-top: none;
  border-radius: 0 0 8px 8px;
  padding: 0.5rem;
}

.mrt-section-icon {
  flex: 0 0 auto;
}

.mrt-profile-label {
  display: block;
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  font-weight: 500;
}

.mrt-mixed-notice {
  margin: $spacer * 2 $spacer * 3;
}

.mrt-score-guide-card {
  background: #f9fafb;
  border: 1px solid #e3e8eb;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
  overflow: hidden;
}

.mrt-score-guide-card-header {
  background: linear-gradient(135deg, #416f89 0%, #2c5073 100%);
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e3e8eb;
}

.mrt-score-guide-heading {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
}

.mrt-score-guide-card-body {
  padding: 0.5rem 1.5rem;
  background: #ffffff;
}

.mrt-score-grid {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
}

.mrt-score-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.4rem;
  text-align: left;
  flex: 1 1 auto;
  min-width: 0;
  white-space: nowrap;
}

.mrt-score-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: linear-gradient(135deg, #416f89 0%, #2c5073 100%);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 700;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  flex: 0 0 auto;
}

.mrt-score-text {
  font-size: 0.82rem;
  color: #1e293b;
  font-weight: 500;
  line-height: 1.2;
  white-space: normal;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.mrt-empty {
  padding: $spacer * 4;
  text-align: center;
}

.mrt-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $spacer * 1;
  margin-top: $spacer * 2;
}

.mrt-dimm {
  --health-color: #{gray('600')};
  min-width: 0;
  overflow: visible;
  background: $white;
  border: 1px solid #e3e8eb;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.mrt-health-healthy {
  --health-color: #{theme-color('success')};
}
.mrt-health-healthy-with-ce {
  --health-color: #{theme-color('success')};
}
.mrt-health-degraded {
  --health-color: #{theme-color('warning')};
}
.mrt-health-low-severity {
  --health-color: #{theme-color('info')};
}
.mrt-health-medium-severity {
  --health-color: #{theme-color('warning')};
}
.mrt-health-high-severity {
  --health-color: #{theme-color('danger')};
}
.mrt-health-unhealthy {
  --health-color: #{theme-color('warning')};
}
.mrt-health-critical {
  --health-color: #{theme-color('danger')};
}

/* New Header Styles */
.mrt-dimm-header-new {
  padding: 0.5rem;
  border-bottom: 1px solid #e3e8eb;
}

.mrt-header-top {
  display: flex;
  align-items: flex-start;
  // justify-content: space-between;
  // gap: 1rem;
}

.mrt-memory-icon {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mrt-header-info {
  flex: 1;
  min-width: 0;

  h3 {
    margin: 0 0 0.25rem;
    font-size: 1rem;
    font-weight: 700;
    color: #1e293b;
  }
}

.mrt-location {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: #64748b;
}

.mrt-location-icon {
  flex: 0 0 auto;
}

.mrt-location-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mrt-health-badge {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.175rem 0.25rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
  background: #e8f5e9;
  color: #1b5e20;

  &.mrt-health-degraded,
  &.mrt-health-unhealthy,
  &.mrt-health-medium-severity {
    background: #fff3e0;
    color: #e65100;
  }

  &.mrt-health-high-severity,
  &.mrt-health-critical {
    background: #ffebee;
    color: #b71c1c;
  }

  &.mrt-health-low-severity {
    background: #e0f2f1;
    color: #004d40;
  }

  &.mrt-health-healthy-with-ce {
    background: #e8f5e9;
    color: #1b5e20;
  }
}

.mrt-health-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

/* New Body Styles */
.mrt-dimm-body-new {
  display: grid;
  grid-template-columns: 4fr 8fr;
  gap: 0.2rem;
  padding: 0.3rem 0.5rem;
  min-height: auto;
  align-items: start;
  max-height: none;
  overflow: visible;
}

.mrt-left-section {
  display: flex;
  flex-direction: column;
  padding-top: 25px;
  align-items: center;
  gap: 0;
}

.mrt-score-circle {
  position: relative;
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mrt-score-svg {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  transform: rotate(-90deg);
}

.mrt-score-text {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  text-align: center;
}

.mrt-score-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1;
}

.mrt-score-label {
  font-size: 0.7rem;
  color: #64748b;
  font-weight: 500;
}

.mrt-manufacturer-section {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.3rem;
  justify-content: center;
  width: 100%;
  padding: 0.5rem 0.6rem;
  background: linear-gradient(135deg, #e8f4f8 0%, #f0f8fc 100%);
  border: 1px solid #b3d9e8;
  border-radius: 6px;
}

.mrt-manufacturer-label {
  font-size: 0.8rem;
  color: #0c5a6b;
  font-weight: 500;
}

.mrt-manufacturer-value {
  font-size: 0.85rem;
  color: #0a3f52;
  font-weight: 700;
}

.mrt-right-section {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  overflow: visible;
  max-height: none;
}

.mrt-topology-card {
  border: 1px solid #e3e8eb;
  border-radius: 6px;
  background: #ffffff;
  overflow: hidden;
}

.mrt-topology-card-header {
  background: linear-gradient(135deg, #f0f4f8 0%, #f7fafc 100%);
  border-bottom: 1px solid #e3e8eb;
  padding: 0.6rem 0.8rem;
}

.mrt-topology-title {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 700;
  color: #1e293b;
}

.mrt-topology-card-body {
  padding: 0.2rem 0.3rem;
}

.mrt-topology-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.6rem;
  max-height: none;
  overflow: visible;
}

.mrt-topology-item {
  display: flex;
  // flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 0.3rem;
  background: #f7f9fa;
  border-radius: 6px;
  text-align: center;
  border: 1px solid #e3e8eb;
}

.mrt-topology-label {
  font-size: 0.65rem;
  color: #64748b;
  font-weight: 500;
}

.mrt-topology-value {
  font-size: 0.8rem;
  font-weight: 600;
  color: #1e293b;
}

@media (max-width: 1199.98px) {
  .mrt-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .mrt-dimm-body-new {
    grid-template-columns: 1fr;
    gap: 1rem;
    min-height: auto;
  }

  .mrt-score-grid {
    gap: 0.8rem;
  }

  .mrt-score-badge {
    width: 32px;
    height: 32px;
    font-size: 0.85rem;
  }

  .mrt-score-text {
    font-size: 0.78rem;
  }
}

@media (max-width: 767.98px) {
  .mrt-header {
    align-items: flex-start;
    flex-wrap: wrap;
    padding: 1rem 1.5rem;
  }

  .mrt-total {
    width: 90px;
    height: 40px;
    flex-direction: row;
    gap: $spacer;
  }

  .mrt-section-header {
    align-items: flex-start;
    flex-direction: column;
    gap: $spacer;
    padding: 0.5rem;
  }

  .mrt-score-guide-card {
    margin-bottom: 1.5rem;
  }

  .mrt-score-guide-card-header {
    padding: 0.75rem 1rem;
  }

  .mrt-score-guide-heading {
    font-size: 0.95rem;
  }

  .mrt-score-guide-card-body {
    padding: 1.5rem 2rem;
  }

  .mrt-score-grid {
    gap: 0.6rem;
  }

  .mrt-score-item {
    gap: 0.3rem;
  }

  .mrt-score-badge {
    width: 30px;
    height: 30px;
    font-size: 0.8rem;
  }

  .mrt-score-text {
    font-size: 0.7rem;
  }

  .mrt-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .mrt-dimm-body-new {
    grid-template-columns: 1fr;
  }

  .mrt-header-top {
    flex-direction: column;
  }
}

@media (max-width: 479.98px) {
  .mrt-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .mrt-score-row {
    grid-template-columns: minmax(3rem, 16%) minmax(0, 1fr);
    gap: $spacer;
  }

  .mrt-topology-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .mrt-score-circle {
    width: 90px;
    height: 90px;
  }

  .mrt-score-value {
    font-size: 1.25rem;
  }
}
</style>
