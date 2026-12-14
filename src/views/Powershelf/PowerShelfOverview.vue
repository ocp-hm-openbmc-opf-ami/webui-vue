<template>
  <b-container fluid="xl">
    <page-title :description="$t('powerShelf.placeholderDescription')" />
  </b-container>
</template>
<script>
// Placeholder: replaced by the power shelf product pack (maintained in another repo).
import PageTitle from '@/components/Global/PageTitle';
export default {
  name: 'PowerShelfOverview',
  components: { PageTitle },
};
</script>
