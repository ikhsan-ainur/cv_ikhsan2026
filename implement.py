from pathlib import Path
import re
from bs4 import BeautifulSoup as BS
from pypdf import PdfReader
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
from xml.sax.saxutils import escape
root=Path(__file__).parent
cv='assets/docs/cv-ikhsan-ainur-rohman.pdf'
reader=PdfReader(root/'ENG CV ATS_IKHSAN AINUR ROHMAN_PPIC.pdf')
text='\n'.join(p.extract_text() or '' for p in reader.pages).split('REFERENCES')[0]
styles=getSampleStyleSheet(); story=[]
for line in text.splitlines():
    line=line.strip().replace('\ufffd','-')
    if line:
        style=styles['Heading2'] if line.isupper() and len(line)<65 else styles['BodyText']
        story.append(Paragraph(escape(line),style))
SimpleDocTemplate(str(root/cv),leftMargin=42,rightMargin=42,topMargin=36,bottomMargin=36).build(story)
jobs=[('csc','OKTOBER 2026 – SEKARANG','PT China State Construction Overseas Development Shanghai','Logistics and Procurement Staff','assets/img/dokumentasi/csc-lapangan.webp','98% pemenuhan target pengiriman beton · 97% akurasi inventori', ['Menata penyimpanan untuk 120+ jenis material dan SOP pengambilan material bagi 18 subkontraktor.','Mengoordinasikan jadwal pengiriman beton dengan empat vendor batching plant.','Memantau pergerakan stok dan menyusun laporan logistik mingguan.'],'Microsoft Excel · Delivery scheduling · Stock reconciliation'),('arthawenasakti','AGUSTUS – OKTOBER 2026','PT Arthawenasakti Gemilang','PPIC Intern · MagangHub','assets/img/arthawenasakti.jpg','95% akurasi inventori pada 5.000+ skid material ETP',['Mengelola alur WMS dan menerapkan FIFO untuk bahan baku dan barang jadi.','Melakukan stock opname, cycle counting, dan rekonsiliasi stok fisik dengan sistem.','Menganalisis selisih persediaan dan memeriksa dokumen keluar-masuk barang.'],'WMS · Excel · FIFO · Cycle counting'),('wahana','FEBRUARI – JUNI 2025','PT Wahana Lentera Raya','PPIC Intern','assets/img/tim-wahana.jpg','Penurunan biaya persediaan bahan baku 13% pada 76 jenis material',['Menyusun rencana kapasitas dan MPS untuk tujuh stasiun kerja.','Menggunakan Moving Average untuk peramalan permintaan.','Mengambil BOM dari Microsoft Dynamics ERP untuk kebutuhan material dan jadwal pembelian.'],'Microsoft Dynamics ERP · Excel · POM-QM · MPS · MRP · EOQ')]
def card(j):
    id,date,name,role,img,result,bullets,tools=j
    return f'<article class="project-card timeline-item" id="{id}"><figure class="work-figure"><a class="media-preview media-photo" href="{img}" data-preview="{name}"><img src="{img}" alt="Dokumentasi kegiatan di {name}" loading="lazy" width="750" height="800"></a></figure><div class="project-content"><p class="card-kicker">{date}</p><h2>{name}</h2><h3>{role}</h3><p class="result">{result}</p><details><summary>Kontribusi &amp; metode</summary><ul>'+''.join(f'<li>{b}</li>' for b in bullets)+f'</ul><p class="tools">{tools}</p></details></div></article>'
