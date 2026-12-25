/* روابط الأعمال الكاملة الخارجية وصور الأدباء — تجميع روابط فقط، لا استضافة ملفات */
(function (window) {
  'use strict';
  var portraits = {
  "mahmoud-darwish": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2a/MahmoudDarwish.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%AF%D8%B1%D9%88%D9%8A%D8%B4",
    "portraitFile": "MahmoudDarwish.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: MahmoudDarwish.jpg"
  },
  "abbas-mahmoud-al-aqqad": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/5/50/Abbas_Mahmud_al-Aqqad.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%A7%D8%B3_%D9%85%D8%AD%D9%85%D9%88%D8%AF_%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%AF",
    "portraitFile": "Abbas_Mahmud_al-Aqqad.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Abbas_Mahmud_al-Aqqad.jpg"
  },
  "al-mutanabbi": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Al-Mutanabbi_by_Kahlil_Gibran.png?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D8%A8%D9%88_%D8%A7%D9%84%D8%B7%D9%8A%D8%A8_%D8%A7%D9%84%D9%85%D8%AA%D9%86%D8%A8%D9%8A",
    "portraitFile": "Al-Mutanabbi_by_Kahlil_Gibran.png",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Al-Mutanabbi_by_Kahlil_Gibran.png"
  },
  "yusuf-idris": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Youssef_idriss.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%8A%D9%88%D8%B3%D9%81_%D8%A5%D8%AF%D8%B1%D9%8A%D8%B3",
    "portraitFile": "Youssef_idriss.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Youssef_idriss.jpg"
  },
  "ibn-khaldun": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/9/90/Ibn_Khald%C5%ABn%2C_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A7%D8%A8%D9%86_%D8%AE%D9%84%D8%AF%D9%88%D9%86",
    "portraitFile": "Ibn_Khaldūn,_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Ibn_Khaldūn,_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png"
  },
  "kahlil-gibran": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/3/34/Kahlil_Gibran_1913.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D8%A8%D8%B1%D8%A7%D9%86_%D8%AE%D9%84%D9%8A%D9%84_%D8%AC%D8%A8%D8%B1%D8%A7%D9%86",
    "portraitFile": "Kahlil_Gibran_1913.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Kahlil_Gibran_1913.jpg"
  },
  "abu-al-ala-al-maarri": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/8/85/Al-Ma%CA%BFarri_by_Khalil_Gibran_%28cropped%29.png?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D8%A8%D9%88_%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D8%A1_%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D9%8A",
    "portraitFile": "Al-Maʿarri_by_Khalil_Gibran_(cropped).png",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Al-Maʿarri_by_Khalil_Gibran_(cropped).png"
  },
  "tawfiq-al-hakim": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/0/07/Tawfiq_al-Hakim.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AA%D9%88%D9%81%D9%8A%D9%82_%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85",
    "portraitFile": "Tawfiq_al-Hakim.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Tawfiq_al-Hakim.jpg"
  },
  "taha-hussein": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/9/9a/TahaHussein.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B7%D9%87_%D8%AD%D8%B3%D9%8A%D9%86",
    "portraitFile": "TahaHussein.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: TahaHussein.jpg"
  },
  "ahmed-shawqi": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Ahmad_shawqy.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D8%AD%D9%85%D8%AF_%D8%B4%D9%88%D9%82%D9%8A",
    "portraitFile": "Ahmad_shawqy.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Ahmad_shawqy.jpg"
  },
  "al-jahiz": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Al-J%C4%81%E1%B8%A5i%E1%BA%93%2C_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D8%AC%D8%A7%D8%AD%D8%B8",
    "portraitFile": "Al-Jāḥiẓ,_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Al-Jāḥiẓ,_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png"
  },
  "naguib-mahfouz": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/5/57/Naguib_Mahfouz_HR.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%86%D8%AC%D9%8A%D8%A8_%D9%85%D8%AD%D9%81%D9%88%D8%B8",
    "portraitFile": "Naguib_Mahfouz_HR.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Naguib_Mahfouz_HR.jpg"
  },
  "tayeb-salih": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Tayeb_saleh.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D8%B7%D9%8A%D8%A8_%D8%B5%D8%A7%D9%84%D8%AD",
    "portraitFile": "Tayeb_saleh.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Tayeb_saleh.jpg"
  },
  "sonallah-ibrahim": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/0/09/Sonallah_Ibrahim%2C_Imagination_on_Trial_-_Mar_2%2C_2016.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B5%D9%86%D8%B9_%D8%A7%D9%84%D9%84%D9%87_%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85",
    "portraitFile": "Sonallah_Ibrahim,_Imagination_on_Trial_-_Mar_2,_2016.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Sonallah_Ibrahim,_Imagination_on_Trial_-_Mar_2,_2016.jpg"
  },
  "jabra-ibrahim-jabra": {
    "portraitSrc": "https://omandaily.om/omandaily/uploads/images/2021/08/04/1713337.jpg",
    "portraitSourceUrl": "https://www.omandaily.om/",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.omandaily.om/"
  },
  "latifa-al-zayyat": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Latifa_al-Zayyat.jpg/960px-Latifa_al-Zayyat.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%84%D8%B7%D9%8A%D9%81%D8%A9_%D8%A7%D9%84%D8%B2%D9%8A%D8%A7%D8%AA",
    "portraitFile": "Latifa_al-Zayyat.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Latifa_al-Zayyat.jpg"
  },
  "bahaa-taher": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Bahaa_Taher.jpg/960px-Bahaa_Taher.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A8%D9%87%D8%A7%D8%A1_%D8%B7%D8%A7%D9%87%D8%B1",
    "portraitFile": "Bahaa_Taher.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Bahaa_Taher.jpg"
  },
  "ihsan-abdel-quddous": {
    "portraitSrc": "https://img.youm7.com/ArticleImgs/2021/1/5/107850-ihsanabdelkouddous_1187022453157685897027923239827521259102753n.jpg",
    "portraitSourceUrl": "https://www.youm7.com/5144916",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.youm7.com/5144916"
  },
  "abdel-wahab-el-messiri": {
    "portraitSrc": "https://www.albawaba.com/sites/default/files/inline-images/abdulwahab-insidephoto.jpg",
    "portraitSourceUrl": "https://www.albawaba.com/",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.albawaba.com/"
  },
  "salama-moussa": {
    "portraitSrc": "https://hafryat.com/sites/default/files/styles/convert_webp/public/slm_mws.jpg.webp?itok=lQSx9LWd",
    "portraitSourceUrl": "https://hafryat.com/",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://hafryat.com/"
  },
  "may-ziadeh": {
    "portraitSrc": "https://layalina.awicdn.com/site-images/sites/default/files/prod/article/a/8/392359/5c5aa6259693614ea208e529965ae91c00c2057b-110221162307.jpg?preset=article-main-img&save-png=1&rnd=1519151RND220215&croptop=1",
    "portraitSourceUrl": "https://www.layalina.com/",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.layalina.com/"
  },
  "khairy-shalaby": {
    "portraitSrc": "https://www.aajsa.com/sites/default/files/styles/large_16_9/public/2026-09/%D8%AE%D9%8A%D8%B1%D9%8A%20%D8%B4%D9%84%D8%A8%D9%8A%20%28%D8%B5%D9%81%D8%AD%D8%A9%20%D8%B1%D9%8A%D9%85%20%D8%AE%D9%8A%D8%B1%D9%8A%20%D8%B4%D9%84%D8%A8%D9%8A%20%D8%B9%D9%84%D9%89%20%D9%81%D9%8A%D8%B3%D8%A8%D9%88%D9%83%29.jpg?h=fbd41dc0&itok=PhvpEfwt",
    "portraitSourceUrl": "https://www.aajsa.com/",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.aajsa.com/"
  },
  "anis-mansour": {
    "portraitSrc": "https://elebda3.com/files/elebda3.com-06240407Qw9J7.jpg",
    "portraitSourceUrl": "https://elebda3.com/profile/NabilAwadhy",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://elebda3.com/profile/NabilAwadhy"
  },
  "mustafa-lutfi-al-manfaluti": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/5/5e/MustafaLutfial-Manfaluti.gif?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%85%D8%B5%D8%B7%D9%81%D9%89_%D9%84%D8%B7%D9%81%D9%8A_%D8%A7%D9%84%D9%85%D9%86%D9%81%D9%84%D9%88%D8%B7%D9%8A",
    "portraitFile": "MustafaLutfial-Manfaluti.gif",
    "portraitCredit": "ويكيبيديا (ar) — ملف: MustafaLutfial-Manfaluti.gif"
  },
  "zaki-naguib-mahmoud": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/1/17/Zaki_Naguib_Mahmoud.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B2%D9%83%D9%8A_%D9%86%D8%AC%D9%8A%D8%A8_%D9%85%D8%AD%D9%85%D9%88%D8%AF",
    "portraitFile": "Zaki_Naguib_Mahmoud.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Zaki_Naguib_Mahmoud.jpg"
  },
  "hafez-ibrahim": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/2/29/Hafez_Ibrahim.JPG?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AD%D8%A7%D9%81%D8%B8_%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85",
    "portraitFile": "Hafez_Ibrahim.JPG",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Hafez_Ibrahim.JPG"
  },
  "mustafa-sadiq-al-rafii": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Moustafa_El_Rafey.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%85%D8%B5%D8%B7%D9%81%D9%89_%D8%B5%D8%A7%D8%AF%D9%82_%D8%A7%D9%84%D8%B1%D8%A7%D9%81%D8%B9%D9%8A",
    "portraitFile": "Moustafa_El_Rafey.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Moustafa_El_Rafey.jpg"
  },
  "ghassan-kanafani": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Ghassan_Kanafani.jpg/960px-Ghassan_Kanafani.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%BA%D8%B3%D8%A7%D9%86_%D9%83%D9%86%D9%81%D8%A7%D9%86%D9%8A",
    "portraitFile": "Ghassan_Kanafani.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Ghassan_Kanafani.jpg"
  },
  "radwa-ashour": {
    "portraitSrc": "https://static.sayidaty.net/2022-09/162401.jpeg",
    "portraitSourceUrl": "https://www.sayidaty.net/node/1477891",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.sayidaty.net/node/1477891"
  },
  "nizar-qabbani": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Nizar_qabbani_01.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%86%D8%B2%D8%A7%D8%B1_%D9%82%D8%A8%D8%A7%D9%86%D9%8A",
    "portraitFile": "Nizar_qabbani_01.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Nizar_qabbani_01.jpg"
  },
  "ibn-al-muqaffa": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Ibn_al-Muqaffa%27_by_Khalil_Gibran.png?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%84%D9%87_%D8%A8%D9%86_%D8%A7%D9%84%D9%85%D9%82%D9%81%D8%B9",
    "portraitFile": "Ibn_al-Muqaffa'_by_Khalil_Gibran.png",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Ibn_al-Muqaffa'_by_Khalil_Gibran.png"
  },
  "amal-dunqul": {
    "portraitSrc": "https://meo.indexforce.com/sites/default/files/2026-07/%D8%A3%D9%85%D9%84%20%D8%AF%D9%86%D9%82%D9%84%20%281%29.jpg",
    "portraitSourceUrl": "https://meo.indexforce.com/",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://meo.indexforce.com/"
  },
  "abu-tammam": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Abu_Tammam_portrait.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D8%A8%D9%88_%D8%AA%D9%85%D8%A7%D9%85",
    "portraitFile": "Abu_Tammam_portrait.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Abu_Tammam_portrait.jpg"
  },
  "ibn-rushd": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Statue_of_Averroes_in_C%C3%B3rdoba%2C_Spain.jpg/960px-Statue_of_Averroes_in_C%C3%B3rdoba%2C_Spain.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A7%D8%A8%D9%86_%D8%B1%D8%B4%D8%AF",
    "portraitFile": "Statue_of_Averroes_in_Córdoba,_Spain.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Statue_of_Averroes_in_Córdoba,_Spain.jpg"
  },
  "rifaa-al-tahtawi": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Tahtawi.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B1%D9%81%D8%A7%D8%B9%D8%A9_%D8%A7%D9%84%D8%B7%D9%87%D8%B7%D8%A7%D9%88%D9%8A",
    "portraitFile": "Tahtawi.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Tahtawi.jpg"
  },
  "nazik-al-malaika": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/3/34/%D8%AA%D9%85%D8%AB%D8%A7%D9%84_%D8%A7%D9%84%D8%B4%D8%A7%D8%B9%D8%B1%D8%A9_%D9%86%D8%A7%D8%B2%D9%83_%D8%A7%D9%84%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%A9_02.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%86%D8%A7%D8%B2%D9%83_%D8%A7%D9%84%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%A9",
    "portraitFile": "تمثال_الشاعرة_نازك_الملائكة_02.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: تمثال_الشاعرة_نازك_الملائكة_02.jpg"
  },
  "muhammad-husayn-haykal": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/a/ac/%D8%B5%D9%88%D8%B1%D8%A9_%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9_%D9%85%D8%AD%D9%85%D8%AF_%D8%AD%D8%B3%D9%8A%D9%86_%D9%87%D9%8A%D9%83%D9%84.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%85%D8%AD%D9%85%D8%AF_%D8%AD%D8%B3%D9%8A%D9%86_%D9%87%D9%8A%D9%83%D9%84",
    "portraitFile": "صورة_شخصية_محمد_حسين_هيكل.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: صورة_شخصية_محمد_حسين_هيكل.jpg"
  },
  "badr-shakir-al-sayyab": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Sayab0.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A8%D8%AF%D8%B1_%D8%B4%D8%A7%D9%83%D8%B1_%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%A8",
    "portraitFile": "Sayab0.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Sayab0.jpg"
  },
  "saadallah-wannous": {
    "portraitSrc": "https://www.vetogate.com/Upload/libfiles/545/4/605.webp",
    "portraitSourceUrl": "https://www.vetogate.com/5410697",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.vetogate.com/5410697"
  },
  "gamal-al-ghitani": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Gamal_Ghitany.jpg/960px-Gamal_Ghitany.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D9%85%D8%A7%D9%84_%D8%A7%D9%84%D8%BA%D9%8A%D8%B7%D8%A7%D9%86%D9%8A",
    "portraitFile": "Gamal_Ghitany.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Gamal_Ghitany.jpg"
  },
  "salah-abdel-sabour": {
    "portraitSrc": "https://www.haarf.org/Upload/libfiles/2/5/235.png",
    "portraitSourceUrl": "https://www.haarf.org/4237",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.haarf.org/4237"
  },
  "yahya-haqqi": {
    "portraitSrc": "https://islamonline.net/wp-content/uploads/2021/04/%D9%8A%D8%AD%D9%8A%D9%89-%D8%AD%D9%82%D9%8A-.jpg",
    "portraitSourceUrl": "https://www.dostor.org/5201773",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.dostor.org/5201773"
  },
  "emile-habibi": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Emile_Habibi.jpg/960px-Emile_Habibi.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A5%D9%85%D9%8A%D9%84_%D8%AD%D8%A8%D9%8A%D8%A8%D9%8A",
    "portraitFile": "Emile_Habibi.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Emile_Habibi.jpg"
  },
  "elias-khoury": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Europe_Meets_the_Arab_World_with_Elias_Khoury_and_Jocelynne_Cesari_%2825258026973%29%28Cropped%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A5%D9%84%D9%8A%D8%A7%D8%B3_%D8%AE%D9%88%D8%B1%D9%8A",
    "portraitFile": "Europe_Meets_the_Arab_World_with_Elias_Khoury_and_Jocelynne_Cesari_(25258026973)(Cropped).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Europe_Meets_the_Arab_World_with_Elias_Khoury_and_Jocelynne_Cesari_(25258026973)(Cropped).jpg"
  },
  "adonis": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Adonis_2016.jpg/960px-Adonis_2016.jpg",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D8%AF%D9%88%D9%86%D9%8A%D8%B3_(%D8%B4%D8%A7%D8%B9%D8%B1)",
    "portraitFile": "Adonis_2016.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Adonis_2016.jpg"
  },
  "shakespeare": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Shakespeare.jpg/960px-Shakespeare.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%88%D9%84%D9%8A%D9%85_%D8%B4%D9%83%D8%B3%D8%A8%D9%8A%D8%B1",
    "portraitFile": "Shakespeare.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Shakespeare.jpg"
  },
  "dostoevsky": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Vasily_Perov_-_%D0%9F%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82_%D0%A4.%D0%9C.%D0%94%D0%BE%D1%81%D1%82%D0%BE%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_-_Google_Art_Project.jpg/960px-Vasily_Perov_-_%D0%9F%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82_%D0%A4.%D0%9C.%D0%94%D0%BE%D1%81%D1%82%D0%BE%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_-_Google_Art_Project.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%81%D9%8A%D9%88%D8%AF%D9%88%D8%B1_%D8%AF%D9%88%D8%B3%D8%AA%D9%88%D9%8A%D9%81%D8%B3%D9%83%D9%8A",
    "portraitFile": "Vasily_Perov_-_Портрет_Ф.М.Достоевского_-_Google_Art_Project.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Vasily_Perov_-_Портрет_Ф.М.Достоевского_-_Google_Art_Project.jpg"
  },
  "tolstoy": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Leo_Tolstoy_1908_Portrait_%283x4_cropped%29.jpg/960px-Leo_Tolstoy_1908_Portrait_%283x4_cropped%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%84%D9%8A%D9%88_%D8%AA%D9%88%D9%84%D8%B3%D8%AA%D9%88%D9%8A",
    "portraitFile": "Leo_Tolstoy_1908_Portrait_(3x4_cropped).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Leo_Tolstoy_1908_Portrait_(3x4_cropped).jpg"
  },
  "plato": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Platon-_Samir_Terkih.jpg/960px-Platon-_Samir_Terkih.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D9%81%D9%84%D8%A7%D8%B7%D9%88%D9%86",
    "portraitFile": "Platon-_Samir_Terkih.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Platon-_Samir_Terkih.jpg"
  },
  "dante": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Portrait_de_Dante.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AF%D8%A7%D9%86%D8%AA%D9%8A_%D8%A3%D9%84%D9%8A%D8%BA%D9%8A%D9%8A%D8%B1%D9%8A",
    "portraitFile": "Portrait_de_Dante.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Portrait_de_Dante.jpg"
  },
  "victor-hugo": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Victor_Hugo_by_%C3%89tienne_Carjat_1876_-_full.jpg/960px-Victor_Hugo_by_%C3%89tienne_Carjat_1876_-_full.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%81%D9%83%D8%AA%D9%88%D8%B1_%D9%87%D9%8A%D8%BA%D9%88",
    "portraitFile": "Victor_Hugo_by_Étienne_Carjat_1876_-_full.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Victor_Hugo_by_Étienne_Carjat_1876_-_full.jpg"
  },
  "dickens": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Dickens_Gurney_head.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AA%D8%B4%D8%A7%D8%B1%D9%84%D8%B2_%D8%AF%D9%8A%D9%83%D9%86%D8%B2",
    "portraitFile": "Dickens_Gurney_head.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Dickens_Gurney_head.jpg"
  },
  "kafka": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Franz_Kafka%2C_1923.jpg/960px-Franz_Kafka%2C_1923.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%81%D8%B1%D8%A7%D9%86%D8%B3_%D9%83%D8%A7%D9%81%D9%83%D8%A7",
    "portraitFile": "Franz_Kafka,_1923.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Franz_Kafka,_1923.jpg"
  },
  "nietzsche": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Nietzsche187a.jpg/960px-Nietzsche187a.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%81%D8%B1%D9%8A%D8%AF%D8%B1%D9%8A%D9%83_%D9%86%D9%8A%D8%AA%D8%B4%D9%87",
    "portraitFile": "Nietzsche187a.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Nietzsche187a.jpg"
  },
  "garcia-marquez": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Gabriel_Garcia_Marquez.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%BA%D8%A7%D8%A8%D8%B1%D9%8A%D9%8A%D9%84_%D8%BA%D8%A7%D8%B1%D8%AB%D9%8A%D8%A7_%D9%85%D8%A7%D8%B1%D9%83%D9%8A%D8%AB",
    "portraitFile": "Gabriel_Garcia_Marquez.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Gabriel_Garcia_Marquez.jpg"
  },
  "sophocles": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/1/19/Sophocles_pushkin.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B3%D9%88%D9%81%D9%88%D9%83%D9%84%D9%8A%D8%B3",
    "portraitFile": "Sophocles_pushkin.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Sophocles_pushkin.jpg"
  },
  "descartes": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/7/73/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B1%D9%8A%D9%86%D9%8A%D9%87_%D8%AF%D9%8A%D9%83%D8%A7%D8%B1%D8%AA",
    "portraitFile": "Frans_Hals_-_Portret_van_René_Descartes.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Frans_Hals_-_Portret_van_René_Descartes.jpg"
  },
  "chekhov": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Anton_Chekhov_1889.jpg/960px-Anton_Chekhov_1889.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D9%86%D8%B7%D9%88%D9%86_%D8%AA%D8%B4%D9%8A%D8%AE%D9%88%D9%81",
    "portraitFile": "Anton_Chekhov_1889.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Anton_Chekhov_1889.jpg"
  },
  "camus": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/0/08/Albert_Camus%2C_gagnant_de_prix_Nobel%2C_portrait_en_buste%2C_pos%C3%A9_au_bureau%2C_faisant_face_%C3%A0_gauche%2C_cigarette_de_tabagisme.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D9%84%D8%A8%D9%8A%D8%B1_%D9%83%D8%A7%D9%85%D9%88",
    "portraitFile": "Albert_Camus,_gagnant_de_prix_Nobel,_portrait_en_buste,_posé_au_bureau,_faisant_face_à_gauche,_cigarette_de_tabagisme.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Albert_Camus,_gagnant_de_prix_Nobel,_portrait_en_buste,_posé_au_bureau,_faisant_face_à_gauche,_cigarette_de_tabagisme.jpg"
  },
  "rousseau": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Jean-Jacques_Rousseau_%28painted_portrait%29.jpg/960px-Jean-Jacques_Rousseau_%28painted_portrait%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D9%88%D9%86_%D8%AC%D8%A7%D9%83_%D8%B1%D9%88%D8%B3%D9%88",
    "portraitFile": "Jean-Jacques_Rousseau_(painted_portrait).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Jean-Jacques_Rousseau_(painted_portrait).jpg"
  },
  "rumi": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/e/ea/%D9%85%D9%88%D9%84%D8%A7%D9%86%D8%A7_%D8%A7%D8%AB%D8%B1_%D8%AD%D8%B3%DB%8C%D9%86_%D8%A8%D9%87%D8%B2%D8%A7%D8%AF_%28cropped%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D9%84%D8%A7%D9%84_%D8%A7%D9%84%D8%AF%D9%8A%D9%86_%D8%A7%D9%84%D8%B1%D9%88%D9%85%D9%8A",
    "portraitFile": "مولانا_اثر_حسین_بهزاد_(cropped).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: مولانا_اثر_حسین_بهزاد_(cropped).jpg"
  },
  "moliere": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Pierre_Mignard_-_Portrait_de_Jean-Baptiste_Poquelin_dit_Moli%C3%A8re_%281622-1673%29_-_Google_Art_Project_%28cropped%29.jpg/960px-Pierre_Mignard_-_Portrait_de_Jean-Baptiste_Poquelin_dit_Moli%C3%A8re_%281622-1673%29_-_Google_Art_Project_%28cropped%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%85%D9%88%D9%84%D9%8A%D9%8A%D8%B1",
    "portraitFile": "Pierre_Mignard_-_Portrait_de_Jean-Baptiste_Poquelin_dit_Molière_(1622-1673)_-_Google_Art_Project_(cropped).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Pierre_Mignard_-_Portrait_de_Jean-Baptiste_Poquelin_dit_Molière_(1622-1673)_-_Google_Art_Project_(cropped).jpg"
  },
  "ibsen": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Henrik_Ibsen_av_Eilif_Peterssen_1895.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%87%D9%86%D8%B1%D9%8A%D9%83_%D8%A5%D8%A8%D8%B3%D9%86",
    "portraitFile": "Henrik_Ibsen_av_Eilif_Peterssen_1895.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Henrik_Ibsen_av_Eilif_Peterssen_1895.jpg"
  },
  "abd-al-rahman-al-sharqawi": {
    "portraitSrc": "https://img.soutalomma.com/Large/2017111008020525.jpg",
    "portraitSourceUrl": "https://www.soutalomma.com/",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.soutalomma.com/"
  },
  "aristotle": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Aristotle_Altemps_Inv8575.jpg/960px-Aristotle_Altemps_Inv8575.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://en.wikipedia.org/wiki/Aristotle",
    "portraitFile": "Aristotle_Altemps_Inv8575.jpg",
    "portraitCredit": "ويكيبيديا (en) — ملف: Aristotle_Altemps_Inv8575.jpg"
  },
  "sartre": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Jean_Paul_Sartre_1965.jpg/960px-Jean_Paul_Sartre_1965.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D9%88%D9%86_%D8%A8%D9%88%D9%84_%D8%B3%D8%A7%D8%B1%D8%AA%D8%B1",
    "portraitFile": "Jean_Paul_Sartre_1965.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Jean_Paul_Sartre_1965.jpg"
  },
  "schopenhauer": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Arthur_Schopenhauer_by_J_Sch%C3%A4fer%2C_1859b.jpg/960px-Arthur_Schopenhauer_by_J_Sch%C3%A4fer%2C_1859b.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D8%B1%D8%AA%D9%88%D8%B1_%D8%B4%D9%88%D8%A8%D9%86%D9%87%D8%A7%D9%88%D8%B1",
    "portraitFile": "Arthur_Schopenhauer_by_J_Schäfer,_1859b.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Arthur_Schopenhauer_by_J_Schäfer,_1859b.jpg"
  },
  "orwell": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/George_Orwell%2C_c._1940_%2841928180381%29.jpg/960px-George_Orwell%2C_c._1940_%2841928180381%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D9%88%D8%B1%D8%AC_%D8%A3%D9%88%D8%B1%D9%88%D9%8A%D9%84",
    "portraitFile": "George_Orwell,_c._1940_(41928180381).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: George_Orwell,_c._1940_(41928180381).jpg"
  },
  "goethe": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Goethe_%28Stieler_1828%29.jpg/960px-Goethe_%28Stieler_1828%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://en.wikipedia.org/wiki/Johann_Wolfgang_von_Goethe",
    "portraitFile": "Goethe_(Stieler_1828).jpg",
    "portraitCredit": "ويكيبيديا (en) — ملف: Goethe_(Stieler_1828).jpg"
  },
  "virginia-woolf": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Virginia_Woolf_1927.jpg/960px-Virginia_Woolf_1927.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%81%D8%B1%D8%AC%D9%8A%D9%86%D9%8A%D8%A7_%D9%88%D9%88%D9%84%D9%81",
    "portraitFile": "Virginia_Woolf_1927.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Virginia_Woolf_1927.jpg"
  },
  "hemingway": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/ErnestHemingway.jpg/960px-ErnestHemingway.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A5%D8%B1%D9%86%D8%B3%D8%AA_%D9%87%D9%85%D9%8A%D9%86%D8%BA%D9%88%D9%8A",
    "portraitFile": "ErnestHemingway.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: ErnestHemingway.jpg"
  },
  "beckett": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Samuel_Beckett%2C_Pic%2C_1_%28cropped%29.jpg/960px-Samuel_Beckett%2C_Pic%2C_1_%28cropped%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B5%D9%85%D9%88%D9%8A%D9%84_%D8%A8%D9%8A%D9%83%D9%8A%D8%AA",
    "portraitFile": "Samuel_Beckett,_Pic,_1_(cropped).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Samuel_Beckett,_Pic,_1_(cropped).jpg"
  },
  "baudelaire": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/%C3%89tienne_Carjat%2C_Portrait_of_Charles_Baudelaire%2C_circa_1862.jpg/960px-%C3%89tienne_Carjat%2C_Portrait_of_Charles_Baudelaire%2C_circa_1862.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B4%D8%A7%D8%B1%D9%84_%D8%A8%D9%88%D8%AF%D9%84%D9%8A%D8%B1",
    "portraitFile": "Étienne_Carjat,_Portrait_of_Charles_Baudelaire,_circa_1862.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Étienne_Carjat,_Portrait_of_Charles_Baudelaire,_circa_1862.jpg"
  },
  "tagore": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Rabindranath_Tagore_in_1909.jpg/960px-Rabindranath_Tagore_in_1909.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B1%D9%88%D8%A8%D9%86%D8%AF%D8%B1%D9%88%D9%86%D8%A7%D8%AA_%D8%B7%D8%A7%D8%BA%D9%88%D8%B1",
    "portraitFile": "Rabindranath_Tagore_in_1909.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Rabindranath_Tagore_in_1909.jpg"
  },
  "neruda": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/8/86/Pablo_Neruda_1963.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A8%D8%A7%D8%A8%D9%84%D9%88_%D9%86%D9%8A%D8%B1%D9%88%D8%AF%D8%A7",
    "portraitFile": "Pablo_Neruda_1963.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Pablo_Neruda_1963.jpg"
  },
  "gorky": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Maxim_Gorky_1900.jpg/960px-Maxim_Gorky_1900.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%85%D9%83%D8%B3%D9%8A%D9%85_%D8%BA%D9%88%D8%B1%D9%83%D9%8A",
    "portraitFile": "Maxim_Gorky_1900.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Maxim_Gorky_1900.jpg"
  },
  "anne-frank": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Anne_Frank_passport_photo%2C_May_1942_%28cropped%29.jpg/960px-Anne_Frank_passport_photo%2C_May_1942_%28cropped%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A2%D9%86_%D9%81%D8%B1%D8%A7%D9%86%D9%83",
    "portraitFile": "Anne_Frank_passport_photo,_May_1942_(cropped).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Anne_Frank_passport_photo,_May_1942_(cropped).jpg"
  },
  "orhan-pamuk": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Orhan_Pamuk_2009_Shankbone.jpg/960px-Orhan_Pamuk_2009_Shankbone.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D9%88%D8%B1%D8%AE%D8%A7%D9%86_%D8%A8%D8%A7%D9%85%D9%88%D9%82",
    "portraitFile": "Orhan_Pamuk_2009_Shankbone.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Orhan_Pamuk_2009_Shankbone.jpg"
  },
  "abd-al-rahman-munif": {
    "portraitSrc": "https://www.mwatan.news/UploadCache/libfiles/43/8/600x338o/498.jpg",
    "portraitSourceUrl": "https://www.mwatan.news/738114",
    "portraitFile": "",
    "portraitCredit": "صورة من مصدر ويب: https://www.mwatan.news/738114"
  },
  "homer": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Homer_bust%2C_Farnese_collection_%28Naples%29.jpg/960px-Homer_bust%2C_Farnese_collection_%28Naples%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%87%D9%88%D9%85%D9%8A%D8%B1%D9%88%D8%B3",
    "portraitFile": "Homer_bust,_Farnese_collection_(Naples).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Homer_bust,_Farnese_collection_(Naples).jpg"
  },
  "cervantes": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Cervantes_J%C3%A1uregui.jpg/960px-Cervantes_J%C3%A1uregui.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%85%D9%8A%D8%BA%D9%8A%D9%84_%D8%AF%D9%8A_%D8%AB%D9%8A%D8%B1%D8%A8%D8%A7%D9%86%D8%AA%D8%B3",
    "portraitFile": "Cervantes_Jáuregui.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Cervantes_Jáuregui.jpg"
  },
  "jane-austen": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/CassandraAusten-JaneAusten%28c.1810%29_hires.jpg/960px-CassandraAusten-JaneAusten%28c.1810%29_hires.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D8%A7%D9%8A%D9%86_%D8%A3%D9%88%D8%B3%D8%AA%D9%86",
    "portraitFile": "CassandraAusten-JaneAusten(c.1810)_hires.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: CassandraAusten-JaneAusten(c.1810)_hires.jpg"
  },
  "flaubert": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Gustave_Flaubert.jpg/960px-Gustave_Flaubert.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D9%88%D8%B3%D8%AA%D8%A7%D9%81_%D9%81%D9%84%D9%88%D8%A8%D9%8A%D8%B1",
    "portraitFile": "Gustave_Flaubert.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Gustave_Flaubert.jpg"
  },
  "pushkin": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Kiprensky_Pushkin.jpg/960px-Kiprensky_Pushkin.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%A3%D9%84%D9%83%D8%B3%D9%86%D8%AF%D8%B1_%D8%A8%D9%88%D8%B4%D9%83%D9%8A%D9%86",
    "portraitFile": "Kiprensky_Pushkin.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Kiprensky_Pushkin.jpg"
  },
  "borges": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Jorge_Luis_Borges_1951%2C_by_Grete_Stern_%28full%29.jpg/960px-Jorge_Luis_Borges_1951%2C_by_Grete_Stern_%28full%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AE%D9%88%D8%B1%D8%AE%D9%8A_%D9%84%D9%88%D9%8A%D8%B3_%D8%A8%D9%88%D8%B1%D8%AE%D9%8A%D8%B3",
    "portraitFile": "Jorge_Luis_Borges_1951,_by_Grete_Stern_(full).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Jorge_Luis_Borges_1951,_by_Grete_Stern_(full).jpg"
  },
  "james-joyce": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Revolutionary_Joyce_Better_Contrast.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AC%D9%8A%D9%85%D8%B3_%D8%AC%D9%88%D9%8A%D8%B3",
    "portraitFile": "Revolutionary_Joyce_Better_Contrast.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Revolutionary_Joyce_Better_Contrast.jpg"
  },
  "stefan-zweig": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Zweig_Setzer_1927.jpg/960px-Zweig_Setzer_1927.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://en.wikipedia.org/wiki/Stefan_Zweig",
    "portraitFile": "Zweig_Setzer_1927.jpg",
    "portraitCredit": "ويكيبيديا (en) — ملف: Zweig_Setzer_1927.jpg"
  },
  "brecht": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Bertolt-Brecht.jpg/960px-Bertolt-Brecht.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://en.wikipedia.org/wiki/Bertolt_Brecht",
    "portraitFile": "Bertolt-Brecht.jpg",
    "portraitCredit": "ويكيبيديا (en) — ملف: Bertolt-Brecht.jpg"
  },
  "chinua-achebe": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Chinua_Achebe_-_Buffalo_25Sep2008_crop.jpg/960px-Chinua_Achebe_-_Buffalo_25Sep2008_crop.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AA%D8%B4%D9%8A%D9%86%D9%88%D8%A7_%D8%A3%D8%AA%D8%B4%D9%8A%D8%A8%D9%8A",
    "portraitFile": "Chinua_Achebe_-_Buffalo_25Sep2008_crop.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Chinua_Achebe_-_Buffalo_25Sep2008_crop.jpg"
  },
  "thomas-mann": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/9/95/Thomas_Mann_1929.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AA%D9%88%D9%85%D8%A7%D8%B3_%D9%85%D8%A7%D9%86",
    "portraitFile": "Thomas_Mann_1929.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Thomas_Mann_1929.jpg"
  },
  "simone-de-beauvoir": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/French_Existentialist_and_Writer_Simone_De_Beauvoir.jpg/960px-French_Existentialist_and_Writer_Simone_De_Beauvoir.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B3%D9%8A%D9%85%D9%88%D9%86_%D8%AF%D9%88_%D8%A8%D9%88%D9%81%D9%88%D8%A7%D8%B1",
    "portraitFile": "French_Existentialist_and_Writer_Simone_De_Beauvoir.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: French_Existentialist_and_Writer_Simone_De_Beauvoir.jpg"
  },
  "toni-morrison": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Toni_Morrison.jpg/960px-Toni_Morrison.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AA%D9%88%D9%86%D9%8A_%D9%85%D9%88%D8%B1%D9%8A%D8%B3%D9%88%D9%86",
    "portraitFile": "Toni_Morrison.jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Toni_Morrison.jpg"
  },
  "omar-khayyam": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Omar_Khayyam2.JPG/960px-Omar_Khayyam2.JPG?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%B9%D9%85%D8%B1_%D8%A7%D9%84%D8%AE%D9%8A%D8%A7%D9%85",
    "portraitFile": "Omar_Khayyam2.JPG",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Omar_Khayyam2.JPG"
  },
  "hafez-shirazi": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/d/d2/%E1%B8%A4%C4%81fe%E1%BA%93_Al-Sh%C4%ABr%C4%81z%C4%AB%2C_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D8%AD%D8%A7%D9%81%D8%B8_%D8%A7%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A",
    "portraitFile": "Ḥāfeẓ_Al-Shīrāzī,_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Ḥāfeẓ_Al-Shīrāzī,_Sayr_mulhimah_min_al-Sharq_wa-al-Gharb.png"
  },
  "yukio-mishima": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Yukio_Mishima%2C_1955_%28cropped_850%C3%97950_px%29.jpg?utm_source=ar.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://ar.wikipedia.org/wiki/%D9%8A%D9%88%D9%83%D9%8A%D9%88_%D9%85%D9%8A%D8%B4%D9%8A%D9%85%D8%A7",
    "portraitFile": "Yukio_Mishima,_1955_(cropped_850×950_px).jpg",
    "portraitCredit": "ويكيبيديا (ar) — ملف: Yukio_Mishima,_1955_(cropped_850×950_px).jpg"
  },
  "hermann-hesse": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Hermann_Hesse_2.jpg/960px-Hermann_Hesse_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://en.wikipedia.org/wiki/Hermann_Hesse",
    "portraitFile": "Hermann_Hesse_2.jpg",
    "portraitCredit": "ويكيبيديا (en) — ملف: Hermann_Hesse_2.jpg"
  },
  "immanuel-kant": {
    "portraitSrc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Immanuel_Kant_-_Gemaelde_1.jpg/960px-Immanuel_Kant_-_Gemaelde_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "portraitSourceUrl": "https://en.wikipedia.org/wiki/Immanuel_Kant",
    "portraitFile": "Immanuel_Kant_-_Gemaelde_1.jpg",
    "portraitCredit": "ويكيبيديا (en) — ملف: Immanuel_Kant_-_Gemaelde_1.jpg"
  },
  "milan-kundera": {
    "portraitSrc": "https://upload.wikimedia.org/wikipedia/commons/8/87/Milan_Kundera_redux.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "portraitSourceUrl": "https://en.wikipedia.org/wiki/Milan_Kundera",
    "portraitFile": "Milan_Kundera_redux.jpg",
    "portraitCredit": "ويكيبيديا (en) — ملف: Milan_Kundera_redux.jpg"
  }
};
  var externalLinks = {
  "al-sayfiyyat": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/dewanmotnbi",
      "label": "ديوان المتنبي (يضم السيفيات)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "awlad-haratina": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1599698W",
      "label": "أولاد حارتنا",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/diekinderunseres0000mahf",
      "label": "أولاد حارتنا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.39
    }
  ],
  "al-liss-wal-kilab": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1599682W",
      "label": "اللص والكلاب",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/thiefdogsnovel00mahf",
      "label": "اللص والكلاب",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.39
    }
  ],
  "al-tarif-bi-ibn-khaldun": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/1951_20210313",
      "label": "التعريف بابن خلدون ورحلته غربا وشرقا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "bayn-al-qasrayn": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1599742W",
      "label": "بين القصرين",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/zwischendenpalas0000mahf",
      "label": "بين القصرين",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.39
    }
  ],
  "al-ayyam": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1238441",
      "label": "Book الأيام . 2 [1238441] --- طه حسين (مؤلف)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "fi-al-shir-al-jahili": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20260826_20260826_1745",
      "label": "في الشعر الجاهلي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL24366936W",
      "label": "في الشعر الجاهلي",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%81%D9%8A_%D8%A7%D9%84%D8%B4%D8%B9%D8%B1_%D8%A7%D9%84%D8%AC%D8%A7%D9%87%D9%84%D9%8A_%281926%29/%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8_%D8%A7%D9%84%D8%AB%D8%A7%D9%84%D8%AB",
      "label": "في الشعر الجاهلي (1926)/الكتاب الثالث",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "asda-al-sira-al-dhatiyya": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1599703W",
      "label": "أصداء السيرة الذاتية",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/isbn_8427026854",
      "label": "أصداء السيرة الذاتية",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.39
    }
  ],
  "ahl-al-kahf": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13326",
      "label": "أهل الكهف توفيق الحكيم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL45814898W",
      "label": "اهل الكهف",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "diwan-al-mutanabbi": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/A1987030",
      "label": "ديوان المتنبي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "dua-al-karawan": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL24335690W",
      "label": "دعاء الكروان",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily14013",
      "label": "دعاء الكروان طه حسين",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%85%D8%AC%D9%84%D8%A9_%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D9%84%D8%A9/%D8%A7%D9%84%D8%B9%D8%AF%D8%AF_447/%D8%AF%D8%B9%D8%A7%D8%A1_%D8%A7%D9%84%D9%83%D8%B1%D9%88%D8%A7%D9%86",
      "label": "مجلة الرسالة/العدد 447/دعاء الكروان",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "muqaddimat-ibn-khaldun": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ibnkhaldunalmuqadamah.",
      "label": "غلاف كتاب المقدمة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%85%D9%82%D8%AF%D9%85%D8%A9_%D8%A7%D8%A8%D9%86_%D8%AE%D9%84%D8%AF%D9%88%D9%86/%D8%A7%D9%84%D9%85%D9%82%D8%AF%D9%85%D8%A9_%D8%A7%D9%84%D8%B1%D8%A7%D8%A8%D8%B9%D8%A9_%D9%81%D9%8A_%D8%A3%D8%AB%D8%B1_%D8%A7%D9%84%D9%87%D9%88%D8%A7%D8%A1_%D9%81%D9%8A_%D8%A3%D8%AE%D9%84%D8%A7%D9%82_%D8%A7%D9%84%D8%A8%D8%B4%D8%B1",
      "label": "مقدمة ابن خلدون/المقدمة الرابعة في أثر الهواء في أخلاق البشر",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "shahrazad": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13342",
      "label": "شهرزاد توفيق الحكيم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL45445823W",
      "label": "شهرزاد",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "jidariyya": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20261010_20261010_0437",
      "label": "جدارية # محمود درويش",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "fi-hadrat-al-ghiyab": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20210716_20210716_2152",
      "label": "محمود درويش في حضرة الغياب",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-nabi": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1295481",
      "label": "Book النبي [1295481] --- جبران خليل جبران (مؤلف)_أنطونيوس بشير (ترجمة)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL45317108W",
      "label": "روائع جبران خليل جبران ؛ ويليه، كتاب النبي",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.0
    }
  ],
  "al-ajniha-al-mutakassira": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20190717_20190717_2112",
      "label": "الأجنحة المتكسرة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL24509221W",
      "label": "الأجنحة المتكسرة",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%A7%D9%84%D8%A3%D8%AC%D9%86%D8%AD%D8%A9_%D8%A7%D9%84%D9%85%D8%AA%D9%83%D8%B3%D8%B1%D8%A9",
      "label": "الأجنحة المتكسرة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "al-haram": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/leqaaashr",
      "label": "لقاء العشر الأواخر بالمسجد الحرام",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-farafir": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/Heliopolis1957_gmail_20190322_2113",
      "label": "يوسف ادريس الفرافير",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "awdat-al-ruh": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13347",
      "label": "عودة الروح رواية توفيق الحكيم توفيق الحكيم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL35609596W",
      "label": "عودة الروح",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "yawmiyyat-naib-fi-al-aryaf": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13365",
      "label": "يوميات نائب في الأرياف رواية توفيق الحكيم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL35608891W",
      "label": "يوميات نائب في الأرياف",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "al-bayan-wal-tabyin": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAlexandrina-145959",
      "label": "145959 - كتاب البيان والتبيين",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "al-bukhala": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1296515",
      "label": "Book حكايات مختارات من كتاب البخلاء [1296515] --- أبو عثمان عمرو بن بحر الجاحظ (مؤلف)_حازم عوض (تقديم)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "risalat-al-ghufran": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/kollhaga-risalat-al-ghufran",
      "label": "رسالة الغفران",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL44272052W",
      "label": "رسالة الغفران",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "abqariyyat-muhammad": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20260320_20260320_0200",
      "label": "عبقرية محمد(ص) # عباس محمود العقاد",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "sara-aqqad": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1258789",
      "label": "Book سارة [1258789] --- عباس محمود العقاد (مؤلف)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "masra-kilubatra": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/5104pdf",
      "label": "5104 كتاب اقرا اونلاين Pdf مصرع كليوباترا أحمد شوقي بك",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "luzum-ma-la-yalzam": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/1-2_20231101",
      "label": "اللزوميات أو لزوم ما لا يلزم لأبي العلاء المعري 1 2",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-shawqiyyat": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1259628",
      "label": "Book مختارات من روائع الشوقيات [1259628] --- أحمد شوقي (مؤلف)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL42764593W",
      "label": "الشوقيات",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.9
    }
  ],
  "majnun-layla": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ar109ghaz52",
      "label": "قيس بن الملوح ديوان مجنون ليلى",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "mawsim-al-hijra-ila-al-shamal": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily3372",
      "label": "موسم الهجرة إلى الشمال الطيب صالح",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "urs-al-zayn": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ar108roman25",
      "label": "الطيب صالح عرس الزين",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "diwan-hafez-ibrahim": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lis_diw1604",
      "label": "ديوان حافظ إبراهيم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "rijal-fi-al-shams": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily14383",
      "label": "رجال في الشمس تأليف غسان كنفاني",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "al-bab": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily14367",
      "label": "مسرحية الباب تأليف غسان كنفاني",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "qalat-li-al-samra": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1152358",
      "label": "Book قالت لي السمراء [1152358] --- نزار قباني (مؤلف)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "masat-al-hallaj": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ArabTheater00006",
      "label": "مأساة الحلاج - صلاح عبد الصبور",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "tuqus-al-isharat-wal-tahawwulat": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20251014_20251014_1311",
      "label": "طقوس الإشارات والتحولات",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-malik-huwa-al-malik": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13820",
      "label": "الملك هو الملك سعد الله ونوس",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "haflat-samar-5-huzayran": [
    {
      "source": "المكتبة الوطنية (فهرس)",
      "url": "https://www.nli.org.il/en/books/NNL_ALEPH990017288180205171/NLI",
      "label": "الأعمال الكاملة لسعد الله ونوس — يضم حفلة سمر من أجل ٥ حزيران",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-nas-fi-biladi": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/aqidah-02883-grdc-grd-c-eur",
      "label": "الانحراف العقدي في الأدب قصيدة الناس في بلادي لصلاح عبد الصبور أنموذجا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "qindil-umm-hashim": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20250827_20250827_1132",
      "label": "978- قنديل أم هاشم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "layali-satih": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/booka026",
      "label": "ليالي سطيح لـ حافظ إبراهيم مع دراسة تاريخية تحليلية للعصر والكاتب والكتاب لـ عبد الرحمن صدقي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "qissati-ma-al-shir": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20220829_20220829",
      "label": "نزار قباني قصتي مع الشعر, السيرة الذاتية لنزار قباني",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "khalliha-ala-allah": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/dodylonging_gmail_20161205",
      "label": "يحيى حقى خليها على الله",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "wahy-al-qalam": [
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%88%D8%AD%D9%8A_%D8%A7%D9%84%D9%82%D9%84%D9%85",
      "label": "وحي القلم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/muhamadaboras05_gmail",
      "label": "مصطفى صادق الرافعي - وحي القلم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "tarikh-adab-al-arab": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/1_20240522_20240522_2115",
      "label": "تاريخ آداب العرب",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE_%D8%A2%D8%AF%D8%A7%D8%A8_%D8%A7%D9%84%D8%B9%D8%B1%D8%A8",
      "label": "تاريخ آداب العرب",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "al-nazarat": [
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%A7%D9%84%D9%86%D8%B8%D8%B1%D8%A7%D8%AA",
      "label": "النظرات",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20240224_20240224_1843",
      "label": "النظرات مصطفى لطفي المنفلوطي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "al-abarat": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20240224_20240224_1901",
      "label": "العبرات مصطفى لطفي المنفلوطي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL33401078W",
      "label": "سیل سرشک- ترجمه کتاب (( العبرات ))",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.0
    }
  ],
  "thulathiyyat-gharnata": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/2001-thlathiatGranada-ashor",
      "label": "ثلاثية غرناطة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL45588084W",
      "label": "ثلاثية غرناطة",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "al-buka-bayna-yaday-zarqa": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/arabic05009",
      "label": "أمل دنقل: الأعمال الشعرية الكاملة (يضم البكاء بين يدي زرقاء اليمامة)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "athqal-min-radwa": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/maktabah2000_gmail_20160906_0344",
      "label": "أثقل من رضوى سيرة ذاتية لـ رضوى عاشور",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL29230120W",
      "label": "مجموعة كتب رضوي عاشور ثلاثية غرناطة اثقل من رضوي طنطورية 3 كتب",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "awraq-al-ghurfa-8": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/arabic05009",
      "label": "أمل دنقل: الأعمال الشعرية الكاملة (يضم أوراق الغرفة 8)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "tajdid-al-fikr-al-arabi": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13856",
      "label": "تجديد الفكر العربي زكي نجيب محمود",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "qissat-nafs": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13868",
      "label": "قصة نفس زكي نجيب محمود",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "dhat": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ajeeba",
      "label": "القصيدة العجيبة والمفردة الغريبة ذات الأسئلة المفحمة والمعاني المحكمة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-safina": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/FakirlerinHizmetcisi_20150813_2040",
      "label": "السفينة القادرية",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-bir-al-ula": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/colour_4design_hotmail_20150103_1835",
      "label": "البئر الأولى جبرا ابراهيم جبرا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "yawmiyyat-al-wahat": [
    {
      "source": "مؤسسة هنداوي",
      "url": "https://downloads.hindawi.org/books/94207318.pdf",
      "label": "يوميات الواحات — صنع الله إبراهيم",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-bab-al-maftuh": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily3241",
      "label": "الباب المفتوح لطيفة الزيات",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "khalati-safiyya-wal-dayr": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/cutegirle84_gmail_20180510",
      "label": "خالتي صفية والدير",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "hamlat-taftish": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/hmlit-taftish",
      "label": "حملة تفتيش.. أوراق شخصية - لطيفة الزيات",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "mawsuat-al-yahud-wal-yahudiyya": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/21251-foulabook.com",
      "label": "موسوعة اليهود واليهودية والصهيونية",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "wahat-al-ghurub": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/saharelsaman11161_gmail_201710",
      "label": "واحة الغروب",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "la-anam": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/noor-book.com_20250208",
      "label": "Noor Book.com لا أنام",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "fi-baytina-rajul": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20210102_20210102_2359",
      "label": "احسان عبد القدوس في بيتنا رجل",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "rihlati-al-fikriyya": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/Re7laty.alfekriah.almeseery",
      "label": "رحلتي الفكرية - عبد الوهاب المسيري",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "hurriyyat-al-fikr": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/opiniontt_yahoo",
      "label": "حرية الفكر وأبطالها في التاريخ سلامة موسى",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "tarbiyat-salama-moussa": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1239286",
      "label": "Book تربية سلامة موسى [1239286] --- سلامة موسى (مؤلف)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL43401273W",
      "label": "تربية سلامة موسى",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.9
    }
  ],
  "zulumat-wa-ashia": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily12891",
      "label": "ظلمات وأشعة مي زيادة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "bahithat-al-badiya": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1259517",
      "label": "Book باحثة البادية [1259517] --- مي زيادة (مؤلف)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "al-watad": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13644",
      "label": "الوتد خيري شلبي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "wakalat-atiyya": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13667",
      "label": "وكالة عطية . خيري شلبي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "fi-salun-al-aqqad": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20210617_20210617_1526",
      "label": "في صالون العقاد كانت لنا أيام♦",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "hawla-al-alam-fi-200-yawm": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL45820659W",
      "label": "حول العالم في ٢٠٠ يوم",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.5
    }
  ],
  "muallaqat-imru-al-qays": [
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%85%D8%B9%D9%84%D9%82%D8%A9_%D8%A7%D9%85%D8%B1%D8%A6_%D8%A7%D9%84%D9%82%D9%8A%D8%B3",
      "label": "معلقة امرئ القيس",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/QAHMAD_L_YAHOO_201702",
      "label": "معلقة امرئ القيس برواية الأصمعي √",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "diwan-imru-al-qays": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/3426pdf_202001",
      "label": "3426 كتاب اقرا اونلاين Pdf ديوان امرئ القيس ت محمد أبو الفضل إبراهيم دار المعارف",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-adab-al-kabir": [
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%A7%D9%84%D8%A3%D8%AF%D8%A8_%D8%A7%D9%84%D9%83%D8%A8%D9%8A%D8%B1",
      "label": "الأدب الكبير",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1263357",
      "label": "Book الأدب الكبير والأدب الصغير [1263357] --- ابن المقفع (مؤلف)_أحمد زكي (تحقيق)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "diwan-abu-tammam": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL44467788W",
      "label": "ديوان أبي تمام",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%AF%D9%8A%D9%88%D8%A7%D9%86_%D8%A3%D8%A8%D9%8A_%D8%AA%D9%85%D8%A7%D9%85",
      "label": "ديوان أبي تمام",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "al-hamasa": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/1-1955_202107",
      "label": "ديوان الحماسة- أبو تمام الطائي - طبعة نادرة و قديمة و ملونة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL43400149W",
      "label": "اسرار الحماسة",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%83%D8%AA%D8%A7%D8%A8_%D8%A7%D9%84%D8%AD%D9%85%D8%A7%D8%B3%D8%A9",
      "label": "كتاب الحماسة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "kalila-wa-dimna": [
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%83%D9%84%D9%8A%D9%84%D8%A9_%D9%88%D8%AF%D9%85%D9%86%D8%A9",
      "label": "كليلة ودمنة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1158416",
      "label": "Book كليلة ودمنة [1158416] --- ديبيا - فيلسوف هندي (مؤلف)_ابن المقفع (ترجمة)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL36916269W",
      "label": "كليله ودمنه",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "al-muqabasat": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1154608",
      "label": "Book المقابسات [1154608] --- أبو حيان التوحيدي (مؤلف)_حسن السندوبي (تحقيق)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL38844626W",
      "label": "المقابسات",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "al-imta-wal-muanasa": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1295473",
      "label": "Book مختارات من كتاب الإمتاع والمؤانسة [1295473] --- أبو حيان التوحيدي (مؤلف)_أحمد رجب (تقديم)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%85%D8%AC%D9%84%D8%A9_%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D9%84%D8%A9/%D8%A7%D9%84%D8%B9%D8%AF%D8%AF_477/%D9%83%D8%AA%D8%A7%D8%A8_%D8%A7%D9%84%D8%A5%D9%85%D8%AA%D8%A7%D8%B9_%D9%88%D8%A7%D9%84%D9%85%D8%A4%D8%A7%D9%86%D8%B3%D8%A9",
      "label": "مجلة الرسالة/العدد 477/كتاب الإمتاع والمؤانسة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "ihya-ulum-al-din": [
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%A5%D8%AD%D9%8A%D8%A7%D8%A1_%D8%B9%D9%84%D9%88%D9%85_%D8%A7%D9%84%D8%AF%D9%8A%D9%86",
      "label": "إحياء علوم الدين",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/afat-alisan",
      "label": "آفات اللسان - إحياء علوم الدين",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "al-munqidh-min-al-dalal": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/almon9id_mina_dalal",
      "label": "المنقذ من الضلال - أبو حامد الغزالي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "tahafut-al-tahafut": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/02_20260921_202609",
      "label": "تهافت التهافت 02 # القاضي أبي الوليد محمد بن رشد # تحقيق الدكتور سليمان دنيا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL37018214W",
      "label": "تهافت التهافت",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "fasl-al-maqal": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/fasl_lma9al_fima_bayna_chari3a",
      "label": "فصل المقال وتقرير ما بين الشريعة والحكمة من الاتصال - ابن رشد",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%81%D8%B5%D9%84_%D8%A7%D9%84%D9%85%D9%82%D8%A7%D9%84_%D9%81%D9%8A%D9%85%D8%A7_%D8%A8%D9%8A%D9%86_%D8%A7%D9%84%D8%AD%D9%83%D9%85%D8%A9_%D9%88%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D8%B9%D8%A9_%D9%85%D9%86_%D8%A7%D9%84%D8%A7%D8%AA%D8%B5%D8%A7%D9%84",
      "label": "فصل المقال فيما بين الحكمة والشريعة من الاتصال",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "hayat-muhammad": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1238408",
      "label": "Book حياة محمد [1238408] --- محمد حسين هيكل (مؤلف)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "takhlis-al-ibriz": [
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%AA%D8%AE%D9%84%D9%8A%D8%B5_%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D9%8A%D8%B2_%D9%81%D9%8A_%D8%AA%D9%84%D8%AE%D9%8A%D8%B5_%D8%A8%D8%A7%D8%B1%D9%8A%D8%B2/%D8%A7%D9%84%D9%85%D9%82%D8%A7%D9%84%D8%A9_%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9",
      "label": "تخليص الإبريز في تلخيص باريز/المقالة الثانية",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "unshudat-al-matar": [
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%A3%D9%86%D8%B4%D9%88%D8%AF%D8%A9_%D8%A7%D9%84%D9%85%D8%B7%D8%B1",
      "label": "أنشودة المطر",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "zaynab-haykal": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1252808",
      "label": "Book زينب [1252808] --- محمد حسين هيكل (مؤلف)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "al-murshid-al-amin": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily13832",
      "label": "المرشد الامين للبنات و البنين رفاعة الطهطاوي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "ashiqat-al-layl": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/the-nights-lover",
      "label": "عاشقة الليل",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "qadaya-al-shir-al-muasir": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily12804",
      "label": "قضايا الشعر المعاصر نازك الملائكة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "al-zayni-barakat": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/diwan_20170920_1200",
      "label": "الزيني بركات",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "al-tajalliyat": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20260516_20260516_1327",
      "label": "كتاب التجليات # جمال الغيطاني",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "manzil-al-aqnan": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lis01800",
      "label": "منزل الأقنان - السياب",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-ard-al-sharqawi": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/113706",
      "label": "الأرض المقدسة بين اليهودية والنصرانية والإسلام",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-husayn-thairan": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/Heliopolis1957_gmail_20180330_1617",
      "label": "عبد الرحمن الشرقاوي مسرحية الحسين ثائرا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "al-mutashael": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/moharram1000_gmail_20171107_1751",
      "label": "المتشائل لـ اميل حبيبي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "sudasiyyat-al-ayyam-al-sitta": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL39496914W",
      "label": "سداسية الأيام الستة وقصص أخرى",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.0
    }
  ],
  "bab-al-shams": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bas-2",
      "label": "باب الشمس (إلياس خوري) (a novel about ethnic cleansing of Palestine)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "mamlakat-al-ghuraba": [
    {
      "source": "صفحة كتب/ناشر",
      "url": "https://kotobon.com/search.php?authors_id=bkxUZjBCUFVaU3NwaFNOR2tvUmh3dz09&display_layout=s&p=&display_layout=b",
      "label": "مملكة الغرباء — إلياس خوري (صفحة المؤلف والكتاب)",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "aghani-mihyar-al-dimashqi": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/MihiarPoemStruct",
      "label": "بنية القصيدة في ديوان أغاني مهيار الدمشقي-آمال منصور",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "sharq-al-mutawassit": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20260327_20260327_0726",
      "label": "الآن هنا أو شرق المتوسط مرة أخرى # عبد الرحمن منيف",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "mudun-al-milh": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/02_20260327_202603",
      "label": "مدن الملح # عبد الرحمن منيف",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "al-thabit-wal-mutahawwil": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/thabit-wal-motahawil-adoniss",
      "label": "الثابت والمتحول - علي أحمد سعيد إسبر - أدونيس",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    }
  ],
  "brothers-karamazov": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/aliadnanzoom_4",
      "label": "فيودور دوستويفسكي - الأخوة كارامازوف (4 أجزاء)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/brotherskaramaz00dost",
      "label": "The brothers Karamazov",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL40753043W",
      "label": "Brothers Karamazov",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "great-expectations": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_S0-DFZ-515",
      "label": "Great Expectations",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL8721462W",
      "label": "Great Expectations",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Great_Expectations_%281890%29",
      "label": "Great Expectations (1890)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "anna-karenina": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/aliadnanzoom_1_201612",
      "label": "تولستوي - آنا كارنينا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "crime-and-punishment": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1262062",
      "label": "Book الجريمة والعقاب . الجزء الثالث عربي فرنسي [1262062] --- فيودور دوستويفسكي (مؤلف)_أسامة عبدالرحمن إبراهيم (ترجمة)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL43824112W",
      "label": "الجريمة والعقاب",
      "kind": "library",
      "languageKind": "arabic",
      "matchScore": 2.4
    }
  ],
  "war-and-peace": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1263379",
      "label": "Book الحرب والسلام [1263379] --- ليو تولستوي (مؤلف)_جان جيهينو (تقديم)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "the-trial": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily4127",
      "label": "رواية المحاكمة فرانز كافكا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/derprozess0000fran_n5l4",
      "label": "Der Prozess",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL33094027W",
      "label": "Der Prozess",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "a-tale-of-two-cities": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/active_201810",
      "label": "قصة مدينتين",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_W9-CVQ-913",
      "label": "A Tale of Two Cities",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL8193465W",
      "label": "A Tale of Two Cities",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/A_Tale_of_Two_Cities_%28Dickens%29",
      "label": "A Tale of Two Cities (Dickens)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "love-in-the-time-of-cholera": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily6089",
      "label": "الحب في زمن الكوليرا جابريل عارسيا ماركيز",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ElAmorEnLosTiemposDelColera",
      "label": "EL AMOR EN LOS TIEMPOS DEL COLERA",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL274518W",
      "label": "El amor en los tiempos del cólera",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "hunchback-of-notre-dame": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily4070",
      "label": "رواية أحدب نوتردام فيكتور هيجو",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/notredamedepari06unkngoog",
      "label": "Notre-Dame de Paris",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL15202030W",
      "label": "Notre Dame de Paris",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Notre-Dame_de_Paris_%28Hapgood%29",
      "label": "Notre-Dame de Paris (Hapgood)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "one-hundred-years-of-solitude": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily6112",
      "label": "مئة عام من العزلة غابرييل غارسيا ماركيز",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_P9-ELY-630",
      "label": "Cien Anos de Soledad",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL274505W",
      "label": "Cien años de soledad",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "les-miserables": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/Shando527",
      "label": "مسرحية البؤساء / فيكتور هوجو",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lccn_54005073",
      "label": "Les Miserables",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1063588W",
      "label": "Les Misérables",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Les_Mis%C3%A9rables",
      "label": "Les Misérables",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "the-metamorphosis": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/dieverwandlung0000fran",
      "label": "Die Verwandlung",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL498556W",
      "label": "Die Verwandlung",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "the-stranger": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20210125_20210125_1200",
      "label": "رواية الغريب تأليف ألبير كامو ترجمة سهيل أيوب",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1230613W",
      "label": "L’étranger",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/fichedelecturele0000albe",
      "label": "Fiche de lecture L'Etranger de Albert Camus (Analyse Littéraire de Référence)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "the-plague": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lapeste0000albe_u8h8",
      "label": "La Peste",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1230715W",
      "label": "La Peste",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "my-name-is-red": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1019598W",
      "label": "Benim Adım Kırmızı",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/nazywamsieczerwi0000pamu",
      "label": "Benim Adım Kırmızı",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.39
    }
  ],
  "the-old-man-and-the-sea": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/oldmansea0000erne_n4r6",
      "label": "the old man and the sea",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL63073W",
      "label": "The Old Man and the Sea",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "mrs-dalloway": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/Mrs.Dalloway",
      "label": "Mrs. Dalloway",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL39349W",
      "label": "Mrs. Dalloway",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Mrs._Dalloway",
      "label": "Mrs. Dalloway",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "to-the-lighthouse": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/in.ernet.dli.2015.176580",
      "label": "To The Lighthouse",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL39396W",
      "label": "To the Lighthouse",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/To_the_Lighthouse",
      "label": "To the Lighthouse",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "animal-farm": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ssssak_95_msn",
      "label": "مزرعة الحيوان",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/animalfarmfairys00orwe_0",
      "label": "Animal farm",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1168007W",
      "label": "Animal Farm",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "ward-no-6": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/6_20250803_202508",
      "label": "عنبر رقم 6 * أنطون تشيخوف",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "snow-pamuk": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/abeer_20151230",
      "label": "ثلج .أورهان باموق",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/dahamvila_gmail_Snow",
      "label": "Snow",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL16064734W",
      "label": "Snow",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "a-farewell-to-arms": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/farewelltoarms0000erne_c7c7",
      "label": "A Farewell to Arms",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL63072W",
      "label": "A Farewell to Arms",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/A_Farewell_to_Arms",
      "label": "A Farewell to Arms",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "unbearable-lightness-of-being": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily4189",
      "label": "رواية كائن لا تحتمل خفته ميلان كونديرا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL8972751W",
      "label": "Nesnesitelná lehkost bytí",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/linsostenibilele0000kund",
      "label": "Nesnesitelná lehkost bytí",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.39
    }
  ],
  "nineteen-eighty-four": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/houssam_2008_yahoo_1984",
      "label": "رواية 1984",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/oceanof-pdf.com-nineteen-eighty-four-george-orwell-1",
      "label": "Nineteen Eighty Four",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL46122558W",
      "label": "Nineteen Eighty-Four",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "antigone": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/antigone-de-jean-anouilh-niels-thorez-z-lib.organtigone",
      "label": "Antigone De Jean Anouilh ( Niels Thorez) (z Lib.org)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL15902218W",
      "label": "Antigone",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "a-dolls-house": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1292396",
      "label": "Book بيت الدمية [1292396] --- هنريك إبسن (مؤلف)_أسامة عبدالرحمن (ترجمة)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/etdukkehjem0000henr_c3k7",
      "label": "et dukkehjem",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL52429W",
      "label": "Et dukkehjem",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "an-enemy-of-the-people": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAskZad-1262002",
      "label": "Book مسرحية عدو الشعب [1262002] --- هنريك إبسن (مؤلف)_أسامة عبدالرحمن إبراهيم (ترجمة)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL52425W",
      "label": "En folkefiende",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/enfolkefiendesk01ibsegoog",
      "label": "En folkefiende Skuespil i fem akter: skuespil i fem akter",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "letter-from-an-unknown-woman": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL45993541W",
      "label": "Brief Einer Unbekannten",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "hamlet": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20261014_20261014_0410",
      "label": "هاملت # وليم شكسبير # ترجمة جبرا إبراهيم جبرا # المؤسسة العربية للدراسات والنشر .",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/hamlet0000will_w0y2",
      "label": "hamlet",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL9170454W",
      "label": "Hamlet",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Hamlet_%28Shakespeare%29",
      "label": "Hamlet (Shakespeare)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "the-ignorance-kundera": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily6512",
      "label": "الجهل ميلان كونديرا",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL9978404W",
      "label": "L'Ignorance",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/laignorancia0000kund",
      "label": "L'Ignorance",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.39
    }
  ],
  "oedipus-rex": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/Oedipus.Rex.Sophocles.trans.Watling",
      "label": "Oedipus Rex",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL15828280W",
      "label": "Sophocles' Oedipus Rex",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "endgame-beckett": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL15210975W",
      "label": "Fin de partie",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/findepartiesuivi0000samu",
      "label": "Fin De Partie Suivi De Acte Sans Parole",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "sorrows-of-young-werther": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL52556W",
      "label": "Die Leiden des jungen Werthers",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "macbeth": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_Y0-BYE-140",
      "label": "Macbeth",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL258902W",
      "label": "Macbeth",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Macbeth_%28Shakespeare%29",
      "label": "Macbeth (Shakespeare)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "waiting-for-godot": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/enattendantgodot0000samu_x5f9",
      "label": "en attendant godot",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL15164672W",
      "label": "En attendant Godot",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "king-lear": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20261012_20261012_2346",
      "label": "الملك لير # وليم شكسبير # ترجمة جلال إبراهيم # العالمية للكتب والنشر .",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/kinglear0000will_b3j8_2nded",
      "label": "king lear",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL259026W",
      "label": "King Lear",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/King_Lear_%28Shakespeare%29",
      "label": "King Lear (Shakespeare)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "life-of-galileo": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lebendesgalilei0000bert",
      "label": "Leben des Galilei.",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL3802686W",
      "label": "Leben des Galilei",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "the-republic": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/mohamed.hassan.mahdi.bkhit.jomhoria.mitalia.falsafat.platon.islam-minha",
      "label": "محمد حسن مهدي بخيت. الجمهورية المثالية في فلسفة أفلاطون و موقف الإسلام منها",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "thus-spoke-zarathustra": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20261028_20261028_1932",
      "label": "هكذا تكلم زرادشت",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/alsosprachzarath0000frie",
      "label": "Also Sprach Zarathustra",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL98130W",
      "label": "Also sprach Zarathustra",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "nicomachean-ethics": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ArestoTalis1",
      "label": "علم الاخلاق الى نيقوماخوس الجزء الثاني",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AristotlesNicomacheanEthics",
      "label": "Aristotles Nicomachean Ethics",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL8273964W",
      "label": "Nicomachean Ethics",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "mother-courage": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/muttercourageund0000bert",
      "label": "Mutter Courage Und Ihre Kinder",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL3802689W",
      "label": "Mutter Courage und ihre Kinder",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "poetics-aristotle": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20191222",
      "label": "فن الشعر أرسطو تحقيق عبد الرحمن بدوي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/G.BachelardThePoeticsOfSpace",
      "label": "G., Bachelard, The Poetics Of Space",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL13703833W",
      "label": "Poetics",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "the-miser": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/1951-.",
      "label": "مسرحية البخيل # موليير # ترجمة إلياس أبو شبكة # مكتبة صادر 1951 .",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lavare00braugoog",
      "label": "L'avare",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL15724689W",
      "label": "L' avare",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "world-as-will-and-representation": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bub_gb_tfOsreM1UnIC",
      "label": "Die Welt als Wille und Vorstellung",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1183657W",
      "label": "Die Welt als Wille und Vorstellung",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "tartuffe": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily6460",
      "label": "طرطوف ( ترتوف ) موليير",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL15144788W",
      "label": "Tartuffe",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/isbn_9781466285286",
      "label": "Tartuffe, or The Hypocrite",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Tartuffe_or_the_Hypocrite",
      "label": "Tartuffe or the Hypocrite",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "the-cherry-orchard": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAlexandrina-141057",
      "label": "141057 - بستان الكرز",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/twoplaysbytchekh00chekiala",
      "label": "Two plays by Tchekhof : the Seagull, the Cherry orchard",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL6091306W",
      "label": "Chekhov's The cherry orchard",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "the-symposium": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/AAlexandrina-107562",
      "label": "107562 - المأدبة - فلسفة الحب",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "beyond-good-and-evil": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily6626",
      "label": "ما وراء الخير والشر / فريديرك نيتشه",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL98174W",
      "label": "Jenseits von Gut und Böse",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/friedrich-nietzsche-jenseits-von-gut-und-bose",
      "label": "Friedrich Nietzsche Jenseits Von Gut Und Böse",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "existentialism-is-a-humanism": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily5560",
      "label": "الوجودية مذهب إنساني جان بول سارتر",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1161309W",
      "label": "L' existentialisme est un humanisme",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "west-eastern-divan": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL52659W",
      "label": "West-Östlicher Divan",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/weststlicherdiva34059gut",
      "label": "West-östlicher Divan: Ten Lyrics with Friulian Translation",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "faust": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/faust0000joha_b9t1",
      "label": "Faust",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL52456W",
      "label": "Faust",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Goethe%27s_Faust_%28Taylor%29",
      "label": "Goethe's Faust (Taylor)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "essays-and-aphorisms": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/aphorismenzurleb47406gut",
      "label": "Aphorismen zur Lebensweisheit",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1183449W",
      "label": "Aphorismen zur Lebensweisheit",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "meditations-on-first-philosophy": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1151517W",
      "label": "Meditationes de prima philosophia",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bub_gb_8E_Txzru5kcC",
      "label": "Renati des Cartes Meditationes de prima philosophia, in quibus Dei existentia, & animae humanae à corpore distinctio demonstrantur. His adju",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "twenty-love-poems": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/veintepoemasdeam0000pabl",
      "label": "Veinte Poemas De Amor Y Una Cancion Desesperada",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL979517W",
      "label": "Veinte poemas de amor y una canción desesperada",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "being-and-nothingness": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20261010_20261010_1555",
      "label": "الوجود والعدم ، بحث في الأنطولوجيا الظاهرتية ## جان بول سارتر # ترجمة عبد الرحمن بدوي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_S0-AOI-970",
      "label": "L'etre et le neant",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1161325W",
      "label": "L'être et le néant",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "canto-general": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily4221",
      "label": "النشيد الشامل بابلو نيرودا ترجمة صالح علماني - الكتب الأصلية الحائزة على جائزة نوبل",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/canto-general--0",
      "label": "Canto general",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL979921W",
      "label": "Canto general",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "gitanjali": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/gitanjalisongoff00tagouoft",
      "label": "Gitanjali (song offerings) : a collection of prose translations made by the author from the original Bengali",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL308575W",
      "label": "Gitanjali (song offerings)",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "the-divine-comedy": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/143AlighieriDivinaCommediaSi010",
      "label": "Divina Commedia",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL40710184W",
      "label": "Divina Commedia",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Divina_Commedia",
      "label": "Divina Commedia",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "la-vita-nuova": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lavitanuova00fratgoog",
      "label": "La vita nuova",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL44909242W",
      "label": "La vita nuova",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Vita_Nuova",
      "label": "Vita Nuova",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "discourse-on-the-method": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/discoursdelameth00desc_0",
      "label": "Discours de la méthode",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1151518W",
      "label": "Discours de la méthode",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "stray-birds": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/straybirds015459mbp",
      "label": "Stray Birds",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL28481153W",
      "label": "Stray Birds",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "reveries-of-a-solitary-walker": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL80739W",
      "label": "Les rêveries du promeneur solitaire",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bub_gb_s4-qCqQV3e4C",
      "label": "Collection complete des oeuvres de J.J. Rousseau, citoyen de Geneve. Tome premiere Tome vingtunieme. Contenant les 2 derniers livres des Con",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "the-flowers-of-evil": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/youcef04",
      "label": "أزهار الشر",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D9%85%D8%AC%D9%84%D8%A9_%D8%A7%D9%84%D8%B1%D8%B3%D8%A7%D9%84%D8%A9/%D8%A7%D9%84%D8%B9%D8%AF%D8%AF_516/%D9%85%D9%86_%D8%A3%D8%B2%D9%87%D8%A7%D8%B1_%D8%A7%D9%84%D8%B4%D8%B1",
      "label": "مجلة الرسالة/العدد 516/من أزهار الشر",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/isbn_9782893934501",
      "label": "Les Fleurs du Mal",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1158921W",
      "label": "Les fleurs du mal",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "a-moveable-feast": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/isbn_9781501160615",
      "label": "A Moveable Feast",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL63064W",
      "label": "A Moveable Feast",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "divan-e-shams": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20251001_20251001_0409",
      "label": "قصائد مختارة من ديوان شمس تبريزي نسخة أولى محمد السعيد جمال الدين",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "paris-spleen": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lespleendeparis0000char",
      "label": "Le Spleen De Paris",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1158943W",
      "label": "Le spleen de Paris",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "my-universities-gorky": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/in.ernet.dli.2015.201106",
      "label": "My Apprenticeship My Universities",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL38727493W",
      "label": "My Apprenticeship; My Universities (Maxim Gorky Collected Works, Volume 7)",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "my-childhood-gorky": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ywecui2bc823t6byhdcbwtfxcb12736tbd8e",
      "label": "باتمان في مرحلة الطفولة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/MyChildhood",
      "label": "My Childhood",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL288847W",
      "label": "My childhood [by] Maxim Gorky",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "the-world-of-yesterday": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/dieweltvongester0000na_v5r8",
      "label": "Die Welt Von Gestern",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL28433W",
      "label": "Die Welt von Gestern",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "masnavi": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20260622_20260622_0533",
      "label": "قصة آكلي ولد الفيل ، المثنوي المعنوي لجلال الدين الرومي # ترجمة إسعاد عبد الهادي قنديل",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL45595370W",
      "label": "مثنوی معنوی",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 2.4
    }
  ],
  "the-diary-of-a-young-girl": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL266178W",
      "label": "Het Achterhuis",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/anne-frank_202606",
      "label": "HET ACHTERHUIS — ANNE FRANK",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "the-confessions-rousseau": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/lesconfessions0000jean",
      "label": "LES CONFESSIONS",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL80592W",
      "label": "Les confessions",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/The_Encyclopedia_Americana_%281920%29/Confessions%2C_Les",
      "label": "The Encyclopedia Americana (1920)/Confessions, Les",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "living-to-tell-the-tale": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20260417_20260417_0417",
      "label": "عشت لأروي # غابرييل غارسيا ماركيز",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/vivirparacontarl0000gabr_j0i1",
      "label": "Vivir Para Contarla",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL274553W",
      "label": "Vivir para contarla",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "sentimental-education": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/iaunidentified0000unse_z2n8",
      "label": "L'education sentimentale",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL893802W",
      "label": "L'Éducation sentimentale",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "emma-austen": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/emma0000jane_q5k9",
      "label": "Emma",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL66513W",
      "label": "Emma",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Emma_%28Austen%29",
      "label": "Emma (Austen)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "i-confess-i-have-lived": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/confiesoqueheviv00neru",
      "label": "Confieso que he vivido",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL979578W",
      "label": "Confieso que he vivido",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "iliad": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20210208_20210208_2326",
      "label": "الإلياذة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    }
  ],
  "eugene-onegin": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/in.ernet.dli.2015.165902",
      "label": "Eugene Onegin A Novel In Verse",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL4120717W",
      "label": "Alexander Pushkin, Eugene Onegin",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "novelas-ejemplares": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/novelasejemplare0002migu",
      "label": "Novelas Ejemplares",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL273392W",
      "label": "Novelas ejemplares",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "istanbul-memories-and-the-city": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL26352658W",
      "label": "Resimli Istanbul Hatiralar ve Sehir",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 2.2
    }
  ],
  "madame-bovary": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_KO-073-904",
      "label": "Madame Bovary",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL893707W",
      "label": "Madame Bovary",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Madame_Bovary_%28Marx-Aveling_translation%29",
      "label": "Madame Bovary (Marx-Aveling translation)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "odyssey": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily4713_202610",
      "label": "الأوديسة هوميروس ترجمة امين سلامة",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    }
  ],
  "pride-and-prejudice": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_P9-CZO-190",
      "label": "Pride and Prejudice",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL66554W",
      "label": "Pride and Prejudice",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Pride_and_Prejudice_%281817%29",
      "label": "Pride and Prejudice (1817)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "don-quixote": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_Y0-EAN-621",
      "label": "Don Quijote De La Mancha",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL503666W",
      "label": "Don Quijote de la Mancha",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "captains-daughter": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/overalllibrary_gmail_20170306_1815",
      "label": "رواية ابنة الضابط",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/in.ernet.dli.2015.459769",
      "label": "The Captain’s Daughter And The Other Stories",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL10416779W",
      "label": "The Captain's daughter and other stories",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "no-longer-at-ease": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL891789W",
      "label": "No Longer at Ease",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "book-of-sand": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_S0-ATP-707",
      "label": "EL LIBRO DE ARENA",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL104863W",
      "label": "El Libro de Arena",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "things-fall-apart": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL891786W",
      "label": "Things Fall Apart",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/things-fall-apart-by-chinua-achebe-text_202511",
      "label": "Things Fall Apart By Chinua Achebe Text",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "portrait-artist-joyce": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily4149",
      "label": "رواية صورة الفنان في شبابه جيمس جويس",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_KV-544-005",
      "label": "a portrait of the artist as a young man",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL86343W",
      "label": "A Portrait of the Artist as a Young Man",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/A_Portrait_of_the_Artist_as_a_Young_Man",
      "label": "A Portrait of the Artist as a Young Man",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "ulysses-joyce": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily4165",
      "label": "رواية يوليسيس 1..جيمس جويس",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_S0-EDY-006",
      "label": "ulysses",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL86318W",
      "label": "Ulysses",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Wikisource",
      "url": "https://en.wikisource.org/wiki/Ulysses_%28Joyce%29",
      "label": "Ulysses (Joyce)",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "magic-mountain": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_KV-202-946",
      "label": "DEr Zauberberg",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL14866824W",
      "label": "Der Zauberberg",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "the-aleph": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/el-aleph_202401",
      "label": "El Aleph",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL110969W",
      "label": "El Aleph",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "siddhartha-hesse": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_S0-EKC-884",
      "label": "Siddhartha",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL872932W",
      "label": "Siddhartha",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "steppenwolf": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/dersteppenwolf0000herm",
      "label": "DER STEPPENWOLF",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL872773W",
      "label": "Der Steppenwolf",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "beloved-morrison": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/elshandawily4181",
      "label": "رواية محبوبة توني موريسون",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/isbn_0833522019",
      "label": "Beloved",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL50548W",
      "label": "Beloved",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "death-in-venice": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/dertodinvenedig0000thom_b7b5",
      "label": "Der Tod in Venedig",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL16246083W",
      "label": "Der Tod in Venedig",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "critique-pure-reason": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20260603_20260603_0344",
      "label": "نقد العقل المحض # إيمانويل كانط",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_S0-BIK-860",
      "label": "Kritik Der Reinen Vernunft",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL99844W",
      "label": "Kritik der reinen Vernunft",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "song-of-solomon-morrison": [
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL50564W",
      "label": "Song of Solomon",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/isbn_394497848",
      "label": "Song of Solomon",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.39
    }
  ],
  "second-sex": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/ledeuxiemesexe00beau",
      "label": "Le deuxième sexe",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL767941W",
      "label": "Le Deuxième Sexe",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "groundwork-metaphysics-morals": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20261011_20261011_0648",
      "label": "تأسيس ميتافيزيقا الأخلاق ## إيمانويل كانط # ترجمة وتحقيق عبد الغفار مكاوي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/grundlegungzurm00kantgoog",
      "label": "Grundlegung zur Metaphysik der Sitten",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL99843W",
      "label": "Grundlegung zur Metaphysik der Sitten",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "temple-golden-pavilion": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/templeofgolden00mish",
      "label": "The temple of the golden pavilion",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1845261W",
      "label": "The Temple of the Golden Pavilion",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "ghazals-hafez-selection": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/isbn_9789645959775",
      "label": "Divan of Hafez",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL8710754W",
      "label": "The Divan of Hafez Pocket Edition",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "divan-hafez": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/BBib-Alex-01296",
      "label": "ديوان_حافظ_الشيرازي_01296_حافظ_الشيرازي",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20240303_20240303_2106",
      "label": "دیوان حافظ شیرازی",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ],
  "confessions-mask": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/khatabaya2007_yahoo_20170905_1403",
      "label": "اعترافات قناع رواية لـ يوكيو ميشيما",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 1.0
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/confessionsofmas00mish_0",
      "label": "Confessions of a Mask",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL1845165W",
      "label": "Confessions of a Mask",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "treatise-algebra-khayyam": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/higheralgebraseq00hall",
      "label": "Higher algebra : a sequel to elementary algebra for schools",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 1.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL998018W",
      "label": "The algebra of Omar Khayyam",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 1.0
    }
  ],
  "memoirs-dutiful-daughter": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/bwb_S0-BWP-420",
      "label": "Memoires d'une Jeune Fille rangee",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL260382W",
      "label": "Mémoires d'une jeune fille rangée",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    }
  ],
  "rubaiyat-khayyam": [
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/20250410_20250410_1736",
      "label": "رباعيات الخيام",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.4
    },
    {
      "source": "ويكي مصدر",
      "url": "https://ar.wikisource.org/wiki/%D8%B1%D8%A8%D8%A7%D8%B9%D9%8A%D8%A7%D8%AA_%D8%A7%D9%84%D8%AE%D9%8A%D8%A7%D9%85_%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9_%D8%A7%D9%84%D8%B5%D8%A7%D9%81%D9%8A_%D8%A7%D9%84%D9%86%D8%AC%D9%81%D9%8A%29",
      "label": "رباعيات الخيام (ترجمة الصافي النجفي)",
      "kind": "full",
      "languageKind": "arabic",
      "matchScore": 3.0
    },
    {
      "source": "Open Library",
      "url": "https://openlibrary.org/works/OL46499746W",
      "label": "رباعیات خیام",
      "kind": "library",
      "languageKind": "original",
      "matchScore": 3.4
    },
    {
      "source": "أرشيف الإنترنت",
      "url": "https://archive.org/details/rubaiyat-khayyam-final",
      "label": "رباعیات خیام — تصحیح کوروش شاملو",
      "kind": "full",
      "languageKind": "original",
      "matchScore": 3.0
    }
  ]
};
  [window.LibraryArabicAuthors || [], window.LibraryWorldAuthors || []].forEach(function (list) {
    list.forEach(function (a) { if (portraits[a.id]) Object.assign(a, portraits[a.id]); });
  });
  [window.LibraryArabicWorks || [], window.LibraryWorldWorks || []].forEach(function (list) {
    list.forEach(function (w) { w.externalLinks = externalLinks[w.id] || []; });
  });
  window.LibraryPortraits = portraits;
  window.LibraryExternalLinks = externalLinks;
})(window);
