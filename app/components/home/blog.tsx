"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { BLOG_COPY, type BlogPost } from "@/app/lib/data/blog";
import {
  IN_VIEW_ONCE,
  cardHover,
  cardImageHover,
  fadeUpIn,
  staggerContainer,
} from "@/app/lib/motion";

const INSTANT: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.001 } },
};

const SIZE_CLASSES: Record<BlogPost["size"], string> = {
  featured: "lg:col-span-8 lg:row-span-2",
  tall: "lg:col-span-4 lg:row-span-2",
  wide: "lg:col-span-6",
  standard: "lg:col-span-3",
};

function MetaRow({
  post,
  tone = "muted",
}: {
  post: BlogPost;
  tone?: "muted" | "light";
}) {
  const base = tone === "light" ? "text-white/75" : "text-foreground/55";
  const dot = tone === "light" ? "bg-white/50" : "bg-foreground/30";
  return (
    <div className={`flex items-center gap-2 text-[12px] ${base}`}>
      <span className="font-medium">{post.category}</span>
      <span aria-hidden className={`size-1 rounded-full ${dot}`} />
      <span>{post.date}</span>
      <span aria-hidden className={`size-1 rounded-full ${dot}`} />
      <span>{post.readTime}</span>
    </div>
  );
}

function FeaturedTile({ post, reduced }: { post: BlogPost; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className={`group relative overflow-hidden rounded-3xl bg-primary text-white ${SIZE_CLASSES.featured}`}
    >
      <motion.a
        href={post.href}
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="relative flex h-full min-h-[360px] flex-col justify-end lg:min-h-[480px]"
      >
        <motion.div
          variants={reduced ? undefined : cardImageHover}
          className="absolute inset-0"
        >
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />

        <div className="relative z-10 flex flex-col gap-4 p-6 sm:p-8 lg:p-10">
          <MetaRow post={post} tone="light" />
          <h3 className="max-w-[22ch] text-[22px] font-bold leading-tight sm:text-[26px] lg:text-[32px]">
            {post.title}
          </h3>
          <p className="max-w-[52ch] text-[13px] leading-relaxed text-white/75 sm:text-[14px]">
            {post.excerpt}
          </p>
          <span className="mt-2 inline-flex items-center gap-2 text-[13px] font-medium text-white">
            Read the story
            <ArrowUpRight
              size={16}
              strokeWidth={2}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </motion.a>
    </motion.article>
  );
}

function TallTile({ post, reduced }: { post: BlogPost; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className={`group relative overflow-hidden rounded-3xl bg-tertiary ${SIZE_CLASSES.tall}`}
    >
      <motion.a
        href={post.href}
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="relative flex h-full min-h-[360px] flex-col justify-end text-white lg:min-h-[480px]"
      >
        <motion.div
          variants={reduced ? undefined : cardImageHover}
          className="absolute inset-0"
        >
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="relative z-10 flex flex-col gap-3 p-6 sm:p-7">
          <MetaRow post={post} tone="light" />
          <h3 className="max-w-[18ch] text-[18px] font-semibold leading-snug sm:text-[20px] text-white">
            {post.title}
          </h3>
          <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/90">
            Read more
            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </motion.a>
    </motion.article>
  );
}

function WideTile({ post, reduced }: { post: BlogPost; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className={`group relative overflow-hidden rounded-3xl bg-primary text-white ${SIZE_CLASSES.wide}`}
    >
      <motion.a
        href={post.href}
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="relative flex h-full min-h-70 flex-col justify-end"
      >
        <motion.div
          variants={reduced ? undefined : cardImageHover}
          className="absolute inset-0"
        >
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-black/10" />

        <div className="relative z-10 flex flex-col gap-3 p-6 sm:p-7">
          <MetaRow post={post} tone="light" />
          <h3 className="max-w-[32ch] text-[17px] font-semibold leading-snug text-white sm:text-[18px]">
            {post.title}
          </h3>
          <p className="max-w-[52ch] text-[13px] leading-relaxed text-white/75">
            {post.excerpt}
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-white">
            Read more
            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </motion.a>
    </motion.article>
  );
}

function StandardTile({ post, reduced }: { post: BlogPost; reduced: boolean }) {
  return (
    <motion.article
      variants={reduced ? INSTANT : fadeUpIn}
      className={`group relative overflow-hidden rounded-3xl bg-primary text-white ${SIZE_CLASSES.standard}`}
    >
      <motion.a
        href={post.href}
        variants={reduced ? undefined : cardHover}
        initial="rest"
        whileHover={reduced ? undefined : "hover"}
        className="relative flex h-full min-h-60 flex-col justify-end"
      >
        <motion.div
          variants={reduced ? undefined : cardImageHover}
          className="absolute inset-0"
        >
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 22vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-black/10" />

        <div className="relative z-10 flex flex-col gap-3 p-5 sm:p-6">
          <MetaRow post={post} tone="light" />
          <h3 className="max-w-[22ch] text-[16px] font-semibold leading-snug text-white">
            {post.title}
          </h3>
          <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-white">
            Read more
            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </motion.a>
    </motion.article>
  );
}

function BlogTile({ post, reduced }: { post: BlogPost; reduced: boolean }) {
  switch (post.size) {
    case "featured":
      return <FeaturedTile post={post} reduced={reduced} />;
    case "tall":
      return <TallTile post={post} reduced={reduced} />;
    case "wide":
      return <WideTile post={post} reduced={reduced} />;
    case "standard":
    default:
      return <StandardTile post={post} reduced={reduced} />;
  }
}

export default function Blog({ posts }: { posts: BlogPost[] }) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = !!prefersReducedMotion;
  const pick = (v: Variants) => (reduced ? INSTANT : v);

  return (
    <section aria-labelledby={BLOG_COPY.headingId} className="bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW_ONCE}
        variants={staggerContainer({
          staggerChildren: reduced ? 0 : 0.08,
        })}
        className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <motion.div
          variants={pick(fadeUpIn)}
          className="mx-auto max-w-2xl text-center"
        >
          <h2
            id={BLOG_COPY.headingId}
            className="mt-4 text-[26px] sm:text-[30px] lg:text-[40px] font-bold tracking-tight text-foreground leading-tight"
          >
            {BLOG_COPY.title}
          </h2>
          <p className="mt-4 text-[13px] sm:text-[14px] leading-relaxed text-foreground/60">
            {BLOG_COPY.description}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer({
            staggerChildren: reduced ? 0 : 0.07,
            delayChildren: reduced ? 0 : 0.05,
          })}
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-12 lg:auto-rows-[minmax(220px,auto)]"
        >
          {posts.map((post) => (
            <BlogTile key={post.id} post={post} reduced={reduced} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
