const B={sumber:"BELUM ADA",status:"belum"};
export const DATA={
slides:[
{judul:"Jepang di ujung kekalahan",isi:"Isi sementara: pada 1945 Jepang makin terdesak dan menjanjikan kemerdekaan lewat badan persiapan.",...B},
{judul:"Pembentukan PPKI",isi:"Anggota PPKI dipilih Jenderal Terauchi.",sumber:"Buku Teks hlm. 165",status:"terverifikasi"},
{judul:"Proklamasi 17 Agustus 1945",isi:"Isi sementara: proklamasi dibacakan sehari sebelum sidang.",...B},
{judul:"Agenda sidang 18 Agustus",isi:"Isi sementara: menetapkan UUD, memilih Presiden dan Wakil Presiden, mengatur masa peralihan.",...B},
{judul:"Aturan permainan",isi:"Tim aktif berdebat dan vote, tim pasif melobi.",...B}],
suara:{
s1:{nama:"Sukarno",peran:"Ketua",slug:"sukarno",teks:"Ketua meminta sidang mengikuti garis besar rancangan sidang BPUPK, hanya membahas perubahan yang penting, dan menyebut bahwa Hatta akan menyampaikan hasil pembicaraan dengan beberapa anggota.",sumber:"Risalah hlm. 333-334",status:"terverifikasi"},
s2:{nama:"Hatta",peran:"Wakil Ketua",slug:"hatta",teks:"Alasannya, UUD dapat diterima daerah yang tidak beragama Islam, yang saat itu diperintah Kaigun, dan persetujuan antargolongan menurut Hatta sudah didapat.",sumber:"Risalah hlm. 335-336",status:"terverifikasi"},
s3:{nama:"Oto Iskandardinata",peran:"Anggota",slug:"oto-iskandardinata",teks:"Oto Iskandardinata meminta pemilihan secara aklamasi dan mengajukan Sukarno.",sumber:"Risalah hlm. 360",status:"terverifikasi"},
s4:{nama:"Sukarno",peran:"Ketua",slug:"sukarno",teks:"Ketua menyatakan ia dipilih \"dengan suara bulat\" sebagai Presiden.",sumber:"Risalah hlm. 360",status:"terverifikasi"}},
rounds:[
{slug:"ronde-1",agenda:"Pembukaan UUD, syarat agama Presiden (Pasal 6 ayat 1), dan Pasal 29 ayat 1",aktif:"kiri",suara:["s1","s2"],
situasi:"18 Agustus 1945, sehari setelah proklamasi. Anggota PPKI berkumpul untuk menetapkan UUD, dan Ketua meminta sidang bergerak cepat dan hanya membahas perubahan yang penting. Rancangan UUD memuat rumusan tentang agama pada Pembukaan, pada syarat Presiden (Pasal 6 ayat 1), dan pada Pasal 29 ayat 1. Ada usul untuk mengubah ketiganya agar UUD dapat diterima seluruh daerah. Kelompokmu, sebagai anggota PPKI, menentukan sikap.",
varian:"",sumber:"Modul ajar, Lampiran 2 (Ronde 1)",status:"terverifikasi",
opsi:[
{id:"a",label:"kanon",teks:"Menerima rumusan yang diusulkan Wakil Ketua: pada Pembukaan dan Pasal 29 ayat 1 dipakai rumusan Ketuhanan Yang Maha Esa tanpa kalimat tambahan, dan syarat agama bagi Presiden pada Pasal 6 ayat 1 dihapus. Kelompokmu melepaskan sebagian rumusan yang selama ini diperjuangkan.",akibat:"Rumusan baru diterima. Persatuan antartokoh terjaga dan sidang bergerak ke pasal berikutnya, tetapi sebagian tokoh merasa kehilangan sesuatu yang sudah mereka perjuangkan."},
{id:"b",label:"memaksa",teks:"Menolak rumusan baru dan meminta sidang mempertahankan rumusan lama pada ketiga pasal itu, tanpa membuka perundingan lagi.",akibat:"Sidang terbelah. Tokoh yang mendukung rumusan baru menilai kelompokmu menghambat, dan waktu sidang terpakai untuk berdebat tentang tiga pasal itu."},
{id:"c",label:"menunda",teks:"Menyetujui Pembukaan, tetapi meminta Pasal 6 ayat 1 dan Pasal 29 ayat 1 dibahas belakangan, setelah pemerintahan terbentuk.",akibat:"Sidang dapat lanjut, tetapi dua pasal tertinggal sebagai urusan terbuka. Tokoh yang menunggu kepastian meragukan kesungguhan sidang."}],
tercatat:{teks:"Sidang dibuka pukul 11.30 setelah anggota ditambah enam orang menjadi 27 (hlm. 333). Ketua meminta sidang mengikuti garis besar rancangan sidang BPUPK, hanya membahas perubahan yang penting, dan menyebut bahwa Hatta akan menyampaikan hasil pembicaraan dengan beberapa anggota (hlm. 333-334). Hatta menyampaikan perubahan pertama pada Pembukaan, yang memuat rumusan \"ke-Tuhanan Yang Maha Esa\" (hlm. 335). Ia menyebut bahwa pasal yang bertentangan dikeluarkan, Pasal 6 ayat 1 menjadi \"Presiden ialah orang Indonesia asli\" dengan \"yang beragama Islam\" dicoret, dan Pasal 29 ayat 1 menjadi \"Negara berdasar atas ke-Tuhanan Yang Maha Esa\" dengan kalimat \"dengan kewajiban\" dan seterusnya dicoret (hlm. 336). Alasannya, UUD dapat diterima daerah yang tidak beragama Islam, yang saat itu diperintah Kaigun, dan persetujuan antargolongan menurut Hatta sudah didapat (hlm. 336). Risalah mencatat pernyataan bahwa Pembukaan sah (hlm. 341), dan Pasal 29 ayat 1 dibacakan dengan rumusan baru (hlm. 356). Isi pembicaraan di luar sidang: belum diketahui.",sumber:"Risalah hlm. 333-336, 341, 356",status:"terverifikasi"}},
{slug:"ronde-2",agenda:"Pemilihan Presiden dan Wakil Presiden",aktif:"kanan",suara:["s3","s4"],
situasi:"Pasal 3 Aturan Peralihan baru disetujui: untuk pertama kali Presiden dan Wakil Presiden dipilih oleh PPKI. Pers menunggu hasilnya di luar ruang sidang, dan sidang masih harus membahas aturan peralihan. Kelompokmu menentukan cara memilih.",
varian:"Perselisihan pada agenda sebelumnya membuat sebagian anggota ingin calon dipertimbangkan lebih lama, sementara waktu sidang makin sempit.",sumber:"Modul ajar, Lampiran 2 (Ronde 3)",status:"terverifikasi",
opsi:[
{id:"a",label:"kanon",teks:"Memilih secara aklamasi karena waktu sangat terbatas, dengan Sukarno diajukan lebih dulu sebagai calon Presiden dan Hatta sebagai calon Wakil Presiden.",akibat:"Presiden dan Wakil Presiden terpilih dalam hitungan menit. Pers dapat segera menyiarkan hasilnya, tetapi sebagian anggota merasa tidak sempat menimbang calon lain."},
{id:"b",label:"memaksa",teks:"Menolak aklamasi dan menuntut pemungutan suara tertulis dengan surat suara dan lebih dari satu calon.",akibat:"Surat suara dibagikan dan sidang menghabiskan waktu untuk mencalonkan dan menghitung. Sebagian anggota menilai kelompokmu menghambat, dan aturan peralihan tertunda."},
{id:"c",label:"menunda",teks:"Meminta pemilihan ditunda sampai aturan peralihan selesai dibahas dan semua anggota dapat menimbang calon.",akibat:"Pers dan masyarakat menunggu tanpa kepastian. Pemerintah belum punya pemimpin ketika aturan peralihan dibahas, dan kepercayaan pada sidang menurun."}],
tercatat:{teks:"Ketua menyatakan bahwa Anggota Panitia telah ia tambah, dan meminta pengesahan Pasal III Aturan Peralihan: untuk pertama kali Presiden dan Wakil Presiden dipilih oleh PPKI. Pers menunggu hasil pemilihan (hlm. 360). Ketua meminta Zimukyoku membagikan surat suara, lalu Oto Iskandardinata meminta pemilihan secara aklamasi dan mengajukan Sukarno. Ketua menyatakan ia dipilih \"dengan suara bulat\" sebagai Presiden. Oto kemudian mengusulkan Hatta sebagai Wakil Presiden dengan cara yang sama, dan semua anggota berdiri menyanyikan Indonesia Raya (hlm. 360). Pertimbangan anggota lain: belum diketahui.",sumber:"Risalah hlm. 360",status:"terverifikasi"}}],
akhir:{
kanon:{judul:"Jalan yang Tercatat",teks:"UUD dan aturan peralihan ditetapkan melalui kompromi antartokoh, dan Presiden serta Wakil Presiden dipilih pada hari yang sama.",simulasi:false,sumber:"Modul ajar, Lampiran 1 bagian 5",status:"terverifikasi"},
buntu:{judul:"Sidang Buntu",teks:"Tokoh bertahan pada sikapnya masing-masing. Sidang berlarut dan banyak agenda tidak selesai.",simulasi:true,sumber:"Modul ajar, Lampiran 1 bagian 5",status:"terverifikasi"},
menunggu:{judul:"Kemerdekaan yang Menunggu",teks:"Keputusan penting digantungkan pada pihak lain dan waktu yang belum pasti, sehingga negara yang baru diproklamasikan belum punya pegangan.",simulasi:true,sumber:"Modul ajar, Lampiran 1 bagian 5",status:"terverifikasi"}},
engsel:{tanya:"Menurut Buku Teks Kelas XI, siapa yang memilih anggota PPKI?",opsi:[
{id:"A",teks:"Pejabat militer Jepang di kalangan Angkatan Darat ke-16."},
{id:"B",teks:"Jenderal Terauchi, penguasa perang tertinggi Jepang di Asia Tenggara."},
{id:"C",teks:"Sukarno dan Mohammad Hatta."},
{id:"D",teks:"Anggota BPUPK melalui pemungutan suara."}],benar:"B",sumber:"Buku Teks hlm. 165",status:"terverifikasi"},
bedahTanya:{teks:"Di ronde mana jalur kita mulai menyimpang?",...B},
refleksi:{teks:"Tulis satu kalimat: apa yang akan kamu ubah dari keputusan barisanmu?",...B}};
