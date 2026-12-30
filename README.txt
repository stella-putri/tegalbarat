WEBGIS KECAMATAN TEGAL BARAT - STARTER

CARA MEMASANGKAN HASIL EKSPOR QGIS:
1. Ekstrak paket ini.
2. Letakkan seluruh isi hasil ekspor qgis2web (index.html, data, layers, css, js, legend, markers, custom_code, webfonts, images, dan file/folder lain) ke dalam folder bernama `peta` di dalam folder proyek ini.
3. Pastikan file peta berada tepat di: `peta/index.html`.
4. Jangan mengubah struktur folder hasil ekspor QGIS karena file HTML-nya menggunakan path relatif.
5. Buka `index.html` di folder utama untuk membuka portal.
6. Klik menu `Peta Geospasial`. Halaman `peta.html` menampilkan `peta/index.html` melalui iframe.

STRUKTUR UTAMA:
- index.html: beranda portal
- profil-kelurahan.html: halaman profil dan pemilih kelurahan (konten profil masih perlu dilengkapi)
- data-kependudukan.html: tabel data (placeholder, isi dengan data resmi)
- peta.html: halaman yang menyematkan peta QGIS
- informasi.html: halaman informasi
- assets/css/style.css: gaya tampilan portal
- assets/js/app.js: navigasi dan interaksi dasar portal
- peta/: seluruh hasil ekspor qgis2web

CATATAN:
Dropdown pencarian fasilitas/sekolah sebaiknya diatur dari Layer Search qgis2web atau ditambahkan lagi pada pengembangan berikutnya. Dropdown pilih kelurahan di panel kiri halaman peta pada versi starter ini belum mengendalikan zoom peta.
Untuk pengujian lintas perangkat atau hosting, jalankan melalui server lokal (misalnya VS Code Live Server) atau unggah seluruh folder dengan struktur tetap utuh.
