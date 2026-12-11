<script setup lang="ts">
	import { Icon } from "../Utils/index.ts";
	import type { IconProps } from "../Utils/Icon.vue";

	type Props = {
		icon: IconProps['type'];
	};
	defineOptions({ inheritAttrs: false });
	defineProps<Props>();
</script>
<template>
	<h1 class="page_title">
		<Icon :type="icon" />
		<span>
			<slot />
		</span>
	</h1>
</template>
<style lang="sass">
	@use "./PageTitle.sass"
</style>
