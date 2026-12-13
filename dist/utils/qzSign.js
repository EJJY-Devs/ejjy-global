var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Signs a QZ Tray request with the browser's own Web Crypto: RSASSA-PKCS1-v1_5
// with SHA-512, the same signature jsrsasign's "SHA512withRSA" made, so no
// signing library has to be loaded (it came from a CDN, which an offline PC
// could not reach).
export const signWithKey = (pkcs8Pem, text) => __awaiter(void 0, void 0, void 0, function* () {
    const base64 = pkcs8Pem
        .replace(/-----(BEGIN|END) PRIVATE KEY-----/g, '')
        .replace(/\\n|\s/g, '');
    const der = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
    const key = yield crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-512' }, false, ['sign']);
    const signature = new Uint8Array(yield crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(text)));
    let binary = '';
    signature.forEach((byte) => {
        binary += String.fromCharCode(byte);
    });
    return btoa(binary);
});
