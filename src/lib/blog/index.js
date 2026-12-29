
export const BLOG_POSTS = [];

export function getPost(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || null;
}

export function relatedPosts(slug) {
  const currentIndex = BLOG_POSTS.findIndex(
    (post) => post.slug === slug
  );

  if (currentIndex === -1) return [];

  return BLOG_POSTS.filter(
    (post) => post.slug !== slug
  ).slice(0, 3);
}
