<template>
  <b-container fluid="xl" data-test-id="passwordComplexityRules-container">
    <!-- Password Complexity Cards Grid (2x2 layout) -->
    <div class="password-complexity-grid">
      <!-- Dynamic Password Complexity Cards -->
      <div
        v-for="complexity in complexityRules"
        :key="complexity.id"
        class="complexity-card"
        :class="complexity.cssClass"
        :data-test-id="`passwordComplexityRules-card-${complexity.id}`"
      >
        <div class="card-header">
          <div class="icon-container">
            <component :is="complexity.icon" class="complexity-icon mr-1" />
            <span
              :data-test-id="`passwordComplexityRules-title-${complexity.id}`"
              >{{ complexity.title }}</span
            >
          </div>
        </div>
        <div class="card-body">
          <ul class="rules-list">
            <li
              v-for="(rule, index) in complexity.rules"
              :key="index"
              class="rule-item"
              :data-test-id="`passwordComplexityRules-text-${complexity.id}-rule-${index}`"
            >
              <icon-checkmark class="rule-icon" />
              <span>{{ rule.text }}</span>
              <ul
                v-if="rule.subRules && rule.subRules.length > 0"
                class="sub-rules"
              >
                <li
                  v-for="(subRule, subIndex) in rule.subRules"
                  :key="subIndex"
                  :data-test-id="`passwordComplexityRules-text-${complexity.id}-subRule-${index}-${subIndex}`"
                >
                  {{ subRule }}
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Note Section -->
    <div class="note-section">
      <div class="note-content">
        <icon-information class="note-icon" />
        <span
          class="note-text"
          data-test-id="passwordComplexityRules-text-note"
        >
          <strong>Note:</strong> {{ noteText }}
        </span>
      </div>
    </div>
  </b-container>
</template>

<script>
import IconSecurity from '@carbon/icons-vue/es/security/20';
import IconWarning from '@carbon/icons-vue/es/warning/20';
import IconInformation from '@carbon/icons-vue/es/information/20';
import IconLocked from '@carbon/icons-vue/es/locked/20';
import IconCheckmark from '@carbon/icons-vue/es/checkmark/16';

export default {
  name: 'PasswordComplexityRules',
  components: {
    IconSecurity,
    IconWarning,
    IconInformation,
    IconLocked,
    IconCheckmark,
  },
  data() {
    return {
      noteText: this.$t('pageUserManagement.note'),
      complexityRules: [
        {
          id: 'high',
          title: this.$t(
            'pageUserManagement.passwordRules.passwordForHigh.passwordComplexityForHigh',
          ),
          icon: 'icon-security',
          cssClass: 'high-complexity',
          rules: [
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule1',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule2',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule3',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule4',
              ),
              subRules: [
                this.$t(
                  'pageUserManagement.passwordRules.passwordForHigh.rule5',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordForHigh.rule6',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordForHigh.rule7',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordForHigh.rule8',
                ),
              ],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule9',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule10',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule11',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule12',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule13',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForHigh.rule14',
              ),
              subRules: [],
            },
          ],
        },
        {
          id: 'medium',
          title: this.$t(
            'pageUserManagement.passwordRules.passwordFormedium.passwordComplexityFormedium',
          ),
          icon: 'icon-warning',
          cssClass: 'medium-complexity',
          rules: [
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordFormedium.rule1',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordFormedium.rule2',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordFormedium.rule3',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordFormedium.rule4',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordFormedium.rule5',
              ),
              subRules: [
                this.$t(
                  'pageUserManagement.passwordRules.passwordFormedium.rule6',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordFormedium.rule7',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordFormedium.rule8',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordFormedium.rule9',
                ),
              ],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordFormedium.rule10',
              ),
              subRules: [],
            },
          ],
        },
        {
          id: 'low',
          title: this.$t(
            'pageUserManagement.passwordRules.passwordForLow.passwordComplexityForLow',
          ),
          icon: 'icon-information',
          cssClass: 'low-complexity',
          rules: [
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForLow.rule1',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForLow.rule2',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForLow.rule3',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForLow.rule4',
              ),
              subRules: [
                this.$t(
                  'pageUserManagement.passwordRules.passwordForLow.rule5',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordForLow.rule6',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordForLow.rule7',
                ),
                this.$t(
                  'pageUserManagement.passwordRules.passwordForLow.rule8',
                ),
              ],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForLow.rule9',
              ),
              subRules: [],
            },
          ],
        },
        {
          id: 'disabled',
          title: this.$t(
            'pageUserManagement.passwordRules.passwordForDisabled.passwordComplexityForDisabled',
          ),
          icon: 'icon-locked',
          cssClass: 'disabled-complexity',
          rules: [
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForDisabled.rule1',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForDisabled.rule2',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForDisabled.rule3',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForDisabled.rule4',
              ),
              subRules: [],
            },
            {
              text: this.$t(
                'pageUserManagement.passwordRules.passwordForDisabled.rule5',
              ),
              subRules: [],
            },
          ],
        },
      ],
    };
  },
  mounted() {
    // Load complexity rules when component is mounted
    this.fetchComplexityRules();
  },
  methods: {
    // Method to fetch complexity rules from API (for future implementation)
    async fetchComplexityRules() {
      try {
        // This would be your API call
        // const response = await this.$http.get('/api/password-complexity-rules');
        // this.complexityRules = response.data;

        // For now, using static data
        console.log('Password complexity rules loaded dynamically');
      } catch (error) {
        console.error('Error fetching complexity rules:', error);
        // Handle error - could show toast notification
      }
    },

    // Method to update a specific complexity rule
    updateComplexityRule(ruleId, updatedRule) {
      const index = this.complexityRules.findIndex(
        (rule) => rule.id === ruleId,
      );
      if (index !== -1) {
        this.complexityRules[index] = {
          ...this.complexityRules[index],
          ...updatedRule,
        };
      }
    },

    // Method to add a new rule to a complexity level
    addRuleToComplexity(complexityId, newRule) {
      const complexity = this.complexityRules.find(
        (c) => c.id === complexityId,
      );
      if (complexity) {
        complexity.rules.push(newRule);
      }
    },

    // Method to remove a rule from a complexity level
    removeRuleFromComplexity(complexityId, ruleIndex) {
      const complexity = this.complexityRules.find(
        (c) => c.id === complexityId,
      );
      if (complexity && complexity.rules[ruleIndex]) {
        complexity.rules.splice(ruleIndex, 1);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import './UserManagement.scss';
</style>
