<template>
  <div class="table-filter d-inline-block">
    <p class="d-inline-block mb-0">
      <b-badge
        v-for="(tag, index) in tags"
        :key="index"
        pill
        :data-test-id="testId(`tableFilter-badge-${tag}`)"
      >
        {{ tag }}
        <b-button-close
          :disabled="dropdownVisible || disabled"
          :aria-hidden="true"
          :data-test-id="testId(`tableFilter-button-removeTag-${tag}`)"
          @click="removeTag(tag)"
        />
      </b-badge>
    </p>
    <b-dropdown
      :disabled="disabled"
      variant="link"
      no-caret
      right
      boundary="viewport"
      :data-test-id="testId('tableFilter-dropdown-options')"
      @hide="dropdownVisible = false"
      @show="dropdownVisible = true"
    >
      <template #button-content>
        <icon-filter />
        {{ $t('global.action.filter') }}
      </template>
      <b-dropdown-form class="filter-dropdown-form">
        <b-form-group
          v-for="(filter, index) of filters"
          :key="index"
          :label="filter.label"
          :data-test-id="testId(`tableFilter-group-${filter.key}`)"
          class="filter-group"
        >
          <b-form-checkbox-group
            v-model="tags"
            :data-test-id="testId(`tableFilter-checkboxGroup-${filter.key}`)"
            class="filter-checkbox-group"
            :disabled="disabled"
          >
            <b-form-checkbox
              v-for="value in filter.values"
              :key="value"
              :value="value"
              :data-test-id="testId(`tableFilter-checkbox-${value}`)"
              class="filter-checkbox-item"
            >
              {{ value }}
            </b-form-checkbox>
          </b-form-checkbox-group>
        </b-form-group>
      </b-dropdown-form>
      <b-dropdown-item-button
        variant="primary"
        :disabled="disabled || tags.length === 0"
        :data-test-id="testId('tableFilter-button-clearAll')"
        @click="clearAllTags"
      >
        {{ $t('global.action.clearAll') }}
      </b-dropdown-item-button>
    </b-dropdown>
  </div>
</template>

<script>
import IconFilter from '@carbon/icons-vue/es/settings--adjust/20';
import DataTestIdMixin from '@/components/Mixins/DataTestIdMixin';

export default {
  name: 'TableFilter',
  components: { IconFilter },
  mixins: [DataTestIdMixin],
  props: {
    filters: {
      type: Array,
      default: () => [],
      validator: (prop) => {
        return prop.every(
          (filter) =>
            'label' in filter && 'values' in filter && 'key' in filter,
        );
      },
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dropdownVisible: false,
      tags: [],
    };
  },
  watch: {
    tags: {
      handler() {
        this.emitChange();
      },
      deep: true,
    },
  },
  methods: {
    removeTag(removedTag) {
      if (this.disabled) return;
      this.tags = this.tags.filter((tag) => tag !== removedTag);
    },
    clearAllTags() {
      if (this.disabled) return;
      this.tags = [];
    },
    emitChange() {
      const activeFilters = this.filters.map(({ key, values }) => {
        const activeValues = values.filter(
          (value) => this.tags.indexOf(value) !== -1,
        );
        return {
          key,
          values: activeValues,
        };
      });
      this.$emit('filter-change', { activeFilters });
    },
  },
};
</script>

<style lang="scss" scoped>
.badge {
  margin-right: $spacer / 2;
}

.table-filter {
  ::v-deep .dropdown-menu {
    min-width: 200px;
    max-width: 250px;
    max-height: 400px !important;
    overflow-y: auto;
    overflow-x: hidden;
    position: absolute !important;
    z-index: 1050;
    right: 0 !important;
    left: auto !important;
    // Ensure dropdown appears below and to the right of the button
    &.show {
      top: 100% !important;
      bottom: auto !important;
      transform: none !important;
    }
  }

  ::v-deep .filter-dropdown-form {
    width: 100% !important;
    padding: 0.5rem;
    max-height: 300px;
    overflow-y: auto;
    position: relative;

    // Custom scrollbar styling
    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 3px;

      &:hover {
        background: #a1a1a1;
      }
    }
  }

  ::v-deep .filter-group {
    margin-bottom: 0.75rem;

    &:last-child {
      margin-bottom: 0.25rem;
    }

    .form-group-label {
      font-weight: 600;
      color: #495057;
      font-size: 0.8rem;
      margin-bottom: 0.375rem;
    }
  }

  ::v-deep .filter-checkbox-group {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    .filter-checkbox-item {
      display: block;
      margin-bottom: 0;
      margin-right: 0;
      width: 100%;

      .form-check {
        display: flex;
        align-items: center;
        margin-bottom: 0;
        padding-left: 0;

        .form-check-input {
          margin-top: 0;
          margin-right: 0.375rem;
          position: static;
          transform: scale(0.9);
        }

        .form-check-label {
          font-size: 0.8rem;
          color: #6c757d;
          line-height: 1.3;
          cursor: pointer;
          padding-left: 0;
          margin-bottom: 0;
          flex: 1;

          &:hover {
            color: #495057;
          }
        }
      }
    }
  }
}
</style>
