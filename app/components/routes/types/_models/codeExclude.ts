export const codes = {
	glass: `type Props = {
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
defineProps<Props>();`
} as const;
