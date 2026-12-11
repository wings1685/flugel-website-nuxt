<script setup lang="ts">
	import type { Directions, Sizes } from "@/_global/types/types";

	type Props = {
		direction?: Directions;
		marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
	};
	defineOptions({ inheritAttrs: false });
	const { direction = 'center', marginSize = 'medium' } = defineProps<Props>();
</script>
<template>
	<div v-bind="$attrs" :class="[ `group direction_${direction} margin_size_${marginSize}`, $attrs.class ]">
		<slot />
	</div>
</template>
<style lang="sass">
	@use "./Group.sass"
</style>
