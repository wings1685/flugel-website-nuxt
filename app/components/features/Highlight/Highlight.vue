<script setup lang="ts">
	type Props = {
		code: string;
		filename?: string;
	};
	defineProps<Props>();
</script>
<template>
	<div class="code_highlight">
		<p v-if="filename" class="filename monospace">{{ filename }}</p>
		<div class="shiki_wrapper" v-html="code" />
	</div>
</template>
<style lang="sass">
	@use "./Highlight.sass"
</style>
