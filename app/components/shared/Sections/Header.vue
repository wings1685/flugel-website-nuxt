<script setup lang="ts">
	import { useStore } from "@/_global/piquo";
	import { Glass } from "./";

	const { navOpened, setNavOpened } = useStore('navOpened');

	const route = useRoute();

	const thisPage = computed(() => route.path.replace(/\//g, '') || 'top');

	const handleClick = () => {
		setNavOpened(false);
	};
	const handleTouchEnd = () => {
		setNavOpened(!navOpened());
	};
</script>
<template>
	<header>
		<input type="checkbox" :checked="navOpened()" />
		<Glass as="a" mini isDark href="/" icon="home" @click="handleClick" :class="{ active: thisPage === 'top' }">
			<p>
				<span>Home</span>
			</p>
		</Glass>
		<Glass as="a" mini isDark href="/archives/" icon="folder" @click="handleClick" :class="{ active: thisPage === 'archives' }">
			<p>
				<span>Archives</span>
			</p>
		</Glass>
		<Glass as="a" mini isDark href="/types/" icon="code" @click="handleClick" :class="{ active: thisPage === 'types' }">
			<p>
				<span>Types</span>
			</p>
		</Glass>
		<Glass mini isDark id="btn_nav" @touchend="handleTouchEnd">
			<span></span>
		</Glass>
	</header>
</template>
<style lang="sass">
	@use "./Header.sass"
</style>
