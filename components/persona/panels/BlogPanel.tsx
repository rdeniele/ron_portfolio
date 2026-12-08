import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const postsByDate = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function BlogPanel() {
  return (
    <div className="px-5 py-5 sm:px-7">
      <ul className="grid gap-2">
        {postsByDate.map((post, i) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              data-autofocus={i === 0 || undefined}
              className="group flex gap-4 rounded-md border border-transparent p-2 transition-colors duration-150 hover:border-line hover:bg-sunk"
            >
              <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-sm border border-line bg-sunk sm:block">
                <Image src={post.image} alt={post.imageAlt} fill sizes="112px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="label text-faint">{formatDate(post.date)}</p>
                <h3 className="mt-1 text-body font-semibold leading-snug text-ink group-hover:text-accent-ink">
                  {post.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-fine leading-relaxed text-muted">{post.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/blog"
        className="pm-btn press mt-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-fine text-ink hover:border-accent"
      >
        all posts
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
