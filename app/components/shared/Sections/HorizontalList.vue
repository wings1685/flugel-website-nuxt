<script setup lang="ts">
	defineOptions({ inheritAttrs: false });
	defineProps();
</script>
<template>
	<ul v-bind="$attrs" :class="[ 'horizontal_list', $attrs.class ]">
		<slot />
	</ul>
</template>
<style lang="sass">
	@use "./HorizontalList.sass"
</style>
