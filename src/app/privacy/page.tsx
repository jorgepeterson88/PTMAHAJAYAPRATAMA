'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ArrowLeft, Shield, Eye, Lock, Database } from 'lucide-react'
import Link from 'next/link'

export default function Privacy() {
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
              <Link href="/terms" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Terms</Link>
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
                <Link href="/terms" className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Terms</Link>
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
                <Shield className="text-white" size={36} />
              </div>
              <h1 className="text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Privacy Policy
                </span>
              </h1>
              <p className="text-gray-600 text-lg">
                Kebijakan Privasi <span className="font-semibold text-blue-600">PT MAHA JAYA PRATAMA</span>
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

            {/* Privacy Content */}
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-3">
                  <Eye className="text-blue-600" size={24} />
                  <span>Pendahuluan</span>
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Selamat datang di <span className="font-semibold text-blue-600">PT MAHA JAYA PRATAMA</span>. 
                  Kami sangat memahami pentingnya privasi dan keamanan data pribadi Anda. Kebijakan Privasi ini 
                  menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagikan informasi 
                  pribadi Anda saat menggunakan layanan kami.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Dengan menggunakan layanan kami, Anda menyetujui praktik-praktik yang dijelaskan dalam 
                  kebijakan privasi ini.
                </p>
              </section>

              {/* Information Collection */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-3">
                  <Database className="text-blue-600" size={24} />
                  <span>Informasi yang Kami Kumpulkan</span>
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Informasi Pribadi</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>Nama lengkap</li>
                      <li>Alamat email</li>
                      <li>Nomor telepon</li>
                      <li>Alamat perusahaan/domisili</li>
                      <li>Informasi pekerjaan dan jabatan</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Informasi Penggunaan</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>Alamat IP</li>
                      <li>Jenis browser</li>
                      <li>Waktu akses</li>
                      <li>Halaman yang dikunjungi</li>
                      <li>Informasi perangkat</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Informasi Bisnis</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>Data perusahaan</li>
                      <li>Informasi proyek</li>
                      <li>Dokumen kontrak</li>
                      <li>Histori transaksi</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Data Usage */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-3">
                  <Lock className="text-blue-600" size={24} />
                  <span>Penggunaan Informasi</span>
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Kami menggunakan informasi yang dikumpulkan untuk tujuan-tujuan berikut:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Menyediakan dan meningkatkan layanan kami</li>
                  <li>Memproses permintaan dan transaksi bisnis</li>
                  <li>Memberikan dukungan pelanggan yang responsif</li>
                  <li>Mengirim informasi penting terkait layanan</li>
                  <li>Melakukan analisis untuk meningkatkan pengalaman pengguna</li>
                  <li>Memastikan keamanan dan mencegah penipuan</li>
                  <li>Mematuhi kewajiban hukum dan peraturan</li>
                </ul>
              </section>

              {/* Data Protection */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Keamanan Data</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <span className="font-semibold text-blue-600">PT MAHA JAYA PRATAMA</span> 
                  berkomitmen untuk melindungi keamanan data pribadi Anda dengan:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Enkripsi data saat transmisi dan penyimpanan</li>
                  <li>Akses terbatas ke informasi pribadi</li>
                  <li>Prosedur keamanan fisik dan teknis</li>
                  <li>Audit keamanan berkala</li>
                  <li>Pelatihan staf tentang perlindungan data</li>
                </ul>
              </section>

              {/* Data Sharing */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Pembagian Informasi</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Kami tidak menjual, memperdagangkan, atau menyewakan informasi pribadi Anda kepada pihak ketiga. 
                  Informasi Anda hanya akan dibagikan dalam kondisi berikut:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Dengan persetujuan eksplisit Anda</li>
                  <li>Kepada mitra bisnis terpercaya untuk penyediaan layanan</li>
                  <li>Jika diwajibkan oleh hukum atau peraturan</li>
                  <li>Untuk melindungi hak, properti, atau keselamatan kami atau pihak lain</li>
                </ul>
              </section>

              {/* User Rights */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Hak Anda</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Sebagai pengguna layanan kami, Anda memiliki hak untuk:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Mengakses informasi pribadi yang kami simpan tentang Anda</li>
                  <li>Memperbaiki informasi yang tidak akurat</li>
                  <li>Menghapus informasi pribadi Anda</li>
                  <li>Menolak pengumpulan informasi tertentu</li>
                  <li>Meminta salinan data pribadi Anda</li>
                </ul>
              </section>

              {/* Cookies */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Kebijakan Cookie</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Kami menggunakan cookie dan teknologi serupa untuk meningkatkan pengalaman pengguna. 
                  Cookie membantu kami:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Mengingat preferensi Anda</li>
                  <li>Menganalisis traffic situs web</li>
                  <li>Menyediakan konten yang dipersonalisasi</li>
                  <li>Meningkatkan keamanan</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Anda dapat mengatur browser untuk menolak cookie atau memberi tahu saat cookie dikirim.
                </p>
              </section>

              {/* Policy Changes */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Perubahan Kebijakan</h2>
                <p className="text-gray-700 leading-relaxed">
                  Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan akan 
                  diberitahukan melalui situs web kami atau email. Penggunaan layanan yang berkelanjutan 
                  setelah perubahan berarti Anda menerima kebijakan yang diperbarui.
                </p>
              </section>

              {/* Contact */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Hubungi Kami</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Jika Anda memiliki pertanyaan tentang kebijakan privasi ini atau praktik data kami, 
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
                    <strong>Email:</strong> privacy@mahajayapratama.co.id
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