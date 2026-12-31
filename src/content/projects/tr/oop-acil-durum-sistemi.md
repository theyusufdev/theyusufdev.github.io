---
title: "Acil Durum Müdahale Sistemi (NYP Projesi)"
summary: "Ambulans, polis ve itfaiye birimlerini, vakaları ve kayıtları yöneten, terminalde çalışan nesne yönelimli Python projesi; Hitit Üniversitesi NYP dersi."
date: 2025-12-24
tags: ["Python", "OOP", "Soyut Sınıflar", "Kalıtım", "Dosya Tabanlı Kayıt"]
cover: ../oop-acil-durum-sistemi.svg
coverAlt: "Ortada siren, çevresinde ambulans, polis ve itfaiye simgeleri bulunan acil durum sistemi illüstrasyonu"
repoUrl: "https://github.com/theyusufdev/oop_project"
---

## Proje hakkında

Hitit Üniversitesi Bilgisayar Mühendisliği **Nesne Yönelimli Programlama** dersi için ekip olarak geliştirilen modüler projenin **acil durum müdahale modülü** (Modül 3). Sistem; acil durum birimlerini, vakaları, kişi kayıtlarını ve hastane/karakol/itfaiye gibi yapıları yönetiyor ve tüm işlemleri metin dosyalarına kaydediyor.

> **Not:** Uygulamanın grafik arayüzü yoktur; **yalnızca terminalde (komut satırında)** çalışır. Tüm işlemler numaralı menüler ve klavyeden girilen değerlerle yapılır.

## Nesne yönelimli tasarım

- **Soyut temel sınıflar (ABC):** `EmergencyUnit`, `Human`, `Structure`
- **Kalıtım ve çok biçimlilik:** `AmbulanceUnit`, `PoliceUnit`, `FireFightingUnit`; `Criminal`, `Victim`; `Hospital`, `PoliceStation`, `FireStation` — her biri ortak arayüzü (konum güncelleme, siren, durum raporu, yakıt doldurma…) kendi kurallarıyla uygular
- **Kapsülleme:** tüm alanlar `@property` getter/setter'lar üzerinden yönetilir
- **Katmanlı yapı:** iş mantığı servislerde (`EmergencyService`, `HumanService`, `StructureService`), kalıcılık `EmergencyRepository`'de, terminal menüleri `demo.py`'de

## Nasıl çalışır?

1. **Vaka oluşturma:** Kullanıcı olay türünü (ör. *Yangın*, *Kalp Krizi*, *Hırsızlık*), 1–10 arası ciddiyet seviyesini ve 0–100 arası olay konumunu girer. Ciddiyeti 8'in üzerindeki vakalar **kritik** olarak işaretlenir.
2. **Birim türünü belirleme:** Olay türü, gereken birim türüne eşlenir — örneğin *Yangın*, *Kimyasal Sızıntı* ve *Sel* → İtfaiye; *Kalp Krizi*, *Zehirlenme* ve *Doğum* → Ambulans; *Hırsızlık* ve *Rehine Krizi* → Polis.
3. **En yakın birimi bulma:** Müsait durumdaki aynı türden birimler arasından olay yerine en yakın olanı mesafeye göre seçilir.
4. **Sevk:** Seçilen birim göreve çıkar, meşgul olarak işaretlenir, sireni açılır ve yakıtı düşer; ardından vaka için bir müdahale planı oluşturulur.
5. **Kayıt:** Vaka, birim durumu ve olay geçmişi metin dosyalarına yazılır; program yeniden açıldığında bu kayıtlar okunur.

## Terminal menüleri

Program `python main.py` ile başlatılır ve ana menüden **[3] Akıllı Acil Durum Yönetim Sistemi** seçilir. "Acil Durum Komuta Merkezi" menüsü altı bölümden oluşur:

| Menü | İçerik |
|---|---|
| **1. Acil Durum Yönetimi** | Yeni vaka oluşturma, en yakın birimi bulma |
| **2. İnsan Kayıt Yönetimi** | Vatandaş, suçlu ve mağdur kaydı; TC ile arama; kritik mağdurlar; suçlu durumunu güncelleme; kayıt istatistikleri |
| **3. Yapı ve Kapasite Yönetimi** | Yapıları listeleme, kapasite istatistikleri ve yönetimi, en yakın hastane/karakol/itfaiye |
| **4. Filo ve Araç Yönetimi** | Araçları listeleme, statü yönetimi, yakıt doldurma, araç ekleme/silme, araç kazası bildirme |
| **5. Sistem Raporları ve İstatistikler** | Sistem geneli raporlar |
| **6. Log ve Kayıt Yönetimi** | Olay geçmişi ve kayıt dosyalarının yönetimi |

Girilen değerler doğrulanır (ör. TC kimlik numarası 11 hane, ciddiyet 1–10, konum 0–100); hatalı girişte kullanıcı uyarılır ve program kapanmadan devam eder.

## Dosya tabanlı kayıt

Veritabanı yerine düz metin dosyaları kullanılır:

| Dosya | İçerik |
|---|---|
| `case_log.txt` | Oluşturulan vakalar |
| `units_log.txt` | Birimlerin anlık durumu |
| `criminal_registry.txt` | Suçlu kayıtları |
| `victim_registry.txt` | Mağdur kayıtları |
| `structure_registry.txt` | Hastane, karakol ve itfaiye kayıtları |
| `event_history_log.txt` | Olay geçmişi |

## Özellikler

- Vaka oluşturma, vaka türüne göre birim seçme ve **en yakın birimi bulma**
- Müdahale planı oluşturma ve birimleri görevde/görev dışı yönetme
- Vatandaş, suçlu ve mağdur kayıtları; TC ile arama, kritik mağdur listesi
- Yapı kapasite yönetimi ve en yakın hastane/karakol/itfaiye
- Araç filosu yönetimi: yakıt, statü, ekleme/silme, kaza bildirimi
- Vaka, birim ve olay geçmişinin metin dosyalarına kaydı
- Menü tabanlı terminal arayüzü ve giriş doğrulama
