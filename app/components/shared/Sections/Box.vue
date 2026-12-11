<script setup lang="ts">
	defineOptions({ inheritAttrs: false });
	defineProps();
</script>
<template>
	<div v-bind="$attrs" :class="`box ${$attrs.class}`">
		<slot />
	</div>
</template>
<style lang="sass">
	@use "./Box.sass"
</style>
