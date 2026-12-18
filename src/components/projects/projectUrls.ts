export const getProjectLinkHref = (value: string | null | undefined) => {
  const href = value?.trim();
  if (!href || !/^https?:\/\//i.test(href)) return undefined;

  try {
    const url = new URL(href);
    return url.username || url.password ? undefined : url.href;
  } catch {
    return undefined;
  }
};

export const getProjectImageSrc = (value: string | null | undefined) => {
  const src = value?.trim();
  if (!src?.startsWith('/')) return getProjectLinkHref(src);

  try {
    const origin = 'https://portfolio.invalid';
    const url = new URL(src, origin);

    // 호스트가 없는 사이트 내부 경로만 이미지 최적화에 전달합니다.
    if (url.origin === origin && !url.pathname.startsWith('//') && !src.startsWith('//')) {
      return `${url.pathname}${url.search}`;
    }
  } catch {
    return undefined;
  }
};
