<script>
import Icon from '../reusable/Icon.vue';
export default { components: { Icon }, props: { contacts: { type: Array, required: true } } };
</script>
<template>
  <section class="w-full md:w-1/2 mb-10 md:mb-0">
    <div class="text-left max-w-xl px-2 sm:px-6">
      <h2 class="font-general-medium text-2xl text-primary-dark dark:text-primary-light mt-12 mb-8">Contact details</h2>
      <ul class="font-general-regular space-y-5">
        <li class="flex items-start gap-4" v-for="contact in contacts" :key="contact.name">
          <Icon :name="contact.icon" class="w-5 h-5 mt-1 text-gray-500 dark:text-gray-400" />
          <a v-if="contact.href" :href="contact.href" :target="contact.external ? '_blank' : undefined" :rel="contact.external ? 'noopener noreferrer' : undefined" class="break-words min-w-0 text-lg text-ternary-dark dark:text-ternary-light hover:underline">{{ contact.name }}</a>
          <span v-else class="text-lg text-ternary-dark dark:text-ternary-light">{{ contact.name }}</span>
        </li>
      </ul>
      <p class="font-general-regular mt-8 leading-relaxed text-gray-600 dark:text-gray-300">Seeking entry-level IT support, service desk and technical customer support opportunities.</p>
    </div>
  </section>
</template>
