<script>
import ContactForm from '@/components/contact/ContactForm.vue';
import ContactDetails from '@/components/contact/ContactDetails.vue';
export default {
  components: { ContactForm, ContactDetails },
  data: () => ({ contacts: [
    { name: 'Mississauga, Ontario, Canada', icon: 'map-pin' },
    { name: 'manssourmohamed832@gmail.com', icon: 'mail', href: 'mailto:manssourmohamed832@gmail.com' },
    { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/mohamed-manssour', external: true },
    { name: 'GitHub', icon: 'github', href: 'https://github.com/MohamedManssour', external: true },
  ] }),
};
</script>
<template><div class="container mx-auto flex flex-col-reverse md:flex-row py-5 md:py-10 md:mt-10"><ContactForm /><ContactDetails :contacts="contacts" /></div></template>
