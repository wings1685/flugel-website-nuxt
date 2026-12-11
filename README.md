# flugel.biz Nuxt.js Version

稼働している自分自身の SolidStart 製屋号サイトを、Nuxt.js へリプレイスした実験リポジトリです。

**Note:** 本リポジトリは、実験場という性質であるため Issues 及び Pull Requests は受け付けておりません。

## Tech Stack

- Nuxt 4.5.2 (SSG)
- Vue 3.5.42
- TypeScript
- Sass
- ky
- Valibot
- Shiki

## Replaced Features

- SolidStart から Nuxt.js への翻訳（JSX → Vue テンプレート、Signal → Ref）
- Meta 生成機構を Nuxt に合わせた上で適用（Solid JSX → Vue テンプレート、SiteMeta コンポーネント → siteMeta ファイル、MetaTags コンポーネント → useHead）
- Shiki コードの色付け実行を useAsyncData() でビルド時に生成、クライアント時の実行なし
- Performance タブで、トップアクセス・リンク遷移・戻る進む遷移の LCP を計測

## Replaced Festival Repositories

- [Solid 2 版](https://github.com/wings1685/flugel-website-solid2)
- [SolidStart 版](https://github.com/wings1685/flugel-website)
- [SvelteKit 版](https://github.com/wings1685/flugel-website-sveltekit)
- [Qwik 版](https://github.com/wings1685/flugel-website-qwik)
- [Next.js 版](https://github.com/wings1685/flugel-website-next)
- [Astro + Solid / Svelte / Vue 版](https://github.com/wings1685/flugel-website-astro)
- [Astro + React 版](https://github.com/wings1685/flugel-website-astro-react)

## Related Articles

- [同一サイトの 9 フレームワークパターンでのリプレイス祭](https://wings.hatenablog.com/entry/replaceFestival)
- [Meta 生成機構祭](https://wings.hatenablog.com/entry/metaFestival)
- [Astro の MPA / SPA で Performance タブでの数値に差は出るだろうか](https://wings.hatenablog.com/entry/AstroMPAvSPA)

## Folder Map

```
app/
├─ _global/
│ ├─ lib/
│ ├─ piquo/
│ ├─ styles/
│ ├─ types/
├─ components/
│ ├─ features/
│ │ ├─ Highlight/
│ │ │ ├─ _models/
│ ├─ routes/
│ │ ├─ _data/
│ │ ├─ _models/
│ │ ├─ _parts/
│ │ ├─ archives/
│ │ │ ├─ _data/
│ │ │ ├─ _models/
│ │ │ ├─ _parts/
│ │ ├─ error/
│ │ ├─ types/
│ │ │ ├─ _data/
│ │ │ ├─ _models/
│ │ │ ├─ _parts/
│ ├─ shared/
│ │ ├─ Sections/
│ │ ├─ Typography/
│ │ ├─ Utils/
├─ layouts/
├─ pages/
│ ├─ archives/
│ ├─ types/
```
