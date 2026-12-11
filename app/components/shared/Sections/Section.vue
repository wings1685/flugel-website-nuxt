<script setup lang="ts">
	defineOptions({ inheritAttrs: false });
	defineProps();
</script>
<template>
	<section :class="[ 'section', $attrs.class ]">
		<slot />
	</section>
</template>
<style lang="sass">
	@use "./Section.sass"
</style>
