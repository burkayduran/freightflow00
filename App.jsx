# Changelog

## v10 Final (Current)

New Booking Wizard'a `region` alanı eklendi (europe / asia / mena). Semantic workflow task kodları tanımlandı: `gate_in_confirmed`, `customs_closed`, `draft_bl_prepared`, `si_submitted`, `vgm_received`, `ar_paid`. `TASK_CODE` sabitleri ve `findTaskByCode()` helper eklendi. `CargoLineHsField` stale state fix via `useEffect`. Cargo line HS (`containers[].cargoLines[].hsCode`) birincil HS veri kaynağı oldu. Draft BL save semantic `draft_bl_prepared` code match kullanıyor. CY cutoff riski `gate_in_confirmed`, ETD <48h riski `customs_closed` task'ına semantic bağlandı.

---

## v10 Patched

`isAdmin` ve `allowedRegions` alanları USERS modeline eklendi. `region` alanı MOCK_BOOKINGS'e eklendi. `visibleBookings` filtresi: admin olmayan kullanıcılar sadece `allowedRegions` içindeki booking'leri görür. Sidebar'da aktif kullanıcının region'ı ve görünür booking sayısı gösteriliyor. `AdminPanel` fonksiyonu ve tüm orphan admin kodu silindi. Ayrı admin page/route kaldırıldı. `getDraftBlData`: notify önceliği düzeltildi (notifyParty önce, agent fallback). Seal `container.seal`'dan okunuyor. Multi cargo line desteği Draft BL'de.

---

## v9.4 Patch (15-item)

New Booking Wizard eklendi (5 adım: Tip, Bilgiler, Program, Konteyner, Draft BL). `cargoLines[]` yapısı her konteyner için eklendi. `+ Satır` butonu ile wizard'da cargo line ekleme. HS dataset `App.jsx` içine inline gömüldü (harici `hsData.js` bağımlılığı kaldırıldı). `emptyEarliest` label → "Ardiyesiz giriş" (TR ve EN). `recomputeWorkflow`: SLA tarihleri ETD/ETA'dan dinamik hesaplanıyor. `deriveExceptions`: semantic task code matching. `toDateSafe` helper geçersiz tarih string'leri için. `saveDraftBlDocument`: semantic task match. `HsCodeField`: booking değişince `useEffect` ile sync.

---

## v9.3 — HS Code Search

`hsData.js` oluşturuldu: 6.842 HS kodu (level 4 ve 6), harmonized-system dataset'inden. `normalizeStr()`: apostrophe ve özel karakter normalizasyonu. `searchHs()`: kod prefix veya çok kelimeli description araması. `HsCodeField` bileşeni: booking-level HS arama/seçim, temizleme butonu. Draft BL HTML template'ine HS CODE satırı eklendi. `getDraftBlData`: `hsCode` ve `hsDescription` booking'den okunuyor. DetailTab General section'a HS Code alanı eklendi.

---

## v9.2 — Draft BL Workflow

`getDraftBlData(booking)`: booking'den BL verisi çıkarır. `getDraftBlMissingFields(booking)`: 15 zorunlu alanı kontrol eder. `generateDraftBlHtml(data, form)`: DRAFT watermark'lı HTML BL belgesi üretir. `saveDraftBlDocument(booking, html, cu)`: docs[] içine kaydeder, audit log yazar, workflow task'i tamamlar. Booking Detail > Detail tab'a Draft BL kartı eklendi: readiness progress bar (x/15), eksik alan badge'leri, BL alanları modal (İhraç Yeri, İhraç Tarihi, Orijinal Sayısı, Navlun Ödenecek Yer), preview modal ve "Onayla & Kaydet" butonu.
