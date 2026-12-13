// Images imported by components; the apps' bundlers turn them into URLs
declare module '*.png' {
	const src: string;
	export default src;
}
