<script>
import AboutMe from '@/components/about/AboutMe';
import AboutCounter from '@/components/about/AboutCounter';
import AboutClients from '@/components/about/AboutClients';
export default { components: { AboutMe, AboutCounter, AboutClients } };
</script>
<template>
  <div><div class="container mx-auto"><AboutMe /></div><AboutCounter /><div class="container mx-auto"><AboutClients /></div></div>
</template>
