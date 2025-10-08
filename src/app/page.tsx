export default function Home() {
  return (
    <div className="p-6 space-y-8">
      {/* Carousel Berita */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Kesehatan Mental Gen Z</h2>
        <p>Generasi Z dikenal sebagai generasi yang paling terhubung dengan dunia digital. Namun di balik kemajuan teknologi, mereka juga menghadapi tekanan mental yang cukup besar. Perubahan sosial, ekspektasi tinggi, serta paparan media sosial yang konstan membuat isu kesehatan mental menjadi sorotan penting di kalangan Gen Z.</p>
        <img
          className="rounded-t-lg"
          src="/image/dialog.jpg"
          alt=""
          width={400}
          height={250}
        />
      </div>

      {/* Konten Berita */}
      <div>
        <h3 className="text-xl font-semibold mb-2">Pemerintah Luncurkan Program “Digital Sehat” untuk Dukung Kesehatan Mental Gen Z</h3>
        <p className="text-gray-700">
          Pemerintah mengumumkan kebijakan baru yang bertujuan untuk mendukung kesejahteraan mental generasi muda di Indonesia.
Program ini melibatkan kerja sama lintas sektor — termasuk kementerian pendidikan, kesehatan, dan komunikasi — untuk memberikan edukasi digital sehat serta layanan konseling berbasis online.

“Kami ingin memastikan bahwa teknologi digunakan untuk memperkuat, bukan melemahkan, kondisi psikologis generasi muda,” ujar Menteri Kominfo dalam konferensi pers di Jakarta.
        </p>
      </div>
    </div>
  );
}
