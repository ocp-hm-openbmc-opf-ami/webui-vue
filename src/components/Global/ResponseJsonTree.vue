<template>
  <span class="json-tree">
    <template v-if="data === null">null</template>
    <template v-else-if="typeof data === 'boolean'">{{ data }}</template>
    <template v-else-if="typeof data === 'number'">{{ data }}</template>
    <template v-else-if="typeof data === 'string'">
      <template v-if="isClickableUrl(data)">
        <a
          href="#"
          class="url-link"
          :aria-label="$t('pageRedfishLogger.navigateToUrl')"
          @click.prevent="$emit('url-click', data)"
        >
          "{{ data }}"
        </a>
      </template>
      <template v-else>"{{ data }}"</template>
    </template>
    <template v-else-if="Array.isArray(data)">
      <template v-if="data.length === 0">[]</template>
      <template v-else>
        <span>[</span>
        <div class="json-indent">
          <span
            v-for="(item, index) in data"
            :key="`arr-${index}`"
            class="json-line"
          >
            <response-json-tree
              :data="item"
              @url-click="$emit('url-click', $event)"
            />
            <template v-if="index < data.length - 1">,</template>
          </span>
        </div>
        <span>]</span>
      </template>
    </template>
    <template v-else-if="typeof data === 'object'">
      <template v-if="Object.keys(data).length === 0">{}</template>
      <template v-else>
        <span>{</span>
        <div class="json-indent">
          <span
            v-for="(value, key, index) in data"
            :key="key"
            class="json-line"
          >
            <span>"{{ key }}": </span>
            <template
              v-if="isOdataContextKey(key) && typeof value === 'string'"
            >
              <a
                href="#"
                class="url-link"
                :aria-label="$t('pageRedfishLogger.navigateToUrl')"
                @click.prevent="$emit('url-click', value)"
              >
                "{{ value }}"
              </a>
            </template>
            <template v-else>
              <response-json-tree
                :data="value"
                @url-click="$emit('url-click', $event)"
              />
            </template>
            <template v-if="index < Object.keys(data).length - 1">,</template>
          </span>
        </div>
        <span>}</span>
      </template>
    </template>
    <template v-else>{{ String(data) }}</template>
  </span>
</template>

<script>
export default {
  name: 'ResponseJsonTree',
  props: {
    data: {
      type: [Object, Array, String, Number, Boolean],
      default: null,
    },
  },
  methods: {
    isClickableUrl(str) {
      return (
        typeof str === 'string' &&
        (str.startsWith('/redfish/') ||
          str.startsWith('$metadata') ||
          /^https?:\/\//.test(str))
      );
    },
    isOdataContextKey(key) {
      return key === '@odata.id' || key === '@odata.context';
    },
  },
};
</script>

<style scoped lang="scss">
.json-tree {
  font-family: monospace;
  font-size: 12px;
}

.json-indent {
  padding-left: 16px;
}

.json-line {
  display: block;
}

.url-link {
  color: #b0611a;
  text-decoration: none;
  border-bottom: 1px dashed rgba(176, 97, 26, 0.5);
  cursor: pointer;

  &:hover {
    color: #da1416;
    border-bottom-style: solid;
  }
}
</style>
