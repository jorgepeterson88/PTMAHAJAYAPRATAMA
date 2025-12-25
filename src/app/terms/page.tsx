'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ArrowLeft, FileText, AlertCircle, CheckCircle, Gavel } from 'lucide-react'
import Link from 'next/link'

export default function Terms() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white'}`}>
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link href="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold">MJP</span>
                </div>
                <div>
                  <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                    PT MAHA JAYA PRATAMA
                  </h1>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium flex items-center space-x-2">
                <ArrowLeft size={16} />
                <span>Kembali</span>
              </Link>
              <Link href="/privacy" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Privacy</Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-3">
                <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2 flex items-center space-x-2">
                  <ArrowLeft size={16} />
                  <span>Kembali</span>
                </Link>
                <Link href="/privacy" className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Privacy</Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FileText className="text-white" size={36} />
              </div>
              <h1 className="text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Terms and Conditions
                </span>
              </h1>
              <p className="text-gray-600 text-lg">
                Syarat dan Ketentuan <span className="font-semibold text-blue-600">PT MAHA JAYA PRATAMA</span>
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-yellow-500 mx-auto rounded-full mt-4"></div>
            </div>

            {/* Last Updated */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <p className="text-sm text-blue-800">
                <strong>Terakhir diperbarui:</strong> {new Date().toLocaleDateString('id-ID', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>

            {/* Terms Content */}
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-3">
                  <Gavel className="text-blue-600" size={24} />
                  <span>Pendahuluan</span>
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Selamat datang di <span className="font-semibold text-blue-600">PT MAHA JAYA PRATAMA</span>. 
                  Syarat dan Ketentuan ini mengatur penggunaan layanan yang kami sediakan. 
                  Dengan mengakses atau menggunakan layanan kami, Anda setuju untuk terikat oleh 
                  syarat dan ketentuan ini.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, 
                  Anda tidak boleh menggunakan layanan kami.
                </p>
              </section>

              {/* Definitions */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Definisi</h2>
                <div className="space-y-3">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-semibold text-gray-800 mb-1">"Perusahaan"</p>
                    <p className="text-gray-700">Merujuk pada PT MAHA JAYA PRATAMA</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-semibold text-gray-800 mb-1">"Layanan"</p>
                    <p className="text-gray-700">Merujuk pada semua layanan yang disediakan oleh Perusahaan</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-semibold text-gray-800 mb-1">"Pengguna"</p>
                    <p className="text-gray-700">Merujuk pada individu atau entitas yang menggunakan Layanan kami</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-semibold text-gray-800 mb-1">"Konten"</p>
                    <p className="text-gray-700">Merujuk pada semua informasi, teks, gambar, dan materi lain yang tersedia melalui Layanan</p>
                  </div>
                </div>
              </section>

              {/* Use of Service */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-3">
                  <CheckCircle className="text-blue-600" size={24} />
                  <span>Penggunaan Layanan</span>
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Kewajiban Pengguna</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>Memberikan informasi yang akurat dan lengkap</li>
                      <li>Memelihara keamanan informasi akun Anda</li>
                      <li>Tidak menggunakan layanan untuk tujuan ilegal</li>
                      <li>Mematuhi semua peraturan yang berlaku</li>
                      <li>Tidak mengganggu atau merusak layanan</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Larangan</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>Menggunakan layanan untuk aktivitas penipuan</li>
                      <li>Mengirimkan virus atau malware</li>
                      <li>Melanggar hak kekayaan intelektual</li>
                      <li>Mengumpulkan data pengguna lain tanpa izin</li>
                      <li>Mencoba mendapatkan akses tidak sah ke sistem</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Intellectual Property */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Hak Kekayaan Intelektual</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Semua hak kekayaan intelektual dalam Layanan dan Konten dimiliki oleh 
                  <span className="font-semibold text-blue-600"> PT MAHA JAYA PRATAMA</span> 
                  atau pemberi lisensi kami. Ini termasuk namun tidak terbatas pada:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Logo dan merek dagang</li>
                  <li>Desain dan tampilan situs web</li>
                  <li>Konten teks dan grafis</li>
                  <li>Perangkat lunak dan kode</li>
                  <li>Database dan informasi terstruktur</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Anda tidak boleh menggunakan, menyalin, mereproduksi, atau mendistribusikan 
                  materi kami tanpa izin tertulis dari kami.
                </p>
              </section>

              {/* User Content */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Konten Pengguna</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Dengan mengirimkan konten kepada kami, Anda memberikan kami lisensi 
                  non-eksklusif, global, dan bebas royalti untuk:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Menggunakan konten untuk menyediakan layanan</li>
                  <li>Memodifikasi konten untuk tujuan teknis</li>
                  <li>Menyimpan konten sesuai kebutuhan operasional</li>
                  <li>Berbagi konten dengan mitra layanan jika diperlukan</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Anda tetap menjadi pemilik konten yang Anda kirimkan dan bertanggung jawab 
                  atas keakuratan dan kelegalannya.
                </p>
              </section>

              {/* Payment Terms */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Syarat Pembayaran</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Metode Pembayaran</h3>
                    <p className="text-gray-700">
                      Kami menerima berbagai metode pembayaran yang akan diinformasikan 
                      saat transaksi. Semua pembayaran harus dilakukan dalam mata uang Rupiah.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Jadwal Pembayaran</h3>
                    <p className="text-gray-700">
                      Pembayaran harus diselesaikan sesuai dengan jadwal yang disepakati 
                      dalam kontrak atau invoice. Keterlambatan pembayaran dapat dikenakan denda.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Pengembalian Dana</h3>
                    <p className="text-gray-700">
                      Pengembalian dana akan diproses sesuai dengan kebijakan yang berlaku 
                      dan kondisi tertentu. Permintaan pengembalian harus diajukan secara tertulis.
                    </p>
                  </div>
                </div>
              </section>

              {/* Limitation of Liability */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-3">
                  <AlertCircle className="text-blue-600" size={24} />
                  <span>Pembatasan Tanggung Jawab</span>
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Sejauh diizinkan oleh hukum, <span className="font-semibold text-blue-600">PT MAHA JAYA PRATAMA</span> 
                  tidak bertanggung jawab atas:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Kerugian tidak langsung, insidental, atau konsekuensial</li>
                  <li>Kehilangan data atau keuntungan</li>
                  <li>Gangguan layanan yang tidak dapat kami kendalikan</li>
                  <li>Kerusakan yang disebabkan oleh pihak ketiga</li>
                  <li>Kegagalan teknis atau pemadaman sistem</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Tanggung jawab maksimal kami tidak melebihi jumlah yang telah Anda bayarkan 
                  kepada kami dalam enam bulan terakhir.
                </p>
              </section>

              {/* Termination */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Pengakhiran Layanan</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Pengakhiran oleh Pengguna</h3>
                    <p className="text-gray-700">
                      Anda dapat mengakhiri penggunaan layanan kami kapan saja dengan 
                      memberitahu kami secara tertulis.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Pengakhiran oleh Perusahaan</h3>
                    <p className="text-gray-700">
                      Kami dapat mengakhiri layanan jika Anda melanggar syarat dan ketentuan, 
                      menggunakan layanan secara tidak tepat, atau jika diperlukan oleh hukum.
                    </p>
                  </div>
                </div>
              </section>

              {/* Governing Law */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Hukum yang Berlaku</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Syarat dan ketentuan ini diatur oleh hukum Republik Indonesia. 
                  Setiap sengketa akan diselesaikan melalui negosiasi terlebih dahulu, 
                  dan jika tidak mencapai kesepakatan, akan diselesaikan di pengadilan 
                  yang berwenang di Kota Bandung.
                </p>
              </section>

              {/* Changes to Terms */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Perubahan Syarat dan Ketentuan</h2>
                <p className="text-gray-700 leading-relaxed">
                  Kami berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan 
                  diberitahukan melalui situs web kami atau email. Penggunaan layanan yang 
                  berkelanjutan setelah perubahan berarti Anda menerima syarat yang diperbarui.
                </p>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Hubungi Kami</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Jika Anda memiliki pertanyaan tentang syarat dan ketentuan ini, 
                  silakan hubungi kami:
                </p>
                <div className="bg-gray-50 rounded-lg p-6 space-y-3">
                  <p className="text-gray-700">
                    <strong>Perusahaan:</strong> PT MAHA JAYA PRATAMA
                  </p>
                  <p className="text-gray-700">
                    <strong>Alamat:</strong> Jalan Taurus Nomor 37 A, Desa/Kelurahan Gumuruh, 
                    Kec. Batununggal, Kota Bandung, Provinsi Jawa Barat 40275
                  </p>
                  <p className="text-gray-700">
                    <strong>Telepon:</strong> 0877-2988-7794
                  </p>
                  <p className="text-gray-700">
                    <strong>Email:</strong> legal@mahajayapratama.co.id
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-blue-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-300 mb-2">
              &copy; 2024 PT MAHA JAYA PRATAMA. All rights reserved.
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                Beranda
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}