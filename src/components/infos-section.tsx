// src/components/infos-section.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import type { DesignId } from "@/lib/design-constants";

const PLACEHOLDER_IMAGE = "https://placekitten.com/400/225";

const ARTICLES = [
  {
    id: "1",
    title: "Merab Dvalishvili est de retour pour affronter une légende de l'UFC, mais pas en MMA",
    excerpt:
      "Merab Dvalishvili ne va pas revenir dans la cage de l'UFC d'aussitôt. Le Géorgien va affronter Henry Cejudo dans un combat de lutte, le 18 avril à Philadelphie.",
    href: "https://www.actumma.com/merab-dvalishvili-est-de-retour-pour-affronter-une-legende-de-lufc-mais-pas-en-mma/174747/",
    image:
      "https://www.actumma.com/wp-content/uploads/2026/03/merab-dvalishvili-retour-lutte-henry-cejudo-raf.jpg",
  },
  {
    id: "2",
    title: "Jack Della Maddalena de retour en tête d'affiche de l'UFC Perth",
    excerpt:
      "L'ancien champion welterweight sera en tête d'affiche du prochain événement à Perth le 2 mai, face à Carlos Prates. Un choc entre deux finisseurs.",
    href: "https://www.actumma.com/jack-della-maddalena-de-retour-en-tete-daffiche-de-lufc-perth-decouvrez-son-adversaire/174698/",
    image:
      "https://www.actumma.com/wp-content/uploads/2026/03/jack-della-maddalena-retour-ufc-perth.jpg",
  },
  {
    id: "3",
    title: "Max Holloway veut affronter cet ancien adversaire à la Maison Blanche : « On a un passif… »",
    excerpt:
      "Max Holloway se projette sur l'UFC Maison Blanche et a identifié son adversaire idéal : Conor McGregor. « C'est Conor McGregor, mec, il faut que tu acceptes ce combat. »",
    href: "https://www.actumma.com/max-holloway-veut-affronter-cet-ancien-adversaire-a-la-maison-blanche-on-a-un-passif/174664/",
    image: "/max-holloway-card.png",
  },
];

function ArticleCardMain({
  article,
}: {
  article: (typeof ARTICLES)[0];
}) {
  const [imgError, setImgError] = useState(false);
  const imgSrc = imgError ? PLACEHOLDER_IMAGE : article.image;

  return (
    <a
      href={article.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-fmmaf-bg-card border border-zinc-800 rounded-lg overflow-hidden hover:border-fmmaf-accent/50 hover:shadow-lg hover:shadow-fmmaf-accent/5 transition-all duration-200"
    >
      <div className="relative aspect-video w-full bg-zinc-800">
        <Image
          src={imgSrc}
          alt=""
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized
          onError={() => setImgError(true)}
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-base font-bold text-zinc-200 mb-2 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-zinc-500 text-sm leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
        <span className="inline-block mt-4 text-sm font-bold text-fmmaf-accent group-hover:text-fmmaf-accent-hover transition-colors">
          Lire sur ActuMMA →
        </span>
      </div>
    </a>
  );
}

function ArticleCardV2({
  article,
}: {
  article: (typeof ARTICLES)[0];
}) {
  const [imgError, setImgError] = useState(false);
  const imgSrc = imgError ? PLACEHOLDER_IMAGE : article.image;

  return (
    <a
      href={article.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-white border border-zinc-200 rounded-lg overflow-hidden hover:border-fmmaf-accent/60 hover:shadow-lg hover:shadow-fmmaf-accent/10 transition-all duration-200"
    >
      <div className="relative aspect-video w-full bg-zinc-200">
        <Image
          src={imgSrc}
          alt=""
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized
          onError={() => setImgError(true)}
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-base font-bold text-zinc-900 mb-2 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-zinc-900 text-sm leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
        <span className="inline-block mt-4 text-sm font-bold text-fmmaf-accent group-hover:text-fmmaf-accent-hover transition-colors">
          Lire sur ActuMMA →
        </span>
      </div>
    </a>
  );
}

function ArticleCardV3({
  article,
}: {
  article: (typeof ARTICLES)[0];
}) {
  const [imgError, setImgError] = useState(false);
  const imgSrc = imgError ? PLACEHOLDER_IMAGE : article.image;

  return (
    <a
      href={article.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block card-neon glass-panel rounded-da-md overflow-hidden"
    >
      <div className="relative aspect-video w-full bg-fmmaf-bg-elevated overflow-hidden">
        <Image
          src={imgSrc}
          alt=""
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-[220ms]"
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized
          onError={() => setImgError(true)}
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-base font-bold text-white mb-2 line-clamp-2 group-hover:text-fmmaf-accent transition-colors">
          {article.title}
        </h3>
        <p className="text-fmmaf-text-soft text-sm leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
        <span className="inline-block mt-4 text-sm font-bold text-fmmaf-accent group-hover:text-fmmaf-accent-hover transition-colors">
          Lire sur ActuMMA →
        </span>
      </div>
    </a>
  );
}

function InfosMain() {
  return (
    <section
      id="infos-mma"
      className="py-24 bg-[var(--color-bg)] border-t border-zinc-800/50"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-outline text-center mb-4 uppercase">
          Toutes les infos du MMA
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-8 shadow-fmmaf-accent-line" />
        <p className="text-center text-zinc-400 mb-16 max-w-2xl mx-auto">
          Actualités, événements et résultats — suivez l'actualité du MMA avec ActuMMA.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {ARTICLES.map((article) => (
            <ArticleCardMain key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InfosV2() {
  return (
    <section
      id="infos-mma"
      className="py-24 bg-[var(--color-bg)] border-t border-zinc-300/80"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-zinc-900 text-center mb-4 uppercase">
          Toutes les infos du MMA
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-8 shadow-fmmaf-accent-line" />
        <p className="text-center text-zinc-900 mb-16 max-w-2xl mx-auto">
          Actualités, événements et résultats — suivez l'actualité du MMA avec ActuMMA.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {ARTICLES.map((article) => (
            <ArticleCardV2 key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InfosV3() {
  return (
    <section
      id="infos-mma"
      className="py-24 border-t border-white/[0.08]"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-white text-center mb-4 uppercase" suppressHydrationWarning>
          Toutes les infos du MMA
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-12 shadow-fmmaf-accent-line" />
        <p className="text-center text-fmmaf-text-soft text-base leading-relaxed mb-16 max-w-2xl mx-auto">
          Actualités, événements et résultats — suivez l'actualité du MMA avec ActuMMA.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {ARTICLES.map((article) => (
            <ArticleCardV3 key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface InfosSectionProps {
  design: DesignId;
}

export function InfosSection({ design }: InfosSectionProps) {
  if (design === "main") return <InfosMain />;
  if (design === "v2") return <InfosV2 />;
  return <InfosV3 />;
}
