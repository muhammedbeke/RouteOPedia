# RouteOPedia
RouteOPedia, modern React yönlendirme (routing) konseptlerini ve en iyi uygulamalarını sergilemek amacıyla oluşturulmuş bir eğitim projesidir. **Vite**, **React 19** ve **React Router v7** kullanılarak geliştirilmiştir. Uygulamanın arayüzü **Bootstrap 5** (Dark Theme) ile tasarlanmıştır.

## Özellikler

- **Gelişmiş Yönlendirme (Routing):** React Router v7 kullanılarak dinamik ve iç içe (nested) yönlendirme.
- **Korumalı Rotalar (Protected Routes):** Sadece yetkili/giriş yapmış kullanıcıların erişebileceği özel sayfalar.
- **Rol Bazlı Yönlendirme (Role-Based Routing):** Kullanıcı rolüne (Admin, Müşteri vb.) göre sayfa ve bileşen erişim yönetimi.
- **Modüler Yapı:** Proje `admin`, `auth`, `customer` ve `product` gibi mantıksal modüllere ayrılarak geliştirilmiştir.
- **Karanlık Tema (Dark Mode):** Bootstrap 5'in yerleşik karanlık tema desteği kullanılarak modern bir arayüz sağlanmıştır.

## 🛠️ Teknolojiler

- **React** (v19)
- **React Router DOM** (v7)
- **Vite**
- **Bootstrap 5 & Bootstrap Icons** (CDN üzerinden)

##  Proje Yapısı

\`\`\`text
src/
├── assets/          # Statik dosyalar (Görseller, ikonlar)
├── data/            # Sahte (mock) veri dosyaları
├── layouts/         # Uygulamanın genel yerleşim düzeni (MainLayout)
├── pages/           # Sayfa bileşenleri (Admin, Auth, Customer, Product, Home, vs.)
├── routes/          # Yönlendirme yapılandırmaları (AppRouter, ProtectedRoute, RoleBasedRoute)
├── Utility/         # Yardımcı fonksiyonlar ve araçlar
├── App.jsx          # Ana React bileşeni
└── main.jsx         # React uygulamasının başlangıç noktası
\`\`\`


