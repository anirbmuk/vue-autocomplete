<template>
  <div>
    <input name="search" type="text" autocomplete="off" autofocus placeholder="Type to search..." v-model.trim="searchTerm" />
    <div v-if="status === 'loading'" style="padding: 0.5rem 0; margin: 0.5rem auto;">
      <code busy>Fetching...</code>
    </div>
    <div v-else-if="status === 'success' && todo" style="padding: 0.5rem 0; margin: 0.5rem auto;">
      <code success>{{ todo }}</code>
    </div>
    <div v-else-if="!todo && status === 'success' || status === 'error' && searchTerm" style="padding: 0.5rem 0; margin: 0.5rem auto;">
      <code error>No data found</code>
    </div>
    <div v-else style="padding: 0.5rem 0; margin: 0.5rem auto;">
      <code idle>Enter search term</code>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useSearch } from '@/composables/useSearch';

const {
  status,
  searchTerm,
  data: todo,
} = useSearch()

defineOptions({
  name: 'AutoComplete',
})
</script>
