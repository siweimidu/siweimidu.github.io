/* VEIL 像素置换 Worker：importScripts('cipher.js') 后按消息驱动 */
self.onmessage = function (e) {
  var d = e.data || {};
  if (typeof d.sd !== 'Uint8ClampedArray') return;
  var t0 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  var res = self.VeilCipher.process(d.sd, d.w, d.h, d.op);
  var t1 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  self.postMessage({ id: d.id, pixels: res.pixels, legacy: res.legacy, ms: Math.max(0.1, t1 - t0) }, [res.pixels.buffer]);
};
