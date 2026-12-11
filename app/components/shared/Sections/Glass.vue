<script setup lang="ts">
	import { Section } from "./";
	import { Icon } from "../Utils";
	import type { IconProps } from "../Utils/Icon.vue";

	type Props = {
		mini?: boolean;
		isDark?: boolean;
		href?: string;
	} & ({ as?: 'div'; }
	| { as: 'section'; }
	| ({
		as: 'a';
		href: string;
		icon?: IconProps['type'];
	}));
	defineOptions({ inheritAttrs: false });
	defineProps<Props>();
</script>
<template>
	<NuxtLink v-if="as === 'a'" v-bind="$attrs" :href="href" :class="[ 'glass mini is_dark', $attrs.class ?? '' ]">
		<slot />
		<Icon v-if="icon" :type="icon" />
	</NuxtLink>
	<Section v-else-if="as === 'section'" v-bind="$attrs" :class="[ 'glass', { mini: mini, is_dark: isDark }, $attrs.class ?? '' ]">
		<slot />
	</Section>
	<div v-else v-bind="$attrs" :class="[ 'glass', { mini: mini, is_dark: isDark }, $attrs.class ?? '' ]">
		<slot />
	</div>
</template>
<style lang="sass">
	@use "./Glass.sass"
</style>
