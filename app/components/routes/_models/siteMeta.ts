import { buildMeta } from "@/_global/lib/meta";
import type { YamlFiles, MetaProps } from "@/_global/lib/meta";
import type { DeepGuard } from "@/_global/types/types";

const globData = import.meta.glob('../**/_data/meta.yaml', { eager: true }) as YamlFiles;
const pageData = import.meta.glob('../**/Page.vue');
export const buildSiteMeta = (props?: DeepGuard<MetaProps>) => {
	return buildMeta({ ...props ?? {}, globData, pageData })
};
