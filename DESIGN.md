---
version: 1
name: Nefes Atölyesi
description: Sade, sıcak, çağdaş yoga & mindfulness stüdyosu için sessiz estetik — bol beyaz alan, yumuşak toprak tonları, zarif serif/sans çifti.
colors:
  primary: "#7C8B6F"
  secondary: "#C97B5A"
  tertiary: "#D9C5A8"
  neutral: "#A89684"
  surface: "#FBF7F1"
  surface-muted: "#F2EBE0"
  on-surface: "#2C2620"
  on-surface-muted: "#6B5F52"
  outline: "#D9CDB9"
  error: "#B23A48"
typography:
  display-lg:
    family: "Cormorant Garamond"
    weight: 400
    size: "4.5rem"
    line-height: "1.05"
    letter-spacing: "-0.02em"
  headline-lg:
    family: "Cormorant Garamond"
    weight: 400
    size: "2.75rem"
    line-height: "1.15"
    letter-spacing: "-0.01em"
  headline-md:
    family: "Cormorant Garamond"
    weight: 500
    size: "1.75rem"
    line-height: "1.25"
  body-lg:
    family: "Inter"
    weight: 400
    size: "1.125rem"
    line-height: "1.7"
  body-md:
    family: "Inter"
    weight: 400
    size: "1rem"
    line-height: "1.65"
  label-md:
    family: "Inter"
    weight: 500
    size: "0.8125rem"
    line-height: "1.4"
    letter-spacing: "0.08em"
rounded:
  sm: "0.25rem"
  md: "0.5rem"
  lg: "1rem"
  full: "9999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "4rem"
  2xl: "6rem"
---

## Overview

Nefes Atölyesi, yoga ve mindfulness için sessiz bir dijital alandır. Tasarım dili "sakinleştirilmiş çağdaş": mor degradeler, lotus klişeleri veya sanskritçe süslemeler yoktur. Bunların yerine bol beyaz alan, doğal toprak tonları ve klasik bir serif başlık fontunun zarafetiyle çağdaş bir sans-serif metin fontunun dinginliği bir araya gelir.

## Colors

- **Primary — Sage `#7C8B6F`**: Yumuşak, toprağa yakın bir yeşil. Buton arka planı, vurgular, ikon detayları.
- **Secondary — Soluk Terracotta `#C97B5A`**: Sıcaklık veren ikincil aksan; CTA hover, küçük rozet vurguları.
- **Tertiary — Kil `#D9C5A8`**: Bölüm arka planları, kart yüzeyleri için ılık nötr.
- **Surface — Krem `#FBF7F1`**: Ana sayfa zemini — saf beyaz yerine sıcak krem.
- **On-surface — Koyu Toprak `#2C2620`**: Metin rengi; saf siyahtan kaçınılır.
- Outline ve muted tonlar yumuşak geçişler için bilinçli olarak düşük kontrastta tutulur.

## Typography

- **Başlıklar**: Cormorant Garamond — klasik, zarif, nefes alan bir serif. İnce ağırlıklarda kullanılır (400-500).
- **Metin**: Inter — temiz, çağdaş, okunaklı sans-serif.
- **Etiketler**: Inter, küçük puntoda, geniş letter-spacing ile (`tracking-widest`) — sessiz bir editorial his.
- Mobilde başlıklar `clamp()` ile küçülür; gövde metni hiçbir zaman 16px altına düşmez.

## Layout

- **Hero**: Asimetrik split — solda büyük serif başlık ve kısa CTA, sağda tam yükseklikte editorial fotoğraf. Ortalanmış stack yok.
- **Bölümler**: Geniş yatay padding (`px-6 md:px-12 lg:px-24`), bölüm arası `py-24 md:py-32` — bol beyaz alan.
- **Grid**: Maksimum `max-w-6xl`. Asimetrik bölümler için 12-kolon grid, bilinçli boşluklarla.
- **Görseller**: Büyük, az sayıda, nefes alan; portföy gibi tek tek seçilmiş — kalabalık galeri yok.

## Elevation & Depth

- **Gölge yok**. Derinlik; ince kenarlık (`border-outline`), opaklık katmanları ve hafif renk değişimiyle kurulur.
- Kartlar `bg-surface-muted` veya `border` ile ayrılır; floating shadow card görünümü kullanılmaz.

## Shapes

- **Yuvarlatma**: Çoğunlukla küçük (`rounded-sm`/`rounded-md`); butonlarda orta. WhatsApp yüzen butonu tam yuvarlak (`rounded-full`).
- **Çizgi**: İnce yatay ayırıcılar (1px, outline rengi), bölüm aralarında nefes verir.

## Do's and Don'ts

**Do**
- Bol beyaz alan bırak; her bölüm nefes alsın.
- Serif başlık + sans metin kontrastına güven.
- Toprak tonlarını düşük doygunlukta kullan.
- Yumuşak fade geçişler, kısa süreler (0.4-0.6s), `ease-out`.

**Don't**
- Mor degrade, lotus ikonu, sanskritçe yazı, namaste klişesi kullanma.
- Drop shadow, neon vurgu, agresif animasyon, parallax dans yok.
- Kart üst üste yığma; üç eşit kart sırası klişesinden kaçın.
- Saf beyaz (#FFF) ve saf siyah (#000) kullanma — krem ve koyu toprak.
