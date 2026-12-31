<script>
export default {
  data: () => ({ name: '', email: '', subject: '', message: '', draftOpened: false }),
  methods: {
    openEmail() {
      const body = `${this.message}\n\nFrom: ${this.name}\nReply to: ${this.email}`;
      window.location.href = `mailto:manssourmohamed832@gmail.com?subject=${encodeURIComponent(this.subject)}&body=${encodeURIComponent(body)}`;
      this.draftOpened = true;
    },
  },
};
</script>
<template>
  <div class="w-full md:w-1/2">
    <section class="max-w-xl sm:m-4 p-7 bg-secondary-light dark:bg-secondary-dark rounded-xl shadow-xl text-left font-general-regular">
      <h1 class="font-general-medium text-primary-dark dark:text-primary-light text-2xl mb-3">Get in touch</h1>
      <p class="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">Have an IT support opportunity or a question about my projects? Write a message below to open a draft in your email app.</p>
      <form @submit.prevent="openEmail" class="space-y-6">
        <div><label for="contact-name">Full name</label><input id="contact-name" v-model="name" name="name" autocomplete="name" maxlength="120" required /></div>
        <div><label for="contact-email">Email</label><input id="contact-email" v-model="email" name="email" type="email" autocomplete="email" maxlength="200" required /></div>
        <div><label for="contact-subject">Subject</label><input id="contact-subject" v-model="subject" name="subject" maxlength="150" required /></div>
        <div><label for="contact-message">Message</label><textarea id="contact-message" v-model="message" name="message" rows="6" maxlength="2000" required></textarea></div>
        <button class="px-5 py-3 text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg font-general-medium" type="submit">Open email draft</button>
        <p class="text-sm text-gray-600 dark:text-gray-300">You’ll review and send the message from your email app. You can also email me directly using the address beside this form.</p>
        <p v-if="draftOpened" role="status" class="text-primary-dark dark:text-primary-light">Your email app should open with the draft. If it doesn’t, copy the email address and send your message there. Nothing has been sent by this website.</p>
      </form>
    </section>
  </div>
</template>
<style scoped>
label { @apply block mb-2 text-lg text-primary-dark dark:text-primary-light; }
input, textarea { @apply w-full px-4 py-3 border border-gray-300 dark:border-primary-dark text-primary-dark dark:text-secondary-light bg-ternary-light dark:bg-ternary-dark rounded-md shadow-sm; }
</style>
