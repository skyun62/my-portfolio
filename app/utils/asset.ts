// 把 public/ 裡的圖片路徑加上網站的 base URL。
// 網站部署在 https://帳號.github.io/my-portfolio/ 這種子路徑時，
// "/portrait.svg" 會變成 "/my-portfolio/portrait.svg"，圖片才找得到。
// 之後新增圖片時，寫法：<img :src="asset('/檔名.jpg')">
export function asset(path: string): string {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path
  const base = useRuntimeConfig().app.baseURL || '/'
  return base.replace(/\/+$/, '') + path
}
