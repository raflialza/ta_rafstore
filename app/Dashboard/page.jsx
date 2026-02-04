export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl bg-white rounded-2xl shadow-xl p-8 text-center">
        <h1 className="text-4xl font-extrabold text-blue-600 mb-4">
          Tentang Kami
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Halo! Ini adalah halaman About yang telah dipercantik. Kami
          berdedikasi untuk memberikan pengalaman web yang luar biasa dengan
          desain yang minimalis namun tetap fungsional.
        </p>
        <div className="mt-8">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition duration-300">
            Pelajari Selengkapnya
          </button>
        </div>
      </div>
    </div>
  );
}