for filename in ['index.html','pengalaman.html','proyek.html','prestasi.html']:
    s=BS((root/filename).read_text(encoding='utf-8'),'html.parser')
    for a in s.select('a'):
        if a.get('href')=='assets/docs/cv-ikhsan-contoh.pdf': a['href']=cv;a.string='Unduh CV (PDF)'
        if a.get('href')=='mailto:ikhsan@example.com': a['href']='mailto:ikhsannainurrohman@gmail.com';a.string='ikhsannainurrohman@gmail.com'
        if a.get('href')=='https://www.linkedin.com/':a['href']='https://www.linkedin.com/in/ikhsan-ainur-rohman-9071a3260/';a.string='LinkedIn'
    nav=s.select_one('.site-nav')
    nav.clear()
    for file,label in [('index.html','Beranda'),('pengalaman.html','Pengalaman'),('proyek.html','Proyek'),('prestasi.html','Prestasi'),('index.html#kontak','Kontak')]:
        a=s.new_tag('a',href=file);a.string=label
        if file==filename:a['aria-current']='page'
        nav.append(a)
    a=s.new_tag('a',href=cv,download='');a['class']='button nav-download';a.string='Unduh CV';nav.append(a)
    for h in s.select('h2'):
        if h.get_text()=='Career Experience':h.string='Pengalaman profesional'
        if h.get_text()=='Academic Honors & Awards':h.string='Prestasi pilihan'
    if filename=='pengalaman.html':
        s.h1.string='Pengalaman profesional.'
        s.select_one('.page-lead').string='Dari perencanaan produksi hingga logistik lapangan. Jelajahi kontribusi, metode, dan dokumentasinya.'
        box=s.select_one('.case-list');box.clear();box.append(BS(''.join(card(j) for j in jobs),'html.parser'))
    if filename=='index.html':
        s.select_one('.eyebrow').string='PPIC / INVENTORY / LOGISTICS'
        s.select_one('.home-role').string='Teknik Industri · Universitas Trunojoyo Madura'
        s.select_one('.home-intro').string='Menghubungkan perencanaan produksi, pengendalian persediaan, serta logistik dan pengadaan melalui pengalaman langsung di industri.'
        a=s.select_one('.hero-actions .button');a['href']='pengalaman.html';a.string='Jelajahi pengalaman →'
        highlights=s.select_one('.home-highlights');highlights.clear()
        for j,num,label in [(jobs[0],'98%','Target pengiriman beton · CSC'),(jobs[1],'95%','Akurasi inventori · Arthawenasakti'),(jobs[2],'13%','Penurunan biaya persediaan · Wahana')]:
            highlights.append(BS(f'<a class="highlight-item" href="pengalaman.html#{j[0]}"><strong>{num}</strong><span>{label}</span></a>','html.parser'))
        exp=s.select_one('#pengalaman'); grid=exp.select_one('.achievement-grid');grid.clear()
        for j in jobs:
            grid.append(BS(f'<article class="achievement-card"><p class="card-kicker">{j[1]}</p><h3>{j[2]}</h3><p>{j[3]}</p><p>{j[5]}</p><a class="text-link" href="pengalaman.html#{j[0]}">Lihat kontribusi →</a></article>','html.parser'))
        exp.extract();s.select_one('#proyek-pilihan').insert_before(exp)
        extra='''<section class="section container" id="kompetensi"><p class="card-kicker">KAPABILITAS</p><h2>Keahlian dalam praktik.</h2><div class="skill-grid"><a href="pengalaman.html#wahana"><h3>Perencanaan produksi</h3><p>MPS · MRP · EOQ · Microsoft Dynamics ERP</p><span>Lihat penerapan di Wahana →</span></a><a href="pengalaman.html#arthawenasakti"><h3>Inventory &amp; warehouse</h3><p>WMS · FIFO · Cycle counting · Rekonsiliasi stok</p><span>Lihat penerapan di Arthawenasakti →</span></a><a href="pengalaman.html#csc"><h3>Logistics &amp; procurement</h3><p>Excel · Penjadwalan pengiriman · Material handling</p><span>Lihat penerapan di CSC →</span></a></div></section><section class="section section-tinted"><div class="container education-grid"><div id="pendidikan"><p class="card-kicker">PENDIDIKAN</p><h2>Teknik Industri.</h2><h3>Universitas Trunojoyo Madura</h3><p>Juni 2022 – Juni 2026 · S1 · IPK 3,70/4,00</p><p>Tugas akhir: BOSAGA, konsep platform digital rantai pasok biomassa Madura untuk bahan baku biogas.</p></div><div id="sertifikasi"><p class="card-kicker">SERTIFIKASI &amp; PELATIHAN</p><h3>Supply Chain Management</h3><p>BNSP · Skema Inventory Management · 2025</p><h3>Data Analyst Using Microsoft Excel</h3><p>IBLU Academy · 2025</p><h3>Professional PPIC Training</h3><p>Chahra Event</p></div></div></section>'''
        s.select_one('#kompetisi').insert_before(BS(extra,'html.parser'))
        s.select_one('#kontak p').string='Mari terhubung untuk peluang di PPIC, inventory control, dan logistik.'
        s.select_one('.contact-actions').append(BS('<button class="button button-light" data-copy-email>Salin email</button><span data-copy-status role="status"></span>','html.parser'))
    if filename=='proyek.html':
        for id in ['rute-distribusi','persediaan']:
            el=s.select_one('#'+id);el.clear();el['class']='archive-alias';el.append(BS('<a href="pengalaman.html#wahana">Lihat penerapan perencanaan dan persediaan di Wahana →</a>','html.parser'))
        s.select_one('#bosaga').append(BS('<p>Konsep rantai pasok biomassa Madura untuk pengumpulan tongkol jagung dan kotoran sapi sebagai bahan baku biogas. Dikembangkan sebagai topik tugas akhir.</p>','html.parser'))
        cats={'riset-lengis-hijau':'riset','bosaga':'riset kompetisi','asisten-ptlf':'riset','desain-kemasan':'kompetisi','go-barber':'wirausaha','esai-pena':'kompetisi'}
        for id,cat in cats.items():s.select_one('#'+id)['data-project-category']=cat
        toolbar='<div class="project-filters filter-row" role="group" aria-label="Kategori proyek">'+''.join(f'<button class="filter-button" data-project-filter="{v}" aria-pressed="{str(v=="semua").lower()}">{l}</button>' for v,l in [('semua','Semua'),('riset','Riset & asistensi'),('kompetisi','Kompetisi'),('wirausaha','Kewirausahaan')])+'</div><p data-project-status role="status"></p>'
        s.select_one('.case-list').insert_before(BS(toolbar,'html.parser'))
    (root/filename).write_text(str(s),encoding='utf-8')
