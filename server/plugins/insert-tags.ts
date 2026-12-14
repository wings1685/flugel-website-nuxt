const filenames = [
	'withComments',
];

const loadSnippet = async (filename: string) => (await useStorage('assets:server').getItem<string>(`snippets/${filename}.html`)) ?? '';

export default defineNitroPlugin(async (nitroApp) => {
	const snippets = await Promise.all(filenames.map(loadSnippet));
	const headSnippets = snippets.filter(Boolean);

	nitroApp.hooks.hook('render:html', (html) => {
		html.head.push(...headSnippets);
	})
})
