"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Bookmark,
  ChefHat,
  Clock3,
  Flame,
  Menu,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Utensils
} from "lucide-react";
import { recipes } from "./recipes";

const categoryStyles = [
  { icon: Utensils, color: "bg-amber-100 text-amber-800" },
  { icon: Sparkles, color: "bg-emerald-100 text-emerald-800" },
  { icon: Flame, color: "bg-rose-100 text-rose-800" },
  { icon: ChefHat, color: "bg-sky-100 text-sky-800" }
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const featuredRecipe = recipes[recipes.length - 1];
  const heroRecipes = recipes.slice(-4).reverse();

  const categories = useMemo(() => {
    return Array.from(new Set(recipes.map((recipe) => recipe.category))).map((title, index) => {
      const style = categoryStyles[index % categoryStyles.length];
      return {
        title,
        count: recipes.filter((recipe) => recipe.category === title).length,
        ...style
      };
    });
  }, []);

  const filteredRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const matchesCategory = !selectedCategory || recipe.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        recipe.title.toLowerCase().includes(normalizedQuery) ||
        recipe.category.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory(null);
  };

  const selectCategory = (category: string) => {
    setQuery("");
    setSelectedCategory((currentCategory) => (currentCategory === category ? null : category));
  };

  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-tomato text-white shadow-soft">
              <ChefHat size={22} />
            </span>
            <span className="font-display text-2xl font-bold tracking-normal">Savorly</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-semibold text-black/60 md:flex">
            <a className="transition hover:text-tomato" href="#trending">Trending</a>
            <a className="transition hover:text-tomato" href="#categories">Categories</a>
            <a className="transition hover:text-tomato" href="#recipes">Recipes</a>
          </div>

          <button className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md md:hidden" aria-label="Open menu">
            <Menu size={20} />
          </button>
          <button className="hidden rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-tomato md:block">
            Submit recipe
          </button>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:pb-16 lg:pt-16">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-tomato/15 bg-white px-4 py-2 text-sm font-bold text-tomato shadow-sm">
            <Flame size={16} />
            {recipes.length} seasonal recipes
          </div>
          <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-normal text-ink sm:text-6xl lg:text-7xl">
            Discover meals worth saving.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-black/62">
            Search bright breakfasts, relaxed dinners, and chef-loved comfort food through a visual recipe board made for hungry scrolling.
          </p>

          <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-[2rem] border border-black/8 bg-white p-2 shadow-soft transition duration-300 focus-within:border-tomato/40 focus-within:shadow-2xl">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream text-tomato">
              <Search size={21} />
            </div>
            <input
              aria-label="Search recipes"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-base font-medium outline-none placeholder:text-black/35"
              placeholder="Search pasta, tacos, brunch..."
            />
            <button
              onClick={clearFilters}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:scale-105 hover:bg-tomato"
              aria-label="Clear recipe filters"
              type="button"
            >
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {heroRecipes.map((recipe, index) => (
            <Link
              href={`/recipes/${recipe.slug}`}
              key={recipe.title}
              className={`group relative block cursor-pointer overflow-hidden rounded-[2rem] bg-white shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-2xl ${index % 2 ? "mt-8" : ""}`}
            >
              <div className="relative h-56 sm:h-72">
                <Image src={recipe.image} alt={recipe.title} fill priority={index < 2} className="object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent transition duration-500 group-hover:from-black/65" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-ink backdrop-blur">
                  {recipe.category}
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <h2 className="line-clamp-2 text-lg font-extrabold leading-tight text-white">{recipe.title}</h2>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-tomato">Browse by mood</p>
            <h2 className="mt-2 font-display text-4xl font-bold">Popular categories</h2>
          </div>
          <button
            onClick={clearFilters}
            className="hidden text-sm font-bold text-black/55 transition hover:text-tomato sm:block"
            type="button"
          >
            View all
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.title;
            return (
              <button
                key={category.title}
                onClick={() => selectCategory(category.title)}
                className={`group flex cursor-pointer items-center gap-4 rounded-[1.75rem] border p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft ${
                  isActive
                    ? "border-tomato/40 bg-ink text-white shadow-soft"
                    : "border-black/6 bg-white text-ink"
                }`}
                type="button"
                aria-pressed={isActive}
              >
                <span className={`grid h-14 w-14 place-items-center rounded-2xl transition duration-300 ${isActive ? "bg-white text-tomato" : category.color}`}>
                  <Icon size={23} />
                </span>
                <span>
                  <span className={`block text-lg font-extrabold ${isActive ? "text-white" : "text-ink"}`}>{category.title}</span>
                  <span className={`text-sm font-semibold ${isActive ? "text-white/65" : "text-black/45"}`}>
                    {category.count} recipe{category.count === 1 ? "" : "s"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section id="trending" className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Link
          href={`/recipes/${featuredRecipe.slug}`}
          className="group block cursor-pointer overflow-hidden rounded-[2.25rem] bg-ink text-white shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-2xl"
        >
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white transition group-hover:bg-white/15">
                <Star size={16} className="fill-white" />
                Trending this week
              </div>
              <h2 className="font-display text-4xl font-bold leading-tight transition duration-300 group-hover:text-white/90 sm:text-5xl">
                {featuredRecipe.title}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/70">
                {featuredRecipe.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-ink">{featuredRecipe.duration}</span>
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white">Intermediate</span>
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white">{featuredRecipe.category}</span>
              </div>
            </div>
            <div className="relative min-h-[21rem]">
              <Image src={featuredRecipe.image} alt={featuredRecipe.title} fill className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
          </div>
        </Link>
      </section>

      <section id="recipes" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:pb-20">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-sage">Fresh finds</p>
            <h2 className="mt-2 font-display text-4xl font-bold">
              {selectedCategory ? `${selectedCategory} recipes` : "Recipes to bookmark"}
            </h2>
          </div>
          {(query || selectedCategory) && (
            <button
              onClick={clearFilters}
              className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-extrabold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-tomato/30 hover:text-tomato"
              type="button"
            >
              Clear
            </button>
          )}
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredRecipes.map((recipe) => (
              <Link
                href={`/recipes/${recipe.slug}`}
                key={recipe.title}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5 transition duration-500 hover:-translate-y-2 hover:shadow-soft"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image src={recipe.image} alt={recipe.title} fill className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition group-hover:scale-105 group-hover:bg-tomato group-hover:text-white" aria-hidden="true">
                    <Bookmark size={19} />
                  </span>
                </div>
                <div className="flex min-h-[9.5rem] flex-1 flex-col justify-between p-5">
                  <h3 className="line-clamp-2 text-xl font-extrabold leading-tight text-ink transition group-hover:text-tomato">{recipe.title}</h3>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-extrabold ${recipe.accent}`}>
                      {recipe.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-xs font-extrabold text-ink">
                      <Clock3 size={14} />
                      {recipe.duration}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-black/6 bg-white p-8 text-center shadow-sm">
            <p className="font-display text-3xl font-bold text-ink">No recipes found</p>
            <p className="mx-auto mt-3 max-w-md text-base leading-7 text-black/55">
              Try a different title or category. The kitchen is still open.
            </p>
            <button
              onClick={clearFilters}
              className="mt-6 rounded-full bg-ink px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-tomato"
              type="button"
            >
              Reset search
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
