import { BlogCategoryPage } from "@/components/blog/blog-category-page"

export default function CategoryPage({ params }: { params: { slug: string } }) {
  return <BlogCategoryPage slug={params.slug} />
}
