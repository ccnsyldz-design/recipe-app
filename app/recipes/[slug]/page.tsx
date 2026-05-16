import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChefHat, Clock3, Sparkles } from "lucide-react";
import { getRecipe, recipes } from "../../recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipe(slug);

  if (!recipe) {
    return {
      title: "Recipe not found | Savorly"
    };
  }

  return {
    title: `${recipe.title} | Savorly`,
    description: recipe.summary
  };
}

export default async function RecipeDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipe(slug);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#fffaf3]">
      <nav className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-tomato text-white shadow-soft">
              <ChefHat size={22} />
            </span>
            <span className="font-display text-2xl font-bold tracking-normal">Savorly</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-bold text-ink shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <ArrowLeft size={17} />
            Back
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] max-h-[42rem] overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-black/5">
           <Image
  src={recipe.image}
  alt={recipe.title}
  width={700}
  height={700}
  priority
 className="w-full max-h-[500px] object-cover rounded-[2rem]"
           />         
</div>
          </div>

          <article className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap gap-3">
              <span className={`rounded-full px-4 py-2 text-sm font-extrabold ${recipe.accent}`}>{recipe.category}</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-extrabold text-ink">
                <Clock3 size={16} />
                {recipe.duration}
              </span>
            </div>

            <header className="mt-7 border-b border-black/8 pb-8">
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-tomato">Recipe journal</p>
              <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
                {recipe.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-black/62">{recipe.summary}</p>
            </header>

            <div className="mt-9 grid gap-10 xl:grid-cols-[0.85fr_1.15fr]">
              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cream text-tomato">
                    <Sparkles size={20} />
                  </span>
                  <h2 className="font-display text-3xl font-bold">Ingredients</h2>
                </div>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient) => (
                    <li key={ingredient} className="flex gap-3 text-base font-semibold leading-7 text-black/68">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-tomato" />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="mb-5 font-display text-3xl font-bold">Instructions</h2>
                <ol className="space-y-5">
                  {recipe.instructions.map((step, index) => (
                    <li key={step} className="grid grid-cols-[2.75rem_1fr] gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-sm font-extrabold text-white">
                        {index + 1}
                      </span>
                      <p className="pt-2 text-base font-medium leading-8 text-black/68">{step}</p>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
