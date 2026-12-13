// Signs a QZ Tray request with the browser's own Web Crypto: RSASSA-PKCS1-v1_5
// with SHA-512, the same signature jsrsasign's "SHA512withRSA" made, so no
// signing library has to be loaded (it came from a CDN, which an offline PC
// could not reach).
export const signWithKey = async (
	pkcs8Pem: string,
	text: string,
): Promise<string> => {
	const base64 = pkcs8Pem
		.replace(/-----(BEGIN|END) PRIVATE KEY-----/g, '')
		.replace(/\\n|\s/g, '');
	const der = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
	const key = await crypto.subtle.importKey(
		'pkcs8',
		der,
		{ name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-512' },
		false,
		['sign'],
	);
	const signature = new Uint8Array(
		await crypto.subtle.sign(
			'RSASSA-PKCS1-v1_5',
			key,
			new TextEncoder().encode(text),
		),
	);

	let binary = '';
	signature.forEach((byte) => {
		binary += String.fromCharCode(byte);
	});
	return btoa(binary);
};
