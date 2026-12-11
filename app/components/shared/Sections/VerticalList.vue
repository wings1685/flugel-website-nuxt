<script setup lang="ts">
	defineOptions({ inheritAttrs: false });
	defineProps();
</script>
<template>
	<ul v-bind="$attrs" :class="[ 'vertical_list', $attrs.class ]">
		<slot />
	</ul>
</template>
<style lang="sass">
	@use "./VerticalList.sass"
</style>
