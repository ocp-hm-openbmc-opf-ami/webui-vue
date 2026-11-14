const toCamelCase = (value) =>
  String(value).replace(/[-_\s]+(.)?/g, (_, chr) =>
    chr ? chr.toUpperCase() : '',
  );

const DataTestIdMixin = {
  computed: {
    pageTestIdPrefix() {
      const routeName = this.$route && this.$route.name;
      return routeName ? toCamelCase(routeName) : 'global';
    },
  },
  methods: {
    // Prefixes a data-test-id with the current page (route) name, e.g. userManagement-search-input-searchInputUid
    testId(id) {
      return `${this.pageTestIdPrefix}-${id}`;
    },
  },
};

export default DataTestIdMixin;
