// src/lib/images.js
/** Ask Cloudinary for a right-sized, compressed copy. Other addresses are used as they are. */
export function img(url, width = 1600) {
  if (!url) return "";
  return url.includes("res.cloudinary.com/") ? url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`) : url;
}
