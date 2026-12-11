<script setup lang="ts">
	import { monthData } from "@/_global/lib/shared";
	import { useStore } from "@/_global/piquo";
	import { Glass } from "./";
	import type { Months } from "@/_global/lib/shared";

	const { selectedMonth, setSelectedMonth } = useStore('selectedMonth');

	const handleClick = (key: Months) => {
		if (selectedMonth()) return;

		setSelectedMonth(key);
	};
</script>
<template>
	<nav class="wrapper">
		<Glass v-for="[key, name] of Object.entries(monthData)" mini isDark @click="() => handleClick(key)" class="btn_nav" data-testid="btnNav">{{ name }}</Glass>
	</nav>
</template>
<style lang="sass">
	@use "./Nav.sass"
</style>
