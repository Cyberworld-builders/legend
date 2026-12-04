import { validateAllPostFiles, validatePostFrontmatter } from '../lib/posts';

describe('blog frontmatter', () => {
  test('all posts pass lib/posts.ts validation', () => {
    expect(() => validateAllPostFiles()).not.toThrow();
  });

  test('reports file and field for invalid frontmatter', () => {
    expect(() =>
      validatePostFrontmatter('bad-slug.mdx', {
        title: 'T',
        description: 'D',
        slug: 'wrong-slug',
        publishedDate: '2026-01-01',
      })
    ).toThrow(/Invalid frontmatter in content\/blog\/bad-slug\.mdx/);
    expect(() =>
      validatePostFrontmatter('x.mdx', {
        title: 'T',
        description: 'D',
        slug: 'x',
        publishedDate: '2026-01-01',
        author: 'Jay',
      })
    ).toThrow(/unknown field author/);
  });
});