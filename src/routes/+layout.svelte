<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import geist from '#lib/fonts/geist-latin.woff2?url';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preload" href={geist} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{@render children()}
