import CategoryCard from "./CategoryCard";

const categories = [
  { name: "Body Fillers", products: 3, icon: "/Union.png"},
  { name: "Primers", products: 5,icon: "/Union1.png" },
  { name: "Hardeners", products: 3,icon: "/Union2.png" },
  { name: "Masking Solutions", products: 8,icon: "/Union3.png" },
  { name: "Paint Preparation", products: 11,icon: "/Union4.png" },
  { name: "Paint Spraying", products: 1,icon: "/Union5.png" },
];

export default function ProductCategories() {
  return (
    <section className="py-20 text-center">
      
      <button className="text-xs px-4 py-1 bg-[#0a3a35] rounded-full">
        CATEGORIES
      </button>

      <h2 className="text-4xl font-semibold mt-4">
        Product Categories
      </h2>

      <p className="text-gray-400 max-w-xl mx-auto mt-4">
        There are many variations of passages of Lorem Ipsum available,
        but the majority have suffered alteration in some form.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mt-16">
        {categories.map((cat, index) => (
          <CategoryCard key={index} data={cat} />
        ))}
      </div>

    </section>
  );
}