<script>
export default { data: () => ({ year: new Date().getFullYear() }) };
</script>
<template>
  <p class="font-general-regular text-ternary-dark dark:text-ternary-light">&copy; {{ year }} Mohamed Manssour. <a href="https://github.com/MohamedManssour/mohamedmanssour.github.io" target="_blank" rel="noopener noreferrer" class="font-general-medium hover:underline text-indigo-600 dark:text-indigo-300">Portfolio source</a></p>
</template>
