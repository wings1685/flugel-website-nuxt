<script setup lang="ts">
	type Props = {
		as?: 'p' | 'div';
	};
	defineOptions({ inheritAttrs: false });
	const { as = 'p' } = defineProps<Props>();
</script>
<template>
	<div v-if="as === 'div'" v-bind="$attrs" :class="[ 'paragraph', $attrs.class ]">
		<slot />
	</div>
	<p v-else v-bind="$attrs" :class="[ 'paragraph', $attrs.class ]">
		<slot />
	</p>
</template>
<style lang="sass">
	@use "./Paragraph.sass"
</style>
