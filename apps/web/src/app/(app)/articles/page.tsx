import Image from "next/image";
import Link from "next/link";
import { Clock, Sparkles } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PageTransition, StaggerItem, StaggerList } from "@/components/page-transition";
import { articles } from "@/lib/mock-data";
import { formatCompactNumber } from "@/lib/utils";

export default function ArticlesPage() {
  const [featured, ...rest] = articles;

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Articles</h1>
          <p className="text-sm text-muted-foreground">Long-form writing from developers sharing what they learned.</p>
        </div>

        <Link href="#" className="group mb-8 block overflow-hidden rounded-2xl border border-border bg-surface-1">
          <div className="grid gap-0 sm:grid-cols-2">
            <div className="relative aspect-[16/10] sm:aspect-auto">
              <Image src={featured.coverUrl} alt="" fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center gap-3 p-6">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
                <Sparkles className="size-3" />
                Featured
              </span>
              <h2 className="text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
                {featured.title}
              </h2>
              <p className="line-clamp-2 text-sm text-muted-foreground">{featured.excerpt}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Avatar src={featured.author.avatarUrl} name={featured.author.name} size={22} />
                {featured.author.name}
                <span>&middot;</span>
                <Clock className="size-3.5" />
                {featured.readTime} min read
              </div>
            </div>
          </div>
        </Link>

        <StaggerList>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {rest.map((article) => (
              <StaggerItem key={article.id}>
                <Link href="#" className="group flex flex-col gap-3 overflow-hidden rounded-xl border border-border bg-surface-1">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={article.coverUrl}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-2 p-4 pt-0">
                    <div className="flex flex-wrap gap-1.5">
                      {article.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
                      {article.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</p>
                    <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                      <Avatar src={article.author.avatarUrl} name={article.author.name} size={20} />
                      {article.author.name}
                      <span>&middot;</span>
                      {article.readTime} min &middot; {formatCompactNumber(article.claps)} claps
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </div>
        </StaggerList>
      </div>
    </PageTransition>
  );
}
