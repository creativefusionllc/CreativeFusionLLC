import { BlogPostPage } from "@/components/blog/blog-post-page"

export default function BlogSlugPage({ params }: { params: { slug: string } }) {
  return <BlogPostPage slug={params.slug} />
}
