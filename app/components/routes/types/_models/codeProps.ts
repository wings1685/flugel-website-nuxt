export const codes = {
	icon: `<script setup lang="ts">
  const icons = {
    home: 'house',
    rss: 'square-rss',
    lock: 'lock',
    desktop: 'desktop',
    folder: 'folder-open',
    tab: 'up-right-from-square',
    arrow: 'circle-right',
    code: 'code',
  } as const;
  type Icons = keyof typeof icons;

  export type IconProps = {
    type: Icons;
  };

  defineProps<IconProps>();
</script>
<template>
  <i :class="\`icon fa-solid fa-\${icons[type]}\`"></i>
</template>`,
	types: `export type Directions = 'left' | 'center' | 'right' | 'justify';
export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';`,
	pageTitle: `<script setup lang="ts">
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
</style>`,
	group: `
type Props = {
  direction?: Directions;
  marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
}`
} as const;
