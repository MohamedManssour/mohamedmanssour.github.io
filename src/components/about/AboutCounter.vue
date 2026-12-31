<script>
export default {
  data: () => ({ facts: [
    { value: 'York', label: 'Information Technology' },
    { value: 'April 2028', label: 'Expected graduation' },
    { value: '2', label: 'Personal IT projects' },
    { value: 'IT Support', label: 'Career focus' },
  ] }),
};
</script>
<template>
  <section aria-label="At a glance" class="mt-10 sm:mt-20 bg-primary-light dark:bg-ternary-dark shadow-sm">
    <dl class="font-general-regular container mx-auto py-14 sm:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      <div v-for="fact in facts" :key="fact.label" class="flex flex-col-reverse">
        <dt class="mt-2 text-ternary-dark dark:text-ternary-light">{{ fact.label }}</dt>
        <dd class="font-general-medium text-3xl text-secondary-dark dark:text-secondary-light">{{ fact.value }}</dd>
      </div>
    </dl>
  </section>
</template>
