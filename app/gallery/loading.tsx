export default function GalleryLoading() {
  return (
    <main className="min-h-screen animate-pulse bg-[#F5F7F2]">
      <div className="h-[420px] bg-[#E9EEE8] sm:h-[480px] lg:h-[540px]" />
      <section className="mx-auto max-w-7xl space-y-8 px-5 py-20 sm:px-8 lg:px-16">
        <div className="h-10 max-w-md rounded-lg bg-[#E9EEE8]" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-72 rounded-3xl bg-[#E9EEE8]" />
          ))}
        </div>
      </section>
    </main>
  );
}
