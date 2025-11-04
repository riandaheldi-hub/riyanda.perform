import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function EssayWebsite() {
  const [comments, setComments] = useState(() => {
    try {
      const raw = localStorage.getItem("ra_comments_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("ra_comments_v1", JSON.stringify(comments));
  }, [comments]);

  function addComment(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const c = { id: Date.now(), name: name.trim() || "Anon", text: text.trim(), at: new Date().toISOString() };
    setComments([c, ...comments]);
    setText("");
    setName("");
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-black text-gray-100 antialiased">
      <header className="max-w-5xl mx-auto p-6 sm:p-10">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-yellow-400 flex items-center justify-center text-black font-bold">RA</div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Beberapa pemikiran salah yang sudah kita anggap benar</h1>
              <p className="text-sm text-gray-300">oleh Riyanda Albert</p>
            </div>
          </div>
        </nav>
      </header>

      <section id="essay" className="max-w-5xl mx-auto p-6 sm:p-10 space-y-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="rounded-2xl bg-white/5 p-8 shadow-2xl">
          <blockquote className="italic text-lg sm:text-xl">"Terbiasa salah, dikira benar."</blockquote>
          <p className="mt-4 text-sm text-gray-300">Tulisan reflektif ini menelaah asumsi dan paradigma yang sering kita anggap benar.</p>
        </motion.div>

        <article className="space-y-6 text-sm sm:text-base leading-relaxed">
          <section><h2 className="text-xl font-bold mb-2">Sisi Paradigma</h2><p>Analogi “buang sampah” mengajarkan kita bahwa kebenaran tidak selalu lengkap tanpa konteks. Paradigma membentuk cara kita memaknai bahasa dan tindakan.</p></section>
          <section><h2 className="text-xl font-bold mb-2">Sisi Doktrinasi</h2><p>Dari Yakuza hingga Petrus, stigmatisasi terbentuk oleh doktrin sosial. Penulis menolak pandangan bahwa “yang ahli selalu benar” tanpa mempertimbangkan konteks sosial-ekonomi.</p></section>
          <section><h2 className="text-xl font-bold mb-2">Sisi Standarisasi</h2><p>Standar berubah seiring zaman. Apa yang dulu normal kini bisa tidak etis. Penulis mengajak untuk meninjau ulang standar moral, medis, dan sosial.</p></section>
          <section><h2 className="text-xl font-bold mb-2">Sisi Sugesti</h2><p>Eksperimen efek placebo menunjukkan betapa sugesti mempengaruhi kenyataan. Namun, keyakinan tanpa rasionalitas bisa menjerumuskan.</p></section>
          <section><h2 className="text-xl font-bold mb-2">Sisi Normalisasi</h2><p>Banyak hal salah menjadi normal karena diulang. Dari budaya kerja lembur hingga degradasi etika digital — semua dimulai dari kebiasaan kecil yang dibiarkan.</p></section>
          <section><h2 className="text-xl font-bold mb-2">Penutup</h2><p>“Change your way of thinking.” Esai ini mengajak pembaca meninjau ulang segala hal yang dianggap benar tanpa pertimbangan rasional.</p></section>
        </article>
      </section>

      <aside className="max-w-5xl mx-auto p-6 sm:p-10">
        <div className="rounded-xl p-6 bg-white/6 flex flex-col sm:flex-row gap-6 items-center">
          <div className="w-28 h-28 rounded-xl bg-gradient-to-br from-pink-500 to-yellow-400 flex items-center justify-center text-black font-bold text-2xl">RA</div>
          <div>
            <h3 className="text-lg font-semibold">Tentang Penulis</h3>
            <p className="mt-2 text-sm text-gray-300">Riyanda Albert — penulis dan pengamat sosial yang menyoroti budaya, doktrinasi, dan normalisasi sosial modern.</p>
          </div>
        </div>
      </aside>

      <section id="comments" className="max-w-5xl mx-auto p-6 sm:p-10">
        <div className="rounded-2xl p-6 bg-white/4">
          <h3 className="text-lg font-semibold mb-4">Komentar Pembaca</h3>
          <form onSubmit={addComment} className="flex flex-col gap-3 mb-6">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama (opsional)" className="px-3 py-2 rounded-md bg-white/5" />
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder="Tulis komentar..." className="px-3 py-2 rounded-md bg-white/5"></textarea>
            <button type="submit" className="px-4 py-2 rounded-md bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-semibold">Kirim</button>
          </form>

          {comments.length === 0 ? <p className="text-sm text-gray-400">Belum ada komentar.</p> : comments.map(c => (
            <div key={c.id} className="p-3 mb-3 bg-white/6 rounded-md">
              <div className="font-semibold">{c.name}</div>
              <div className="text-xs text-gray-400">{new Date(c.at).toLocaleString()}</div>
              <p className="mt-2 text-sm">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-gray-500 p-6">© {new Date().getFullYear()} Riyanda Albert — All rights reserved.</footer>
    </main>
  );
}
