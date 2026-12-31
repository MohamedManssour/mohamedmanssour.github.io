<script>
import feather from 'feather-icons';
export default {
  props: { name: { type: String, required: true } },
  computed: { svg() { return feather.icons[this.name]?.toSvg({ width: '100%', height: '100%' }) || ''; } },
};
</script>
<template><span class="inline-flex shrink-0" aria-hidden="true" v-html="svg"></span></template>
