/* المكتبة الأدبية — بيانات زر تحميل PDF والغلاف الفعلي والناشر
 * window.PDF_PROXY_BASE_URL: عنوان Cloudflare Worker بعد نشره.
 * اتركه فارغًا قبل النشر؛ عند تعيينه يمر التحميل عبره ويبدأ فورًا داخل الموقع.
 */
window.PDF_PROXY_BASE_URL = 'https://literary-pdf-proxy.osamafwz.workers.dev';

(function (window) {
  'use strict';
  var downloads = {
  "bayn-al-qasrayn": {
    "pdfUrl": "https://archive.org/download/naguib-mahfouz-bayn-al-qasrayn/%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%81%D9%88%D8%B8%20%D8%A8%D9%8A%D9%86%20%D8%A7%D9%84%D9%82%D8%B5%D8%B1%D9%8A%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "مكتبة مصر",
    "coverSrc": "https://braichposters.com/cdn/shop/files/IMG_9625_1024x1024.jpg?v=1701944999",
    "sizeLabel": "11.8 MB"
  },
  "awlad-haratina": {
    "pdfUrl": "https://archive.org/download/123boukrika44_maktoob_20140110_1517/%D8%A3%D9%88%D9%84%D8%A7%D8%AF%20%D8%AD%D8%A7%D8%B1%D8%AA%D9%86%D8%A7_text.pdf",
    "languageKind": "arabic",
    "publisher": "Heinemann Educ",
    "coverSrc": "https://archive.org/services/img/123boukrika44_maktoob_20140110_1517",
    "sizeLabel": "11.4 MB"
  },
  "al-liss-wal-kilab": {
    "pdfUrl": "https://archive.org/download/al-liss-wal-kilab-naguib-mahfouz-pdf/%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%81%D9%88%D8%B8%20%D8%A7%D9%84%D9%84%D8%B5%20%D9%88%D8%A7%D9%84%D9%83%D9%84%D8%A7%D8%A8_text.pdf",
    "languageKind": "arabic",
    "publisher": "Egyptian Book Center",
    "coverSrc": "https://media.icn.com/media/storage/uploads/all/686ba0eb761f6.webp",
    "sizeLabel": "2.5 MB"
  },
  "asda-al-sira-al-dhatiyya": {
    "pdfUrl": "https://archive.org/download/draymanahmed1985_gmail_20160830_2213/%D8%A3%D8%B5%D8%AF%D8%A7%D8%A1%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9%20-%20%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%81%D9%88%D8%B8_text.pdf",
    "languageKind": "arabic",
    "publisher": "The American University in Cairo Press",
    "coverSrc": "https://archive.org/services/img/draymanahmed1985_gmail_20160830_2213",
    "sizeLabel": "7.0 MB"
  },
  "al-ayyam": {
    "pdfUrl": "https://archive.org/download/elshandawily14033/%D8%A7%D9%84%D8%A3%D9%8A%D8%A7%D9%85%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B7%D9%87%20%D8%AD%D8%B3%D9%8A%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Maʻārif",
    "coverSrc": "https://archive.org/services/img/elshandawily14033",
    "sizeLabel": "7.4 MB"
  },
  "fi-al-shir-al-jahili": {
    "pdfUrl": "https://archive.org/download/20260826_20260826_1745/%D9%81%D9%8A%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%20%D8%A7%D9%84%D8%AC%D8%A7%D9%87%D9%84%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "الدار المصرية اللبنانية",
    "coverSrc": "https://archive.org/services/img/20260826_20260826_1745",
    "sizeLabel": "12.8 MB"
  },
  "dua-al-karawan": {
    "pdfUrl": "https://archive.org/download/elshandawily14013/%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A7%D9%84%D9%83%D8%B1%D9%88%D8%A7%D9%86%20-%20%D8%B7%D9%87%20%D8%AD%D8%B3%D9%8A%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار المعارف",
    "coverSrc": "https://archive.org/services/img/elshandawily14013",
    "sizeLabel": "3.3 MB"
  },
  "diwan-al-mutanabbi": {
    "pdfUrl": "https://archive.org/download/A1987030/%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%A7%D9%84%D9%85%D8%AA%D9%86%D8%A8%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "al-Maṭbʻah al-ʻIlmīyah li-Yūsuf Ibr[ā]hīm Sādir",
    "coverSrc": "https://archive.org/services/img/A1987030",
    "sizeLabel": "15.0 MB"
  },
  "al-sayfiyyat": {
    "pdfUrl": "https://archive.org/download/dewanmotnbi/motnbi9_text.pdf",
    "languageKind": "arabic",
    "publisher": "Muʼassasat Jāʼizat ʻAbd al-ʻAzīz Saʻūd al-Bābaṭīn lil-Ibdāʻ al-Shiʻrī",
    "coverSrc": "https://archive.org/services/img/dewanmotnbi",
    "sizeLabel": "12.4 MB"
  },
  "muqaddimat-ibn-khaldun": {
    "pdfUrl": "https://archive.org/download/20191115_20191115_1451/%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D9%86%D9%88%D8%B1%20-%20%D9%85%D9%82%D8%AF%D9%85%D8%A9%20%D8%A7%D8%A8%D9%86%20%D8%AE%D9%84%D8%AF%D9%88%D9%86%20%D8%AA_%20%D8%A7%D9%84%D8%AF%D8%B1%D9%88%D9%8A%D8%B4.pdf",
    "languageKind": "arabic",
    "publisher": "دار يعرب",
    "coverSrc": "https://archive.org/services/img/20191115_20191115_1451",
    "sizeLabel": "12.1 MB"
  },
  "al-tarif-bi-ibn-khaldun": {
    "pdfUrl": "https://archive.org/download/1951_20210313/%D8%A7%D9%84%D8%AA%D8%B9%D8%B1%D9%8A%D9%81%20%D8%A8%D8%A7%D8%A8%D9%86%20%D8%AE%D9%84%D8%AF%D9%88%D9%86%20%D9%88%D8%B1%D8%AD%D9%84%D8%AA%D9%87%20%D8%BA%D8%B1%D8%A8%D8%A7%20%D9%88%D8%B4%D8%B1%D9%82%D8%A7%20-%20%D9%84%D8%AC%D9%86%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A3%D9%84%D9%8A%D9%81%20%D9%88%D8%A7%D9%84%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D9%88%D8%A7%D9%84%D9%86%D8%B4%D8%B1%201951_text.pdf",
    "languageKind": "arabic",
    "publisher": "الهيئة العامة لقصور الثقافة",
    "coverSrc": "https://egybookstore.com/cdn/shop/files/altaaryf-babn-khldon-orhlth-ghrba-oshrka-aabd-alrhmn-bn-khldon-alasdarat-alkdym-oalnadr-mtgr-ktb-msr-almktb-alflsfy-9587912_1200x.jpg?v=1788278348",
    "sizeLabel": "13.1 MB"
  },
  "ahl-al-kahf": {
    "pdfUrl": "https://archive.org/download/elshandawily13326/%D8%A3%D9%87%D9%84%20%D8%A7%D9%84%D9%83%D9%87%D9%81%20-%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85.pdf",
    "languageKind": "arabic",
    "publisher": "al-Hayʼah al-Miṣrīyah al-ʻĀmmah lil-Kitāb",
    "coverSrc": "https://archive.org/services/img/elshandawily13326",
    "sizeLabel": "2.7 MB"
  },
  "shahrazad": {
    "pdfUrl": "https://archive.org/download/elshandawily13342/%D8%B4%D9%87%D8%B1%D8%B2%D8%A7%D8%AF%20-%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85_text.pdf",
    "languageKind": "arabic",
    "publisher": "Maktabat al-Ādāb",
    "coverSrc": "https://archive.org/services/img/elshandawily13342",
    "sizeLabel": "2.3 MB"
  },
  "awdat-al-ruh": {
    "pdfUrl": "https://archive.org/download/elshandawily13347/%D8%B9%D9%88%D8%AF%D8%A9%20%D8%A7%D9%84%D8%B1%D9%88%D8%AD%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85%20-%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Kitāb al-Lubnānī",
    "coverSrc": "https://archive.org/services/img/elshandawily13347",
    "sizeLabel": "11.6 MB"
  },
  "yawmiyyat-naib-fi-al-aryaf": {
    "pdfUrl": "https://archive.org/download/elshandawily13365/%D9%8A%D9%88%D9%85%D9%8A%D8%A7%D8%AA%20%D9%86%D8%A7%D8%A6%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A3%D8%B1%D9%8A%D8%A7%D9%81%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20-%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85.pdf",
    "languageKind": "arabic",
    "publisher": "Maktabat Miṣr",
    "coverSrc": "https://archive.org/services/img/elshandawily13365",
    "sizeLabel": "3.6 MB"
  },
  "al-bayan-wal-tabyin": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-145959/145959%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%20%D9%88%D8%A7%D9%84%D8%AA%D8%A8%D9%8A%D9%8A%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار الكتب العلمية",
    "coverSrc": "https://a5dr.com/wiki/wp-content/uploads/2020/01/3f35e23c-d83a-4c14-82a6-f8147291c70a.jpg",
    "sizeLabel": "15.6 MB"
  },
  "al-bukhala": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-027926/027926%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%A8%D8%AE%D9%84%D8%A7%D8%A1_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار صادر",
    "coverSrc": "https://adamstoresy.sooqnaa.com/_next/image?url=https%3A%2F%2Fcdn.sooqnaa.com%2Fproducts%2F78296935-32c7-4699-9e06-85e94c54ed0b%2Fimages%2F20260908195045_CiH2cLKA.jpg&w=828&q=75",
    "sizeLabel": "5.8 MB"
  },
  "al-shawqiyyat": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-153055/153055%20-%20%D8%A7%D9%84%D8%B4%D9%88%D9%82%D9%8A%D8%A7%D8%AA_text.pdf",
    "languageKind": "arabic",
    "publisher": "المكتبة التجارية الكبرى",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-153055",
    "sizeLabel": "4.8 MB"
  },
  "masra-kilubatra": {
    "pdfUrl": "https://archive.org/download/5104pdf/5104%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%82%D8%B1%D8%A7%20%D8%A7%D9%88%D9%86%D9%84%D8%A7%D9%8A%D9%86%20%20%20%20pdf%20%20%20%D9%85%D8%B5%D8%B1%D8%B9%20%D9%83%D9%84%D9%8A%D9%88%D8%A8%D8%A7%D8%AA%D8%B1%D8%A7%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%B4%D9%88%D9%82%D9%8A%20%D8%A8%D9%83_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/5104pdf",
    "sizeLabel": "6.7 MB"
  },
  "majnun-layla": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-212236/212236%20-%20%D9%85%D8%AC%D9%86%D9%88%D9%86%20%D9%84%D9%8A%D9%84%D9%89_text.pdf",
    "languageKind": "arabic",
    "publisher": "شركة فن الطباعة",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-212236",
    "sizeLabel": "4.6 MB"
  },
  "abqariyyat-muhammad": {
    "pdfUrl": "https://archive.org/download/20260320_20260320_0200/%D8%B9%D8%A8%D9%82%D8%B1%D9%8A%D8%A9%20%D9%85%D8%AD%D9%85%D8%AF%28%D8%B5%29%20%23%20%D8%B9%D8%A8%D8%A7%D8%B3%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%AF_text.pdf",
    "languageKind": "arabic",
    "publisher": "Maṭbaʻat Dār al-Taʼlīf",
    "coverSrc": "https://archive.org/services/img/20260320_20260320_0200",
    "sizeLabel": "2.2 MB"
  },
  "sara-aqqad": {
    "pdfUrl": "https://archive.org/download/AAskZad-1258789/Book%20%D8%B3%D8%A7%D8%B1%D8%A9%20%5B1258789%5D%20---%20%D8%B9%D8%A8%D8%A7%D8%B3%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%AF%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "Nawfal",
    "coverSrc": "https://cdn.samawy.com/book/1017784/display/9609cb91b7af4613a1e98075ab0a7668.jpg",
    "sizeLabel": "1.1 MB"
  },
  "luzum-ma-la-yalzam": {
    "pdfUrl": "https://archive.org/download/1-2_20231101/%D8%A7%D9%84%D9%84%D8%B2%D9%88%D9%85%D9%8A%D8%A7%D8%AA%20%D8%A3%D9%88%20%D9%84%D8%B2%D9%88%D9%85%20%D9%85%D8%A7%20%D9%84%D8%A7%20%D9%8A%D9%84%D8%B2%D9%85%20%D9%84%D8%A3%D8%A8%D9%8A%20%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D8%A1%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D9%8A1-2_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/1-2_20231101",
    "sizeLabel": "17.8 MB"
  },
  "risalat-al-ghufran": {
    "pdfUrl": "https://archive.org/download/kollhaga-risalat-al-ghufran/risalat-al-ghufran.pdf",
    "languageKind": "arabic",
    "publisher": "دار الكتب العلمية",
    "coverSrc": "https://cdn.salla.sa/wNpNy/nFO3HXKF0tInhI6PXKJbYUBF95OR53Qml8uAJlZF.jpg",
    "sizeLabel": "522 KB"
  },
  "jidariyya": {
    "pdfUrl": "https://archive.org/download/20261010_20261010_0437/%D8%AC%D8%AF%D8%A7%D8%B1%D9%8A%D8%A9%20%23%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%AF%D8%B1%D9%88%D9%8A%D8%B4_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Balad",
    "coverSrc": "https://archive.org/services/img/20261010_20261010_0437",
    "sizeLabel": "1.2 MB"
  },
  "fi-hadrat-al-ghiyab": {
    "pdfUrl": "https://archive.org/download/20210716_20210716_2152/%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%AF%D8%B1%D9%88%D9%8A%D8%B4%20%D9%81%D9%8A%20%D8%AD%D8%B6%D8%B1%D8%A9%20%D8%A7%D9%84%D8%BA%D9%8A%D8%A7%D8%A8.pdf",
    "languageKind": "arabic",
    "publisher": "الأهلية للنشر والتوزيع",
    "coverSrc": "https://www.neelwafurat.com/images/lb/abookstore/covers/normal/259/259784.jpg",
    "sizeLabel": "1.7 MB"
  },
  "al-nabi": {
    "pdfUrl": "https://archive.org/download/AAskZad-1295481/Book%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%5B1295481%5D%20---%20%D8%AC%D8%A8%D8%B1%D8%A7%D9%86%20%D8%AE%D9%84%D9%8A%D9%84%20%D8%AC%D8%A8%D8%B1%D8%A7%D9%86%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A3%D9%86%D8%B7%D9%88%D9%86%D9%8A%D9%88%D8%B3%20%D8%A8%D8%B4%D9%8A%D8%B1%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "Kitābunā lil-Nashr",
    "coverSrc": "https://cdn.samawy.com/book/1008320/display/55fa678bbabc419b9c0dc8c57b29218f.jpg",
    "sizeLabel": "1.7 MB"
  },
  "al-ajniha-al-mutakassira": {
    "pdfUrl": "https://archive.org/download/20190717_20190717_2112/%D8%A7%D9%84%D8%A3%D8%AC%D9%86%D8%AD%D8%A9_%D8%A7%D9%84%D9%85%D8%AA%D9%83%D8%B3%D8%B1%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "https://www.hindawi.org/",
    "coverSrc": "https://archive.org/services/img/20190717_20190717_2112",
    "sizeLabel": "11.7 MB"
  },
  "al-haram": {
    "pdfUrl": "https://bookleaks.com/files/fhrst2/0703.pdf",
    "languageKind": "arabic",
    "publisher": "مؤسسة هنداوي",
    "coverSrc": "https://covers.openlibrary.org/b/id/9326017-L.jpg?default=false"
  },
  "al-farafir": {
    "pdfUrl": "https://archive.org/download/20261124_20261124_0949/%D8%A7%D9%84%D9%81%D8%B1%D8%A7%D9%81%D9%8A%D8%B1.pdf",
    "languageKind": "arabic",
    "publisher": "Nahḍah Miṣr",
    "coverSrc": "https://archive.org/services/img/20261124_20261124_0949",
    "sizeLabel": "21.6 MB"
  },
  "mawsim-al-hijra-ila-al-shamal": {
    "pdfUrl": "https://archive.org/download/elshandawily3372/%D9%85%D9%88%D8%B3%D9%85%20%D8%A7%D9%84%D9%87%D8%AC%D8%B1%D8%A9%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%B4%D9%85%D8%A7%D9%84%20-%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%20%D8%B5%D8%A7%D9%84%D8%AD_text.pdf",
    "languageKind": "arabic",
    "publisher": "Būrṣat al-Kutub",
    "coverSrc": "https://archive.org/services/img/elshandawily3372",
    "sizeLabel": "3.7 MB"
  },
  "urs-al-zayn": {
    "pdfUrl": "https://archive.org/download/ar108roman25/%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%20%D8%B5%D8%A7%D9%84%D8%AD-%D8%B9%D8%B1%D8%B3%20%D8%A7%D9%84%D8%B2%D9%8A%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "Noor Publishing",
    "coverSrc": "https://archive.org/services/img/ar108roman25",
    "sizeLabel": "3.0 MB"
  },
  "rijal-fi-al-shams": {
    "pdfUrl": "https://archive.org/download/elshandawily14383/%D8%B1%D8%AC%D8%A7%D9%84%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B4%D9%85%D8%B3%20%20%D8%AA%D8%A3%D9%84%D9%8A%D9%81%20%D8%BA%D8%B3%D8%A7%D9%86%20%D9%83%D9%86%D9%81%D8%A7%D9%86%D9%8A.pdf",
    "languageKind": "arabic",
    "publisher": "Mifraś, hotsaʾah le-or",
    "coverSrc": "https://media.s-bol.com/18jm3mmWzNP3/nrRM517/550x786.jpg",
    "sizeLabel": "421 KB"
  },
  "al-bab": {
    "pdfUrl": "https://archive.org/download/elshandawily14367/%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%20%20%D8%AA%D8%A3%D9%84%D9%8A%D9%81%20%D8%BA%D8%B3%D8%A7%D9%86%20%D9%83%D9%86%D9%81%D8%A7%D9%86%D9%8A.pdf",
    "languageKind": "arabic",
    "publisher": "Lulu.com",
    "coverSrc": "https://archive.org/services/img/elshandawily14367",
    "sizeLabel": "232 KB"
  },
  "qalat-li-al-samra": {
    "pdfUrl": "https://archive.org/download/AAskZad-1152358/Book%20%D9%82%D8%A7%D9%84%D8%AA%20%D9%84%D9%8A%20%D8%A7%D9%84%D8%B3%D9%85%D8%B1%D8%A7%D8%A1%20%5B1152358%5D%20---%20%D9%86%D8%B2%D8%A7%D8%B1%20%D9%82%D8%A8%D8%A7%D9%86%D9%8A%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "نوفل",
    "coverSrc": "https://www.kotobzone.com/wp-content/uploads/2026/10/qalat-li-al-samraa-naufal-9789953268903-324x486.webp",
    "sizeLabel": "3.8 MB"
  },
  "qissati-ma-al-shir": {
    "pdfUrl": "https://archive.org/download/20220829_20220829/%D9%86%D8%B2%D8%A7%D8%B1%20%D9%82%D8%A8%D8%A7%D9%86%D9%8A%20-%20%D9%82%D8%B5%D8%AA%D9%8A%20%D9%85%D8%B9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%2C%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9%20%D9%84%D9%86%D8%B2%D8%A7%D8%B1%20%D9%82%D8%A8%D8%A7%D9%86%D9%8A_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/20220829_20220829",
    "sizeLabel": "8.5 MB"
  },
  "diwan-hafez-ibrahim": {
    "pdfUrl": "https://archive.org/download/lis_diw1604/lis_diw1604_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/lis_diw1604",
    "sizeLabel": "16.4 MB"
  },
  "layali-satih": {
    "pdfUrl": "https://archive.org/download/booka026/booka026.pdf",
    "languageKind": "arabic",
    "publisher": "Al-Dār al-Qawmīyah lil-Ṭibāʻah wa-al-Nashr",
    "coverSrc": "https://archive.org/services/img/booka026",
    "sizeLabel": "5.7 MB"
  },
  "haflat-samar-5-huzayran": {
    "publisher": "دار الآداب",
    "coverSrc": "https://daraladab.net/static/uploads/adca57c0dd953b54d314cbe15c89980a.jpg"
  },
  "al-malik-huwa-al-malik": {
    "pdfUrl": "https://archive.org/download/elshandawily13820/%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%87%D9%88%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20-%20%D8%B3%D8%B9%D8%AF%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%86%D9%88%D8%B3.pdf",
    "languageKind": "arabic",
    "publisher": "دار الآداب",
    "coverSrc": "https://maktabetalarab.com/cdn/shop/products/33637_600x.jpg?v=1685292224",
    "sizeLabel": "321 KB"
  },
  "tuqus-al-isharat-wal-tahawwulat": {
    "pdfUrl": "https://archive.org/download/20251014_20251014_1311/%D8%B7%D9%82%D9%88%D8%B3%20%D8%A7%D9%84%D8%A5%D8%B4%D8%A7%D8%B1%D8%A7%D8%AA%20%D9%88%D8%A7%D9%84%D8%AA%D8%AD%D9%88%D9%84%D8%A7%D8%AA.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/20251014_20251014_1311",
    "sizeLabel": "5.2 MB"
  },
  "al-nas-fi-biladi": {
    "pdfUrl": "https://archive.org/download/2020250505/%D8%B5%D9%84%D8%A7%D8%AD%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B5%D8%A8%D9%88%D8%B1%20%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF%20%D8%A7%D9%84%D8%A3%D9%88%D9%84.pdf",
    "languageKind": "arabic",
    "publisher": "دار الشروق",
    "coverSrc": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1405090407i/13411053.jpg",
    "sizeLabel": "2.1 MB"
  },
  "masat-al-hallaj": {
    "pdfUrl": "https://archive.org/download/ArabTheater00006/Arab-Theater-00006.pdf",
    "languageKind": "arabic",
    "publisher": "al-Hayʼah al-Miṣrīyah al-ʻĀmmah lil-Kitāb",
    "coverSrc": "https://archive.org/services/img/ArabTheater00006",
    "sizeLabel": "1.5 MB"
  },
  "qindil-umm-hashim": {
    "pdfUrl": "https://archive.org/download/20250827_20250827_1132/%D9%82%D9%86%D8%AF%D9%8A%D9%84%20%D8%A3%D9%85%20%D9%87%D8%A7%D8%B4%D9%85_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/20250827_20250827_1132",
    "sizeLabel": "2.6 MB"
  },
  "khalliha-ala-allah": {
    "pdfUrl": "https://archive.org/download/dodylonging_gmail_20161205/%D9%8A%D8%AD%D9%8A%D9%89%20%D8%AD%D9%82%D9%89%20%20%D8%AE%D9%84%D9%8A%D9%87%D8%A7%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/dodylonging_gmail_20161205",
    "sizeLabel": "7.1 MB"
  },
  "wahy-al-qalam": {
    "pdfUrl": "https://archive.org/download/muhamadaboras05_gmail/%D9%88%D8%AD%D9%8A%20%D8%A7%D9%84%D9%82%D9%84%D9%85%20-%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%A3%D9%88%D9%84_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Minhāj lil-Nashr wa-al-Tawzīʻ",
    "coverSrc": "https://archive.org/services/img/muhamadaboras05_gmail",
    "sizeLabel": "30.2 MB"
  },
  "tarikh-adab-al-arab": {
    "pdfUrl": "https://archive.org/download/1_20240522_20240522_2115/%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE%20%D8%A7%D9%93%D8%AF%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%20-%20%D8%AC2_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/1_20240522_20240522_2115",
    "sizeLabel": "10.4 MB"
  },
  "al-nazarat": {
    "pdfUrl": "https://archive.org/download/20240224_20240224_1843/%D8%A7%D9%84%D9%86%D8%B8%D8%B1%D8%A7%D8%AA%20-%20%D9%85%D8%B5%D8%B7%D9%81%D9%89%20%D9%84%D8%B7%D9%81%D9%8A%20%D8%A7%D9%84%D9%85%D9%86%D9%81%D9%84%D9%88%D8%B7%D9%8A%20-%20%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D9%83%D9%84%20%D8%A7%D9%84%D9%83%D8%AA%D8%A8.pdf",
    "languageKind": "arabic",
    "publisher": "Iqraʼ",
    "coverSrc": "https://archive.org/services/img/20240224_20240224_1843",
    "sizeLabel": "11.9 MB"
  },
  "al-abarat": {
    "pdfUrl": "https://archive.org/download/20240224_20240224_1901/%D8%A7%D9%84%D8%B9%D8%A8%D8%B1%D8%A7%D8%AA%20-%20%D9%85%D8%B5%D8%B7%D9%81%D9%89%20%D9%84%D8%B7%D9%81%D9%8A%20%D8%A7%D9%84%D9%85%D9%86%D9%81%D9%84%D9%88%D8%B7%D9%8A%20-%20%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D9%83%D9%84%20%D8%A7%D9%84%D9%83%D8%AA%D8%A8.pdf",
    "languageKind": "arabic",
    "publisher": "Dānishgāh-i Arāk",
    "coverSrc": "https://archive.org/services/img/20240224_20240224_1901",
    "sizeLabel": "1.7 MB"
  },
  "thulathiyyat-gharnata": {
    "pdfUrl": "https://archive.org/download/2001-thlathiatGranada-ashor/2001-thlathiatGranada-ashor.pdf",
    "languageKind": "arabic",
    "publisher": "دار الشروق",
    "coverSrc": "https://archive.org/services/img/2001-thlathiatGranada-ashor",
    "sizeLabel": "19.5 MB"
  },
  "athqal-min-radwa": {
    "pdfUrl": "https://archive.org/download/maktabah2000_gmail_20160906_0344/%D8%A3%D8%AB%D9%82%D9%84%20%D9%85%D9%86%20%D8%B1%D8%B6%D9%88%D9%89%20%D8%B3%D9%8A%D8%B1%D8%A9%20%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9%20%D9%84%D9%80%20%D8%B1%D8%B6%D9%88%D9%89%20%D8%B9%D8%A7%D8%B4%D9%88%D8%B1.pdf",
    "languageKind": "arabic",
    "publisher": "dar al shorouk",
    "coverSrc": "https://archive.org/services/img/maktabah2000_gmail_20160906_0344",
    "sizeLabel": "5.2 MB"
  },
  "al-buka-bayna-yaday-zarqa": {
    "pdfUrl": "https://archive.org/download/arabic05009/arabic05009_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/arabic05009",
    "sizeLabel": "2.3 MB"
  },
  "awraq-al-ghurfa-8": {
    "pdfUrl": "https://archive.org/download/arabic05009/arabic05009_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/arabic05009",
    "sizeLabel": "2.3 MB"
  },
  "tajdid-al-fikr-al-arabi": {
    "pdfUrl": "https://archive.org/download/elshandawily13856/%D8%AA%D8%AC%D8%AF%D9%8A%D8%AF%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%20-%20%D8%B2%D9%83%D9%8A%20%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%85%D9%88%D8%AF_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dar al-Shourooq",
    "coverSrc": "https://archive.org/services/img/elshandawily13856",
    "sizeLabel": "10.0 MB"
  },
  "qissat-nafs": {
    "pdfUrl": "https://archive.org/download/elshandawily13868/%D9%82%D8%B5%D8%A9%20%D9%86%D9%81%D8%B3%20-%20%D8%B2%D9%83%D9%8A%20%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%85%D9%88%D8%AF_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/elshandawily13868",
    "sizeLabel": "6.7 MB"
  },
  "dhat": {
    "pdfUrl": "https://archive.org/download/elshandawily13911/%D8%B0%D8%A7%D8%AA%20-%20%D8%B5%D9%86%D8%B9%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85.pdf",
    "languageKind": "arabic",
    "publisher": "Qudsīyah",
    "coverSrc": "https://archive.org/services/img/elshandawily13911",
    "sizeLabel": "6.0 MB"
  },
  "yawmiyyat-al-wahat": {
    "pdfUrl": "https://downloads.hindawi.org/books/94207318.pdf",
    "languageKind": "arabic",
    "publisher": "دار الثقافة الجديدة",
    "coverSrc": "https://diwanegypt.com/wp-content/uploads/2025/09/9789772211999.jpg"
  },
  "al-safina": {
    "pdfUrl": "https://archive.org/download/elshandawily13126/%D8%A7%D9%84%D8%B3%D9%81%D9%8A%D9%86%D8%A9%20-%20%D8%AC%D8%A8%D8%B1%D8%A7%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%AC%D8%A8%D8%B1%D8%A7_text.pdf",
    "languageKind": "arabic",
    "publisher": "muʾssasat al-balāgh",
    "coverSrc": "https://archive.org/services/img/elshandawily13126",
    "sizeLabel": "6.8 MB"
  },
  "al-bir-al-ula": {
    "pdfUrl": "https://archive.org/download/colour_4design_hotmail_20150103_1835/%D8%A7%D9%84%D8%A8%D8%A6%D8%B1%20%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89%20%D8%AC%D8%A8%D8%B1%D8%A7%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%AC%D8%A8%D8%B1%D8%A7.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/colour_4design_hotmail_20150103_1835",
    "sizeLabel": "3.1 MB"
  },
  "al-bab-al-maftuh": {
    "pdfUrl": "https://archive.org/download/elshandawily3241/%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%20%D8%A7%D9%84%D9%85%D9%81%D8%AA%D9%88%D8%AD%20-%20%D9%84%D8%B7%D9%8A%D9%81%D8%A9%20%D8%A7%D9%84%D8%B2%D9%8A%D8%A7%D8%AA_text.pdf",
    "languageKind": "arabic",
    "publisher": "Muʼassasat al-Shaykh Muḥammad ibn Ṣāliḥ al-ʻUthaymīn al-Khayrīyah",
    "coverSrc": "https://archive.org/services/img/elshandawily3241",
    "sizeLabel": "6.9 MB"
  },
  "hamlat-taftish": {
    "pdfUrl": "https://archive.org/download/hmlit-taftish/hmlit-taftish_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/hmlit-taftish",
    "sizeLabel": "5.8 MB"
  },
  "khalati-safiyya-wal-dayr": {
    "pdfUrl": "https://archive.org/download/20260501_20260501_0059/%D8%A8%D9%87%D8%A7%D8%A1%20%D8%B7%D8%A7%D9%87%D8%B1%20-%20%D8%AE%D8%A7%D9%84%D8%AA%D9%8A%20%D8%B5%D9%81%D9%8A%D8%A9%20%D9%88%D8%A7%D9%84%D8%AF%D9%8A%D8%B1.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/20260501_20260501_0059",
    "sizeLabel": "3.6 MB"
  },
  "wahat-al-ghurub": {
    "pdfUrl": "https://archive.org/download/saharelsaman11161_gmail_201710/%D9%88%D8%A7%D8%AD%D8%A9%20%D8%A7%D9%84%D8%BA%D8%B1%D9%88%D8%A8%20_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Ādāb lil-Nashr wa-al-Tawzīʻ",
    "coverSrc": "https://archive.org/services/img/saharelsaman11161_gmail_201710",
    "sizeLabel": "7.1 MB"
  },
  "fi-baytina-rajul": {
    "pdfUrl": "https://archive.org/download/20210102_20210102_2359/%D8%A7%D8%AD%D8%B3%D8%A7%D9%86%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%82%D8%AF%D9%88%D8%B3%20%D9%81%D9%8A%20%D8%A8%D9%8A%D8%AA%D9%86%D8%A7%20%D8%B1%D8%AC%D9%84_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/20210102_20210102_2359",
    "sizeLabel": "11.5 MB"
  },
  "la-anam": {
    "pdfUrl": "https://archive.org/download/noor-book.com_20250208/Noor-Book.com%20%20%D9%84%D8%A7%20%D8%A3%D9%86%D8%A7%D9%85.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/noor-book.com_20250208",
    "sizeLabel": "35.3 MB"
  },
  "mawsuat-al-yahud-wal-yahudiyya": {
    "pdfUrl": "https://archive.org/download/21251-foulabook.com/%D9%85%D9%88%D8%B3%D9%88%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D9%87%D9%88%D8%AF%20%D9%88%D8%A7%D9%84%D9%8A%D9%87%D9%88%D8%AF%D9%8A%D8%A9%20%D9%88%D8%A7%D9%84%D8%B5%D9%87%D9%8A%D9%88%D9%86%D9%8A%D8%A9%20-%20%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF%20%D8%A7%D9%84%D8%A3%D9%88%D9%84%20-%20%D8%A7%D9%84%D8%A5%D8%B7%D8%A7%D8%B1%20%D8%A7%D9%84%D9%86%D8%B8%D8%B1%D9%8A_69626_Foulabook.com__text.pdf",
    "languageKind": "arabic",
    "publisher": "Bayt al-ʻArab lil-Tawthīq al-ʻAṣrī",
    "coverSrc": "https://archive.org/services/img/21251-foulabook.com",
    "sizeLabel": "32.4 MB"
  },
  "rihlati-al-fikriyya": {
    "pdfUrl": "https://archive.org/download/Re7laty.alfekriah.almeseery/books-sea.com_re7laty.alfekriah.almeseery.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Shurūq",
    "coverSrc": "https://archive.org/services/img/Re7laty.alfekriah.almeseery",
    "sizeLabel": "20.8 MB"
  },
  "hurriyyat-al-fikr": {
    "pdfUrl": "https://archive.org/download/opiniontt_yahoo/%D8%AD%D8%B1%D9%8A%D8%A9%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D9%88%D8%A3%D8%A8%D8%B7%D8%A7%D9%84%D9%87%D8%A7%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE-%D8%B3%D9%84%D8%A7%D9%85%D8%A9%20%D9%85%D9%88%D8%B3%D9%89_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/opiniontt_yahoo",
    "sizeLabel": "4.3 MB"
  },
  "tarbiyat-salama-moussa": {
    "pdfUrl": "https://archive.org/download/AAskZad-1239286/Book%20%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9%20%D8%B3%D9%84%D8%A7%D9%85%D8%A9%20%D9%85%D9%88%D8%B3%D9%89%20%5B1239286%5D%20---%20%D8%B3%D9%84%D8%A7%D9%85%D8%A9%20%D9%85%D9%88%D8%B3%D9%89%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Kātib al-Miṣrī",
    "coverSrc": "https://covers.vitalbook.com/vbid/08093KTAB/width/320",
    "sizeLabel": "14.8 MB"
  },
  "bahithat-al-badiya": {
    "pdfUrl": "https://archive.org/download/njp.32101073507111/njp.32101073507111.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://foxbookstores.com/wp-content/uploads/2026/07/%D8%A8%D8%A7%D8%AD%D8%AB%D8%A9-%D8%A7%D9%84%D8%A8%D8%A7%D8%AF%D9%8A%D8%A9-300x407.jpg",
    "sizeLabel": "3.2 MB"
  },
  "zulumat-wa-ashia": {
    "pdfUrl": "https://archive.org/download/elshandawily12891/%D8%B8%D9%84%D9%85%D8%A7%D8%AA%20%D9%88%D8%A3%D8%B4%D8%B9%D8%A9%20%20%20%20-%20%D9%85%D9%8A%20%D8%B2%D9%8A%D8%A7%D8%AF%D8%A9.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/elshandawily12891",
    "sizeLabel": "5.2 MB"
  },
  "wakalat-atiyya": {
    "pdfUrl": "https://archive.org/download/elshandawily13667/%D9%88%D9%83%D8%A7%D9%84%D8%A9%20%D8%B9%D8%B7%D9%8A%D8%A9%20.%20-%20%D8%AE%D9%8A%D8%B1%D9%8A%20%D8%B4%D9%84%D8%A8%D9%8A_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/elshandawily13667",
    "sizeLabel": "11.8 MB"
  },
  "al-watad": {
    "pdfUrl": "https://archive.org/download/elshandawily13644/%D8%A7%D9%84%D9%88%D8%AA%D8%AF%20-%20%D8%AE%D9%8A%D8%B1%D9%8A%20%D8%B4%D9%84%D8%A8%D9%8A.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Fikr",
    "coverSrc": "https://archive.org/services/img/elshandawily13644",
    "sizeLabel": "2.4 MB"
  },
  "hawla-al-alam-fi-200-yawm": {
    "pdfUrl": "https://archive.org/download/ra7lat005/%D8%AD%D9%88%D9%84%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%20%D9%81%D9%8A%20200%20%D9%8A%D9%88%D9%85%20-%20%D8%A3%D9%86%D9%8A%D8%B3%20%D9%85%D9%86%D8%B5%D9%88%D8%B1%20.pdf",
    "languageKind": "arabic",
    "publisher": "دار الشروق",
    "coverSrc": "https://archive.org/services/img/ra7lat005",
    "sizeLabel": "10.0 MB"
  },
  "fi-salun-al-aqqad": {
    "pdfUrl": "https://archive.org/download/20210617_20210617_1526/%D9%81%D9%8A%20%D8%B5%D8%A7%D9%84%D9%88%D9%86%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%AF%20%D9%83%D8%A7%D9%86%D8%AA%20%D9%84%D9%86%D8%A7%20%D8%A3%D9%8A%D8%A7%D9%85%E2%99%A6_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/20210617_20210617_1526",
    "sizeLabel": "27.2 MB"
  },
  "muallaqat-imru-al-qays": {
    "pdfUrl": "https://archive.org/download/QAHMAD_L_YAHOO_201702/%D9%85%D8%B9%D9%84%D9%82%D8%A9%20%D8%A7%D9%85%D8%B1%D8%A6%20%D8%A7%D9%84%D9%82%D9%8A%D8%B3%20%D8%A8%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%85%D8%B9%D9%8A%20%E2%88%9A.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/QAHMAD_L_YAHOO_201702",
    "sizeLabel": "512 KB"
  },
  "diwan-imru-al-qays": {
    "pdfUrl": "https://archive.org/download/3426pdf_202001/3426%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%82%D8%B1%D8%A7%20%D8%A7%D9%88%D9%86%D9%84%D8%A7%D9%8A%D9%86%20%20%20%20pdf%20%20%20%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%A7%D9%85%D8%B1%D8%A6%20%D8%A7%D9%84%D9%82%D9%8A%D8%B3%20-%20%D8%AA%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A3%D8%A8%D9%88%20%D8%A7%D9%84%D9%81%D8%B6%D9%84%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20-%20%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B1%D9%81.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/3426pdf_202001",
    "sizeLabel": "9.6 MB"
  },
  "kalila-wa-dimna": {
    "pdfUrl": "https://archive.org/download/AAskZad-1158416/Book%20%D9%83%D9%84%D9%8A%D9%84%D8%A9%20%D9%88%D8%AF%D9%85%D9%86%D8%A9%20%5B1158416%5D%20---%20%D8%AF%D9%8A%D8%A8%D9%8A%D8%A7%20-%20%D9%81%D9%8A%D9%84%D8%B3%D9%88%D9%81%20%D9%87%D9%86%D8%AF%D9%8A%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A7%D8%A8%D9%86%20%D8%A7%D9%84%D9%85%D9%82%D9%81%D8%B9%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "دار الكرمة",
    "coverSrc": "https://assets.asfar.io/uploads/2026/12/kalila-and-dimna-ibn-al-muqaffa.jpg",
    "sizeLabel": "30.5 MB"
  },
  "al-adab-al-kabir": {
    "pdfUrl": "https://archive.org/download/AAskZad-1263357/Book%20%D8%A7%D9%84%D8%A3%D8%AF%D8%A8%20%D8%A7%D9%84%D9%83%D8%A8%D9%8A%D8%B1%20%D9%88%D8%A7%D9%84%D8%A3%D8%AF%D8%A8%20%D8%A7%D9%84%D8%B5%D8%BA%D9%8A%D8%B1%20%5B1263357%5D%20---%20%D8%A7%D8%A8%D9%86%20%D8%A7%D9%84%D9%85%D9%82%D9%81%D8%B9%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A3%D8%AD%D9%85%D8%AF%20%D8%B2%D9%83%D9%8A%20%28%D8%AA%D8%AD%D9%82%D9%8A%D9%82%29.pdf",
    "languageKind": "arabic",
    "publisher": "ʻĀlam al-Kutub al-Ḥadīth",
    "coverSrc": "https://cdn.salla.sa/YvENm/EikVzUgK68djSnajO2BMXwO4zSAD0ZzsaidvIYAf.jpg",
    "sizeLabel": "1.3 MB"
  },
  "diwan-abu-tammam": {
    "pdfUrl": "https://ar.wikisource.org/api/rest_v1/page/pdf/%D8%AF%D9%8A%D9%88%D8%A7%D9%86_%D8%A3%D8%A8%D9%8A_%D8%AA%D9%85%D8%A7%D9%85",
    "languageKind": "arabic",
    "publisher": "دار صادر",
    "coverSrc": "https://cdn.salla.sa/qxKOd/812331d7-ae77-4c82-892d-c6ba610070f5-1000x1000-PIBZUTNzQiPueBnWonmpYUM1k2Lkd4uHrDKuMstH.jpg"
  },
  "al-hamasa": {
    "pdfUrl": "https://archive.org/download/1-1955_202107/%D9%8A%20%D8%A7%D9%84%D9%85%D8%A8%D9%87%D8%AC%20%D9%81%D9%8A%20%D8%AA%D9%81%D8%B3%D9%8A%D8%B1%20%D8%A7%D8%B3%D9%85%D8%A7%D8%A1%20%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1%20%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%A7%D9%84%D8%AD%D9%85%D8%A7%D8%B3%D8%A9%20-%20%D9%85%D8%B7%D8%A8%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AA%D8%B1%D9%82%D9%8A%20-%201929_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار ابن الجوزي",
    "coverSrc": "https://cdn.salla.sa/YvENm/xjPceXlTVlbrYsHA9t6fNiD1Vw7szfkpdGXeLyLf.jpg",
    "sizeLabel": "2.9 MB"
  },
  "al-imta-wal-muanasa": {
    "pdfUrl": "https://archive.org/download/20200809_20200809_1950/%D8%A7%D9%84%D8%A5%D9%85%D8%AA%D8%A7%D8%B9%20%D9%88%D8%A7%D9%84%D9%85%D8%A4%D8%A7%D9%86%D8%B3%D8%A9_text.pdf",
    "languageKind": "arabic",
    "publisher": "Kunūz al-Maʻrifah",
    "coverSrc": "https://archive.org/services/img/20200809_20200809_1950",
    "sizeLabel": "21.6 MB"
  },
  "al-muqabasat": {
    "pdfUrl": "https://archive.org/download/AAskZad-1154608/Book%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%A8%D8%B3%D8%A7%D8%AA%20%5B1154608%5D%20---%20%D8%A3%D8%A8%D9%88%20%D8%AD%D9%8A%D8%A7%D9%86%20%D8%A7%D9%84%D8%AA%D9%88%D8%AD%D9%8A%D8%AF%D9%8A%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D8%B3%D9%86%D8%AF%D9%88%D8%A8%D9%8A%20%28%D8%AA%D8%AD%D9%82%D9%8A%D9%82%29.pdf",
    "languageKind": "arabic",
    "publisher": "آفاق",
    "coverSrc": "https://almasriahbookstores.com/cdn/shop/products/207038468_500x.jpg?v=1749738368",
    "sizeLabel": "8.6 MB"
  },
  "ihya-ulum-al-din": {
    "pdfUrl": "https://archive.org/download/phptop_gmail/%D8%A5%D8%AD%D9%8A%D8%A7%D8%A1%20%D8%B9%D9%84%D9%88%D9%85%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "دار المعرفة",
    "coverSrc": "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1696975615i/162933310.jpg",
    "sizeLabel": "17.5 MB"
  },
  "al-munqidh-min-al-dalal": {
    "pdfUrl": "https://archive.org/download/almon9id_mina_dalal/%D8%A7%D9%84%D9%85%D9%86%D9%82%D8%B0%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B6%D9%84%D8%A7%D9%84.pdf",
    "languageKind": "arabic",
    "publisher": "دار المنهاج",
    "coverSrc": "https://cdn.salla.sa/YrBKl/8ffef7b3-27b9-4d7f-8edb-038029906380-674x1000-4V1Qz84GMGkh4WnsEMgfZVTAnQyj5mVaAc2sm1sB.png",
    "sizeLabel": "331 KB"
  },
  "fasl-al-maqal": {
    "pdfUrl": "https://archive.org/download/fasl_lma9al_fima_bayna_chari3a/%D9%81%D8%B5%D9%84%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D9%84%20%D9%88%D8%AA%D9%82%D8%B1%D9%8A%D8%B1%20%D9%85%D8%A7%D8%A8%D9%8A%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D8%B9%D8%A9%20%D9%88%D8%A7%D9%84%D8%AD%D9%83%D9%85%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%A5%D8%AA%D8%B5%D8%A7%D9%84_text.pdf",
    "languageKind": "arabic",
    "publisher": "E.J. Brill",
    "coverSrc": "https://archive.org/services/img/fasl_lma9al_fima_bayna_chari3a",
    "sizeLabel": "2.6 MB"
  },
  "tahafut-al-tahafut": {
    "pdfUrl": "https://archive.org/download/20200920_20200920_1327/%D8%AA%D9%87%D8%A7%D9%81%D8%AA%20%D8%A7%D9%84%D8%AA%D9%87%D8%A7%D9%81%D8%AA.pdf",
    "languageKind": "arabic",
    "publisher": "Independently published",
    "coverSrc": "https://archive.org/services/img/20200920_20200920_1327",
    "sizeLabel": "4.7 MB"
  },
  "takhlis-al-ibriz": {
    "pdfUrl": "https://archive.org/download/adelbelkheiri_gmail_20130901_1356/%D8%AA%D8%AE%D9%84%D9%8A%D8%B5%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D9%8A%D8%B2%20%D9%81%D9%8A%20%D8%AA%D9%84%D8%AE%D9%8A%D8%B5%20%D8%A8%D8%A7%D8%B1%D9%8A%D8%B2.pdf",
    "languageKind": "arabic",
    "publisher": "Muṣṭafá al-Bābī al-Ḥalabī wa-Alwāduh",
    "coverSrc": "https://archive.org/services/img/adelbelkheiri_gmail_20130901_1356",
    "sizeLabel": "1.2 MB"
  },
  "al-murshid-al-amin": {
    "pdfUrl": "https://archive.org/download/elshandawily13832/%D8%A7%D9%84%D9%85%D8%B1%D8%B4%D8%AF%20%D8%A7%D9%84%D8%A7%D9%85%D9%8A%D9%86%20%D9%84%D9%84%D8%A8%D9%86%D8%A7%D8%AA%20%D9%88%20%D8%A7%D9%84%D8%A8%D9%86%D9%8A%D9%86%20-%20%D8%B1%D9%81%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B7%D9%87%D8%B7%D8%A7%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/elshandawily13832",
    "sizeLabel": "11.1 MB"
  },
  "zaynab-haykal": {
    "pdfUrl": "https://archive.org/download/AAskZad-1252808/Book%20%D8%B2%D9%8A%D9%86%D8%A8%20%5B1252808%5D%20---%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%87%D9%8A%D9%83%D9%84%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Hādī lil-Ṭibāʻah wa-al-Nashr wa-al-Tawzīʻ",
    "coverSrc": "https://cdn.samawy.com/book/1035292/display/4fd1f400a78a46a99e9c177daa076642.jpg",
    "sizeLabel": "41.7 MB"
  },
  "hayat-muhammad": {
    "pdfUrl": "https://archive.org/download/AAskZad-1238408/Book%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D9%85%D8%AD%D9%85%D8%AF%20%5B1238408%5D%20---%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%87%D9%8A%D9%83%D9%84%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "Muʼassasat al-Intishār al-ʻArabī",
    "coverSrc": "https://cdn.salla.sa/vjgna/8ig79wjARODCoDQ5m8tgvjuIWDJCXNizIWD5ENsa.jpg",
    "sizeLabel": "49.9 MB"
  },
  "unshudat-al-matar": {
    "pdfUrl": "https://ar.wikisource.org/api/rest_v1/page/pdf/%D8%A3%D9%86%D8%B4%D9%88%D8%AF%D8%A9_%D8%A7%D9%84%D9%85%D8%B7%D8%B1",
    "languageKind": "arabic",
    "coverSrc": "https://www.neelwafurat.com/images/eg/abookstore/covers/normal/298/298361.jpg"
  },
  "manzil-al-aqnan": {
    "pdfUrl": "https://archive.org/download/lis01800/lis01800_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/lis01800",
    "sizeLabel": "1.0 MB"
  },
  "ashiqat-al-layl": {
    "pdfUrl": "https://archive.org/download/the-nights-lover/The%20Nights%20Lover_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/the-nights-lover",
    "sizeLabel": "3.7 MB"
  },
  "qadaya-al-shir-al-muasir": {
    "pdfUrl": "https://archive.org/download/elshandawily12804/%D9%82%D8%B6%D8%A7%D9%8A%D8%A7%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%20%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B5%D8%B1%20-%20%D9%86%D8%A7%D8%B2%D9%83%20%D8%A7%D9%84%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%A9_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/elshandawily12804",
    "sizeLabel": "5.3 MB"
  },
  "al-ard-al-sharqawi": {
    "pdfUrl": "https://archive.org/download/elshandawily793/%20%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B1%D8%B6-%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D8%A7%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "al-Ṭayyib ʻAwaḍ ʻAbd al-Ḥalīm",
    "coverSrc": "https://archive.org/services/img/elshandawily793",
    "sizeLabel": "4.7 MB"
  },
  "al-husayn-thairan": {
    "pdfUrl": "https://archive.org/download/Heliopolis1957_gmail_20180330_1617/%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D8%A7%D9%88%D9%8A%20%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%20%D8%AB%D8%A7%D8%A6%D8%B1%D8%A7.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/Heliopolis1957_gmail_20180330_1617",
    "sizeLabel": "3.5 MB"
  },
  "al-zayni-barakat": {
    "pdfUrl": "https://archive.org/download/diwan_20170920_1200/%D8%A7%D9%84%D8%B2%D9%8A%D9%86%D9%8A%20%D8%A8%D8%B1%D9%83%D8%A7%D8%AA_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Badawī lil-Nashr wa-al-Tawzīʻ",
    "coverSrc": "https://archive.org/services/img/diwan_20170920_1200",
    "sizeLabel": "8.8 MB"
  },
  "al-tajalliyat": {
    "pdfUrl": "https://archive.org/download/20260516_20260516_1327/%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%AA%D8%AC%D9%84%D9%8A%D8%A7%D8%AA%20%23%20%D8%AC%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%BA%D9%8A%D8%B7%D8%A7%D9%86%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Islam International Publications Limited",
    "coverSrc": "https://archive.org/services/img/20260516_20260516_1327",
    "sizeLabel": "5.5 MB"
  },
  "al-mutashael": {
    "pdfUrl": "https://archive.org/download/moharram1000_gmail_20171107_1751/%D8%A7%D9%84%D9%85%D8%AA%D8%B4%D8%A7%D8%A6%D9%84%20%D9%84%D9%80%20%D8%A7%D9%85%D9%8A%D9%84%20%D8%AD%D8%A8%D9%8A%D8%A8%D9%8A.pdf",
    "languageKind": "arabic",
    "publisher": "Nashr-i Nūn",
    "coverSrc": "https://archive.org/services/img/moharram1000_gmail_20171107_1751",
    "sizeLabel": "4.9 MB"
  },
  "sudasiyyat-al-ayyam-al-sitta": {
    "pdfUrl": "https://foulabook.com/storage/book/92713.Foulabook.com.2018-02-23.1519399420.pdf",
    "languageKind": "arabic",
    "publisher": "دار الجليل للطباعة والنشر"
  },
  "mudun-al-milh": {
    "pdfUrl": "https://archive.org/download/02_20260327_202603/%D9%85%D8%AF%D9%86%20%D8%A7%D9%84%D9%85%D9%84%D8%AD%2002%20%D8%A7%D9%84%D8%A7%D8%AE%D8%AF%D9%88%D8%AF%20%23%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D9%85%D9%86%D9%8A%D9%81_text.pdf",
    "languageKind": "arabic",
    "publisher": "Al-Muʼassasah al-ʻArabīyah lil-Dirāsāt wa-al-Nashr",
    "coverSrc": "https://archive.org/services/img/02_20260327_202603",
    "sizeLabel": "15.3 MB"
  },
  "sharq-al-mutawassit": {
    "pdfUrl": "https://archive.org/download/20260327_20260327_0920/%D8%B4%D8%B1%D9%82%20%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%B3%D8%B7%20%23%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D9%85%D9%86%D9%8A%D9%81.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Janūb",
    "coverSrc": "https://cdn.salla.sa/vpgda/25cb1f62-8c6d-4637-9b0e-4895782495ab-772.32502011263x1000-rlrVgqASz1u3toQHzz6U5CSJGWn9V9zm05Oinoor.jpg",
    "sizeLabel": "3.2 MB"
  },
  "bab-al-shams": {
    "pdfUrl": "https://archive.org/download/bas-2/Bas-2.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/bas-2",
    "sizeLabel": "7.9 MB"
  },
  "mamlakat-al-ghuraba": {
    "pdfUrl": "https://archive.org/download/Eng-books/Khoury%2C%20Elias%20-%20Kingdom%20of%20Strangers%2C%20The%20%28Arkansas%2C%201996%29.pdf",
    "languageKind": "english",
    "publisher": "دار الآداب",
    "sizeLabel": "1.3 MB",
    "coverSrc": "https://binyanbooks.com/cdn/shop/files/8758.jpg?v=1776165776&width=400"
  },
  "aghani-mihyar-al-dimashqi": {
    "pdfUrl": "https://archive.org/download/1_20251008_202510/%D8%A7%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D9%8A%D8%A9%201.pdf",
    "languageKind": "arabic",
    "sizeLabel": "5.5 MB",
    "publisher": "دار العودة",
    "coverSrc": "https://cdn.salla.sa/BbYxn/RdAdFqHwfigdbr9NfqNC2e2J1T8NuscawCobg7Fb.jpg"
  },
  "al-thabit-wal-mutahawwil": {
    "pdfUrl": "https://archive.org/download/thabit-wal-motahawil-adoniss/%D8%A7%D9%84%D8%AB%D8%A7%D8%A8%D8%AA%20%D9%88%D8%A7%D9%84%D9%85%D8%AA%D8%AD%D9%88%D9%84%20-%20%D8%A3%D8%AF%D9%88%D9%86%D9%8A%D8%B3%20-%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%204_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Bidāyah Nāshirūn wa-Muwazziʻūn",
    "coverSrc": "https://archive.org/services/img/thabit-wal-motahawil-adoniss",
    "sizeLabel": "9.0 MB"
  },
  "crime-and-punishment": {
    "pdfUrl": "https://archive.org/download/AAskZad-1251936/Book%20%D8%A7%D9%84%D8%AC%D8%B1%D9%8A%D9%85%D8%A9%20%D9%88%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%A8%20%5B1251936%5D%20---%20%D9%81%D9%8A%D8%AF%D9%88%D8%B1%20%D8%AF%D9%88%D8%B3%D8%AA%D9%88%D9%8A%D9%81%D8%B3%D9%83%D9%8A%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D9%86%D8%B3%D9%8A%D9%85%20%D9%88%D8%A7%D9%83%D9%8A%D9%85%20%D9%8A%D8%A7%D8%B2%D8%AC%D9%89%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29_%D9%85%D9%85%D8%AF%D9%88%D8%AD%20%D8%A3%D8%A8%D9%88%20%D8%A7%D9%84%D9%88%D9%8A%20%28%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "Fernando Pereira",
    "coverSrc": "https://www.neelwafurat.com/images/lb/abookstore/covers/normal/285/285159.jpg",
    "sizeLabel": "4.1 MB"
  },
  "brothers-karamazov": {
    "pdfUrl": "https://archive.org/download/The_Brothers_Karamazov/%D8%A7%D9%84%D8%A5%D8%AE%D9%88%D8%A9%20%D9%83%D8%A7%D8%B1%D8%A7%D9%85%D8%A7%D8%B2%D9%88%D9%81%20-%20%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "Brooking International",
    "coverSrc": "https://archive.org/services/img/The_Brothers_Karamazov",
    "sizeLabel": "8.6 MB"
  },
  "war-and-peace": {
    "pdfUrl": "https://archive.org/download/p7q09810/p7q09810_text.pdf",
    "languageKind": "arabic",
    "publisher": "Rosebud Publishing",
    "coverSrc": "https://f.nooncdn.com/p/pzsku/ZF14B8A1405E6C3B1AA98Z/45/_/1778387883/8f611326-efaa-461b-afac-515c7f516e42.jpg?width=800",
    "sizeLabel": "37.7 MB"
  },
  "anna-karenina": {
    "pdfUrl": "https://archive.org/download/123boukrika44_maktoob_20140110_1505/%D8%A2%D9%86%D8%A7%20%D9%83%D8%A7%D8%B1%D9%86%D9%8A%D9%86%D8%A7%20-%20%D8%AA%D9%88%D9%84%D8%B3%D8%AA%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Editores mexicanos unidos",
    "coverSrc": "https://archive.org/services/img/123boukrika44_maktoob_20140110_1505",
    "sizeLabel": "16.4 MB"
  },
  "great-expectations": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Great_Expectations_%281890%29",
    "languageKind": "original",
    "publisher": "Macmillan Collector's Library",
    "coverSrc": "https://covers.openlibrary.org/b/id/13322313-L.jpg?default=false"
  },
  "a-tale-of-two-cities": {
    "pdfUrl": "https://archive.org/download/active_201810/%D9%82%D8%B5%D8%A9%20%D9%85%D8%AF%D9%8A%D9%86%D8%AA%D9%8A%D9%86%20-%20%D8%AA%D8%B4%D8%A7%D8%B1%D9%84%D8%B2%20%D8%AF%D9%8A%D9%83%D9%86%D8%B2.pdf",
    "languageKind": "arabic",
    "publisher": "E.P. Dutton & co., inc.",
    "coverSrc": "https://archive.org/services/img/active_201810",
    "sizeLabel": "8.1 MB"
  },
  "les-miserables": {
    "pdfUrl": "https://archive.org/download/AAskZad-1237880/Book%20%D8%A7%D9%84%D8%A8%D8%A4%D8%B3%D8%A7%D8%A1%20%5B1237880%5D%20---%20%D9%81%D9%8A%D9%83%D8%AA%D9%88%D8%B1%20%D9%87%D9%88%D8%AC%D9%88%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%B3%D8%A7%D9%85%D9%8A%20%D8%A7%D9%84%D8%AF%D8%B1%D9%88%D8%A8%D9%8A%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "Zhong yang bian yi chu ban she",
    "coverSrc": "https://binyanbooks.com/cdn/shop/products/lbws-ktb-ldb-llmy-fyktwr-hwjw-881896.jpg?v=1764277867",
    "sizeLabel": "6.6 MB"
  },
  "hunchback-of-notre-dame": {
    "pdfUrl": "https://archive.org/download/elshandawily4070/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A3%D8%AD%D8%AF%D8%A8%20%D9%86%D9%88%D8%AA%D8%B1%D8%AF%D8%A7%D9%85%20-%20%D9%81%D9%8A%D9%83%D8%AA%D9%88%D8%B1%20%D9%87%D9%8A%D8%AC%D9%88_text.pdf",
    "languageKind": "arabic",
    "publisher": "Printed by R. Coulouma for the members of the Limited Editions Club",
    "coverSrc": "https://archive.org/services/img/elshandawily4070",
    "sizeLabel": "13.1 MB"
  },
  "one-hundred-years-of-solitude": {
    "pdfUrl": "https://archive.org/download/elshandawily6112/%D9%85%D8%A6%D8%A9%20%D8%B9%D8%A7%D9%85%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B9%D8%B2%D9%84%D8%A9%20-%20%D8%BA%D8%A7%D8%A8%D8%B1%D9%8A%D9%8A%D9%84%20%D8%BA%D8%A7%D8%B1%D8%B3%D9%8A%D8%A7%20%D9%85%D8%A7%D8%B1%D9%83%D9%8A%D8%B2.pdf",
    "languageKind": "arabic",
    "publisher": "Penguin Random House",
    "coverSrc": "https://archive.org/services/img/elshandawily6112",
    "sizeLabel": "8.0 MB"
  },
  "love-in-the-time-of-cholera": {
    "pdfUrl": "https://archive.org/download/elshandawily6089/%D8%A7%D9%84%D8%AD%D8%A8%20%D9%81%D9%8A%20%D8%B2%D9%85%D9%86%20%D8%A7%D9%84%D9%83%D9%88%D9%84%D9%8A%D8%B1%D8%A7%20-%20%D8%AC%D8%A7%D8%A8%D8%B1%D9%8A%D9%84%20%D8%B9%D8%A7%D8%B1%D8%B3%D9%8A%D8%A7%20%D9%85%D8%A7%D8%B1%D9%83%D9%8A%D8%B2_text.pdf",
    "languageKind": "arabic",
    "publisher": "Knopf",
    "coverSrc": "https://archive.org/services/img/elshandawily6089",
    "sizeLabel": "8.6 MB"
  },
  "the-metamorphosis": {
    "pdfUrl": "https://archive.org/download/chakrounfakher_yahoo_Pdf_201610/%D8%A7%D9%84%D9%85%D8%B3%D8%AE%20%D9%84%D9%83%D8%A7%D9%81%D9%83%D8%A7.pdf.pdf",
    "languageKind": "arabic",
    "publisher": "Floating Press, The",
    "coverSrc": "https://archive.org/services/img/chakrounfakher_yahoo_Pdf_201610",
    "sizeLabel": "3.1 MB"
  },
  "the-trial": {
    "pdfUrl": "https://archive.org/download/elshandawily4127/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%83%D9%85%D8%A9%20-%20%D9%81%D8%B1%D8%A7%D9%86%D8%B2%20%D9%83%D8%A7%D9%81%D9%83%D8%A7_text.pdf",
    "languageKind": "arabic",
    "publisher": "F. Pustet",
    "coverSrc": "https://archive.org/services/img/elshandawily4127",
    "sizeLabel": "19.4 MB"
  },
  "the-stranger": {
    "pdfUrl": "https://archive.org/download/20210125_20210125_1200/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%BA%D8%B1%D9%8A%D8%A8%20-%20%D8%A3%D9%84%D8%A8%D9%8A%D8%B1%20%D9%83%D8%A7%D9%85%D9%88%20_text.pdf",
    "languageKind": "arabic",
    "publisher": "Fackelverlag",
    "coverSrc": "https://archive.org/services/img/20210125_20210125_1200",
    "sizeLabel": "16.6 MB"
  },
  "the-plague": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-202061/202061%20-%20%D8%A7%D9%84%D8%B7%D8%A7%D8%B9%D9%88%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "المؤسسة المصرية العامة للتاليف و الترجمة و الطباعة و النشر",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-202061",
    "sizeLabel": "7.6 MB"
  },
  "nineteen-eighty-four": {
    "pdfUrl": "https://archive.org/download/houssam_2008_yahoo_1984/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%201984.pdf",
    "languageKind": "arabic",
    "publisher": "Editorium, The",
    "coverSrc": "https://archive.org/services/img/houssam_2008_yahoo_1984",
    "sizeLabel": "6.0 MB"
  },
  "animal-farm": {
    "pdfUrl": "https://archive.org/download/ssssak_95_msn/%D9%85%D8%B2%D8%B1%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AD%D9%8A%D9%88%D8%A7%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "Penguin Random House",
    "coverSrc": "https://archive.org/services/img/ssssak_95_msn",
    "sizeLabel": "3.1 MB"
  },
  "the-old-man-and-the-sea": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-132175/132175%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%88%D8%A7%D9%84%D8%A8%D8%AD%D8%B1_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار العلم للملايين",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-132175",
    "sizeLabel": "3.7 MB"
  },
  "a-farewell-to-arms": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/A_Farewell_to_Arms",
    "languageKind": "original",
    "publisher": "Scribners",
    "coverSrc": "https://covers.openlibrary.org/b/id/7226599-L.jpg?default=false"
  },
  "mrs-dalloway": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Mrs._Dalloway",
    "languageKind": "original",
    "publisher": "Svjetlost Izdavac̆ko Preduzeće",
    "coverSrc": "https://covers.openlibrary.org/b/id/6397580-L.jpg?default=false"
  },
  "to-the-lighthouse": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/To_the_Lighthouse",
    "languageKind": "original",
    "publisher": "Quality Paperback Book Club",
    "coverSrc": "https://covers.openlibrary.org/b/id/8231846-L.jpg?default=false"
  },
  "ward-no-6": {
    "pdfUrl": "https://archive.org/download/6_20250803_202508/%D8%B9%D9%86%D8%A8%D8%B1%20%D8%B1%D9%82%D9%85%206%20-%20%D8%A3%D9%86%D8%B7%D9%88%D9%86%20%D8%AA%D8%B4%D9%8A%D8%AE%D9%88%D9%81.pdf",
    "languageKind": "arabic",
    "publisher": "Gallimard",
    "coverSrc": "https://covers.openlibrary.org/b/id/12767423-L.jpg?default=false",
    "sizeLabel": "7.0 MB"
  },
  "my-name-is-red": {
    "pdfUrl": "https://archive.org/download/elshandawily4071/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D8%B3%D9%85%D9%8A%20%D8%A3%D8%AD%D9%85%D8%B1%20-%20%D8%A3%D9%88%D8%B1%D9%87%D8%A7%D9%86%20%D8%A8%D8%A7%D9%85%D9%88%D9%82_text.pdf",
    "languageKind": "arabic",
    "publisher": "Editorial Galaxia, S.A.",
    "coverSrc": "https://archive.org/services/img/elshandawily4071",
    "sizeLabel": "12.2 MB"
  },
  "snow-pamuk": {
    "pdfUrl": "https://archive.org/download/abeer_20151230/%D8%AB%D9%84%D8%AC%20.%D8%A3%D9%88%D8%B1%D9%87%D8%A7%D9%86%20%D8%A8%D8%A7%D9%85%D9%88%D9%82_text.pdf",
    "languageKind": "arabic",
    "publisher": "BFI Pub.",
    "coverSrc": "https://archive.org/services/img/abeer_20151230",
    "sizeLabel": "34.9 MB"
  },
  "unbearable-lightness-of-being": {
    "pdfUrl": "https://archive.org/download/elshandawily4189/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D9%83%D8%A7%D8%A6%D9%86%20%D9%84%D8%A7%20%D8%AA%D8%AD%D8%AA%D9%85%D9%84%20%D8%AE%D9%81%D8%AA%D9%87%20-%20%D9%85%D9%8A%D9%84%D8%A7%D9%86%20%D9%83%D9%88%D9%86%D8%AF%D9%8A%D8%B1%D8%A7_text.pdf",
    "languageKind": "arabic",
    "publisher": "Fischer (Tb.), Frankfurt",
    "coverSrc": "https://archive.org/services/img/elshandawily4189",
    "sizeLabel": "8.6 MB"
  },
  "the-ignorance-kundera": {
    "pdfUrl": "https://archive.org/download/elshandawily6512/%D8%A7%D9%84%D8%AC%D9%87%D9%84%20-%20%D9%85%D9%8A%D9%84%D8%A7%D9%86%20%D9%83%D9%88%D9%86%D8%AF%D9%8A%D8%B1%D8%A7.pdf",
    "languageKind": "arabic",
    "publisher": "Perennial",
    "coverSrc": "https://archive.org/services/img/elshandawily6512",
    "sizeLabel": "2.9 MB"
  },
  "sorrows-of-young-werther": {
    "pdfUrl": "https://archive.org/download/00074962bsb/00074962bsb_text.pdf",
    "languageKind": "original",
    "publisher": "الأهلية",
    "coverSrc": "https://assets.asfar.io/uploads/2022/10/15130420/alam-firtar-9786589090274.jpg",
    "sizeLabel": "6.6 MB"
  },
  "letter-from-an-unknown-woman": {
    "pdfUrl": "https://archive.org/download/ktp2019-bk1207/ktp2019-bk1207.pdf",
    "languageKind": "arabic",
    "publisher": "مسكيلياني للنشر والتوزيع",
    "coverSrc": "https://archive.org/services/img/ktp2019-bk1207",
    "sizeLabel": "2.8 MB"
  },
  "hamlet": {
    "pdfUrl": "https://archive.org/download/20261014_20261014_0410/%D9%87%D8%A7%D9%85%D9%84%D8%AA%20%23%20%D9%88%D9%84%D9%8A%D9%85%20%D8%B4%D9%83%D8%B3%D8%A8%D9%8A%D8%B1%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%AC%D8%A8%D8%B1%D8%A7%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%AC%D8%A8%D8%B1%D8%A7%20%23%20%D8%A7%D9%84%D9%85%D8%A4%D8%B3%D8%B3%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9%20%D9%84%D9%84%D8%AF%D8%B1%D8%A7%D8%B3%D8%A7%D8%AA%20%D9%88%D8%A7%D9%84%D9%86%D8%B4%D8%B1%20..pdf",
    "languageKind": "arabic",
    "publisher": "Printed by R. Young for Iohn Smethwicke, and are to be sold at his shop in Saint Dunstans Church-yard in Fleet-stteet [sic], under the Diall",
    "coverSrc": "https://archive.org/services/img/20261014_20261014_0410",
    "sizeLabel": "3.8 MB"
  },
  "macbeth": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Macbeth_%28Shakespeare%29",
    "languageKind": "original",
    "publisher": "دار سامح",
    "coverSrc": "https://sameh.se/img/title/9789190116425/preview.jpeg?v=9789190116425.jpg"
  },
  "king-lear": {
    "pdfUrl": "https://archive.org/download/20261012_20261012_2346/%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%84%D9%8A%D8%B1%20%23%20%D9%88%D9%84%D9%8A%D9%85%20%D8%B4%D9%83%D8%B3%D8%A8%D9%8A%D8%B1%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%AC%D9%84%D8%A7%D9%84%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%23%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%D8%A9%20%D9%84%D9%84%D9%83%D8%AA%D8%A8%20%D9%88%D8%A7%D9%84%D9%86%D8%B4%D8%B1%20._text.pdf",
    "languageKind": "arabic",
    "publisher": "E.P. Dutton & co., inc.",
    "coverSrc": "https://archive.org/services/img/20261012_20261012_2346",
    "sizeLabel": "3.0 MB"
  },
  "oedipus-rex": {
    "pdfUrl": "https://archive.org/download/Oedipus.Rex.Sophocles.trans.Watling/Oedipus.Rex_Sophocles%5Btrans.Watling%5D.pdf",
    "languageKind": "original",
    "publisher": "Printed for Bernard Lintott, at the Cross-Keys between the two Temple Gates in Fleet-street",
    "coverSrc": "https://i.pinimg.com/originals/e2/36/ca/e236caa078074f592e082d25bbd9888e.jpg",
    "sizeLabel": "770 KB"
  },
  "antigone": {
    "pdfUrl": "https://archive.org/download/Shando845/%D8%B3%D9%88%D9%81%D9%88%D9%83%D9%84%D9%8A%D8%B3%20%20%D8%A3%D9%86%D8%AA%D9%8A%D8%AC%D9%88%D9%86%D8%A9%20%20_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/Shando845",
    "sizeLabel": "937 KB"
  },
  "a-dolls-house": {
    "pdfUrl": "https://archive.org/download/AAskZad-1292396/Book%20%D8%A8%D9%8A%D8%AA%20%D8%A7%D9%84%D8%AF%D9%85%D9%8A%D8%A9%20%5B1292396%5D%20---%20%D9%87%D9%86%D8%B1%D9%8A%D9%83%20%D8%A5%D8%A8%D8%B3%D9%86%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A3%D8%B3%D8%A7%D9%85%D8%A9%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "Reclam",
    "coverSrc": "https://assets.asfar.io/uploads/2022/08/23060148/a-doll-house-henrik-ibsen-330x452.jpg",
    "sizeLabel": "7.3 MB"
  },
  "an-enemy-of-the-people": {
    "pdfUrl": "https://archive.org/download/AAskZad-1262002/Book%20%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%B9%D8%AF%D9%88%20%D8%A7%D9%84%D8%B4%D8%B9%D8%A8%20%5B1262002%5D%20---%20%D9%87%D9%86%D8%B1%D9%8A%D9%83%20%D8%A5%D8%A8%D8%B3%D9%86%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A3%D8%B3%D8%A7%D9%85%D8%A9%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "الأهلية",
    "coverSrc": "https://reshehbook.com/cdn/shop/files/41EADB20-E784-48DD-95D0-C6AF7C140DFD.jpg?v=1744048939",
    "sizeLabel": "1.2 MB"
  },
  "waiting-for-godot": {
    "pdfUrl": "https://archive.org/download/SamuelBeckett_En-attendant-Godot/SamuelBeckett-EnAttendantGodot.pdf",
    "languageKind": "original",
    "publisher": "نينوى",
    "coverSrc": "https://www.neelwafurat.com/images/lb/abookstore/covers/normal/217/217965.jpg",
    "sizeLabel": "9.3 MB"
  },
  "endgame-beckett": {
    "pdfUrl": "https://archive.org/download/Shando520/%20%20%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D9%86%D9%87%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D9%84%D8%B9%D8%A8%D8%A9%20%20.pdf",
    "languageKind": "arabic",
    "publisher": "Grove Pr",
    "coverSrc": "https://archive.org/services/img/Shando520",
    "sizeLabel": "868 KB"
  },
  "mother-courage": {
    "pdfUrl": "https://archive.org/download/masrahiaat-elshandawily0194/%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D8%B3%D8%B1%D8%AD%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B9%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D9%85%D8%AE%D8%AA%D8%A7%D8%B1%D8%A9%20%D8%A8%D8%B1%D8%AA%D9%88%D9%84%D8%AA%20%D8%A8%D8%B1%D9%8A%D8%B4%D8%AA%203.pdf",
    "languageKind": "arabic",
    "publisher": "المجلس الوطني للثقافة والفنون والآداب",
    "coverSrc": "https://covers.openlibrary.org/b/id/261262-L.jpg?default=false",
    "sizeLabel": "4.5 MB"
  },
  "life-of-galileo": {
    "pdfUrl": "https://archive.org/download/Masrahiaat-ELshandawily0167/%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D8%B3%D8%B1%D8%AD%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%20%D8%B7%D8%A8%D9%88%D9%84%20%D9%81%D9%8A%20%D8%A7%D9%84%D9%84%D9%8A%D9%84%20%2C%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%AC%D8%A7%D9%84%D9%84%D9%8A%D9%88%20%D8%A8%D8%B1%D8%AA%D9%88%D9%84%D8%AA%20%D8%A8%D8%B1%D8%B4%D8%AA.pdf",
    "languageKind": "arabic",
    "publisher": "المجلس الوطني للثقافة والفنون والآداب",
    "coverSrc": "https://covers.openlibrary.org/b/id/568545-L.jpg?default=false",
    "sizeLabel": "3.7 MB"
  },
  "the-miser": {
    "pdfUrl": "https://archive.org/download/1951-./%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A8%D8%AE%D9%8A%D9%84%20%23%20%D9%85%D9%88%D9%84%D9%8A%D9%8A%D8%B1%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%A5%D9%84%D9%8A%D8%A7%D8%B3%20%D8%A3%D8%A8%D9%88%20%D8%B4%D8%A8%D9%83%D8%A9%20%23%20%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%B5%D8%A7%D8%AF%D8%B1%201951%20._text.pdf",
    "languageKind": "arabic",
    "publisher": "Larousse-Bordas",
    "coverSrc": "https://archive.org/services/img/1951-.",
    "sizeLabel": "1.5 MB"
  },
  "tartuffe": {
    "pdfUrl": "https://archive.org/download/elshandawily6460/%D8%B7%D8%B1%D8%B7%D9%88%D9%81%20-%20%D9%85%D9%88%D9%84%D9%8A%D9%8A%D8%B1.pdf",
    "languageKind": "arabic",
    "publisher": "Dover Publications",
    "coverSrc": "https://archive.org/services/img/elshandawily6460",
    "sizeLabel": "2.1 MB"
  },
  "the-cherry-orchard": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-141057/141057%20-%20%D8%A8%D8%B3%D8%AA%D8%A7%D9%86%20%D8%A7%D9%84%D9%83%D8%B1%D8%B2_text.pdf",
    "languageKind": "arabic",
    "publisher": "مكتبة النهضة المصرية",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-141057",
    "sizeLabel": "2.4 MB"
  },
  "the-republic": {
    "pdfUrl": "https://archive.org/download/20221105_20221105_1601/%D8%A3%D9%81%D9%84%D8%A7%D8%B7%D9%88%D9%86%20-%20%D8%AC%D9%85%D9%87%D9%88%D8%B1%D9%8A%D8%A9%20%D8%A3%D9%81%D9%84%D8%A7%D8%B7%D9%88%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "Bibliopolis",
    "coverSrc": "https://archive.org/services/img/20221105_20221105_1601",
    "sizeLabel": "7.0 MB"
  },
  "the-symposium": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-107562/107562%20-%20%D8%A7%D9%84%D9%85%D8%A3%D8%AF%D8%A8%D8%A9%20-%20%D9%81%D9%84%D8%B3%D9%81%D8%A9%20%D8%A7%D9%84%D8%AD%D8%A8_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار المعارف",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-107562",
    "sizeLabel": "3.3 MB"
  },
  "nicomachean-ethics": {
    "pdfUrl": "https://archive.org/download/AristotlesNicomacheanEthics/Aristotles%20-%20Nicomachean%20Ethics.pdf",
    "languageKind": "original",
    "coverSrc": "https://archive.org/services/img/AristotlesNicomacheanEthics",
    "sizeLabel": "4.4 MB"
  },
  "poetics-aristotle": {
    "pdfUrl": "https://archive.org/download/20191222/%D9%81%D9%86%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%20%D8%A3%D8%B1%D8%B3%D8%B7%D9%88%20%D8%AA%D8%AD%D9%82%D9%8A%D9%82%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A8%D8%AF%D9%88%D9%8A.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/20191222",
    "sizeLabel": "8.3 MB"
  },
  "thus-spoke-zarathustra": {
    "pdfUrl": "https://archive.org/download/20261028_20261028_1932/%D9%87%D9%83%D8%B0%D8%A7%20%D8%AA%D9%83%D9%84%D9%85%20%D8%B2%D8%B1%D8%A7%D8%AF%D8%B4%D8%AA.pdf",
    "languageKind": "arabic",
    "publisher": "T.F. Unwin",
    "coverSrc": "https://archive.org/services/img/20261028_20261028_1932",
    "sizeLabel": "9.5 MB"
  },
  "beyond-good-and-evil": {
    "pdfUrl": "https://archive.org/download/elshandawily6626/%D9%85%D8%A7%20%D9%88%D8%B1%D8%A7%D8%A1%20%D8%A7%D9%84%D8%AE%D9%8A%D8%B1%20%D9%88%D8%A7%D9%84%D8%B4%D8%B1-%20%D9%81%D8%B1%D9%8A%D8%AF%D9%8A%D8%B1%D9%83%20%D9%86%D9%8A%D8%AA%D8%B4%D9%87.pdf",
    "languageKind": "arabic",
    "publisher": "Independently Published",
    "coverSrc": "https://archive.org/services/img/elshandawily6626",
    "sizeLabel": "4.6 MB"
  },
  "world-as-will-and-representation": {
    "pdfUrl": "https://archive.org/download/bub_gb_tfOsreM1UnIC/bub_gb_tfOsreM1UnIC.pdf",
    "languageKind": "original",
    "publisher": "Trübner & Co.",
    "coverSrc": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgwgxnmkfeaCOEsB1X7WYElYDrjb2uRXw7RqlybFo68QHJHOe0nwebY8VTW7DUOQqhxBAPMfNeUp7-EARemZPoFeJjp-gyDIsDEYPG0I4JEUekHaSoa7o0Xdkvu8_jPpaORwU6eOiAbghwxmHtfu6_8EWvTPzsnhg3RfjKIKv4CCX-C9_qz1Vw8tIx_/s800-rw-e360-l50/lis_en2410.jpg",
    "sizeLabel": "31.5 MB"
  },
  "essays-and-aphorisms": {
    "pdfUrl": "https://archive.org/download/counselsmaximsbe0000scho/counselsmaximsbe0000scho.pdf",
    "languageKind": "original",
    "publisher": "London, S. Sonnenschein & Co",
    "coverSrc": "https://binyanbooks.com/cdn/shop/products/314515593_5667299786698840_7690165254637632671_n.jpg?v=1671434958&width=330",
    "sizeLabel": "8.3 MB"
  },
  "being-and-nothingness": {
    "pdfUrl": "https://archive.org/download/20261010_20261010_1555/%D8%A7%D9%84%D9%88%D8%AC%D9%88%D8%AF%20%D9%88%D8%A7%D9%84%D8%B9%D8%AF%D9%85%20%D8%8C%20%D8%A8%D8%AD%D8%AB%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A3%D9%86%D8%B7%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7%20%D8%A7%D9%84%D8%B8%D8%A7%D9%87%D8%B1%D8%AA%D9%8A%D8%A9%20%23%23%20%D8%AC%D8%A7%D9%86%20%D8%A8%D9%88%D9%84%20%D8%B3%D8%A7%D8%B1%D8%AA%D8%B1%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A8%D8%AF%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Rowohlt",
    "coverSrc": "https://archive.org/services/img/20261010_20261010_1555",
    "sizeLabel": "30.1 MB"
  },
  "existentialism-is-a-humanism": {
    "pdfUrl": "https://archive.org/download/elshandawily5560/%20%D8%A7%D9%84%D9%88%D8%AC%D9%88%D8%AF%D9%8A%D8%A9%20%D9%85%D8%B0%D9%87%D8%A8%20%D8%A5%D9%86%D8%B3%D8%A7%D9%86%D9%8A%20-%20%D8%AC%D8%A7%D9%86%20%D8%A8%D9%88%D9%84%20%D8%B3%D8%A7%D8%B1%D8%AA%D8%B1_text.pdf",
    "languageKind": "arabic",
    "publisher": "Nagel",
    "coverSrc": "https://archive.org/services/img/elshandawily5560",
    "sizeLabel": "2.3 MB"
  },
  "discourse-on-the-method": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-018634/018634%20-%20%D9%85%D9%82%D8%A7%D9%84%20%D8%B9%D9%86%20%D8%A7%D9%84%D9%85%D9%86%D9%87%D8%AC_text.pdf",
    "languageKind": "arabic",
    "publisher": "الهيئة المصرية العامة للكتاب",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-018634",
    "sizeLabel": "5.1 MB"
  },
  "meditations-on-first-philosophy": {
    "pdfUrl": "https://archive.org/download/bub_gb_8E_Txzru5kcC/bub_gb_8E_Txzru5kcC.pdf",
    "languageKind": "original",
    "publisher": "sumtibus Friderici Knochii, & filii",
    "coverSrc": "https://archive.org/services/img/bub_gb_8E_Txzru5kcC",
    "sizeLabel": "25.7 MB"
  },
  "the-divine-comedy": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Divina_Commedia",
    "languageKind": "original",
    "publisher": "Cambridge University Press",
    "coverSrc": "https://ibharbooks.com/cdn/shop/products/e2e1c776-3aea-4a79-9df6-3665c0e9d8d7_3.jpg?v=1655928909&width=400"
  },
  "la-vita-nuova": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Vita_Nuova",
    "languageKind": "original",
    "publisher": "Società tipografico-Editrice nazionale",
    "coverSrc": "https://covers.openlibrary.org/b/id/6890316-L.jpg?default=false"
  },
  "faust": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Goethe%27s_Faust_%28Taylor%29",
    "languageKind": "original",
    "publisher": "Bantam Classics",
    "coverSrc": "https://covers.openlibrary.org/b/id/6499459-L.jpg?default=false"
  },
  "west-eastern-divan": {
    "pdfUrl": "https://archive.org/download/20261012_202610/%D8%A7%D9%84%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D9%8A%20%D9%84%D9%84%D9%85%D8%A4%D9%84%D9%81%20%D8%A7%D9%84%D8%BA%D8%B1%D8%A8%D9%8A%20%23%20%D9%8A%D9%88%D9%87%D8%A7%D9%86%20%D8%AC%D9%88%D8%AA%D9%87%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A8%D8%AF%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Gehenna Press",
    "coverSrc": "https://archive.org/services/img/20261012_202610",
    "sizeLabel": "12.0 MB"
  },
  "twenty-love-poems": {
    "pdfUrl": "https://archive.org/download/20240624_20240624_1827/%D8%B9%D8%B4%D8%B1%D9%88%D9%86%20%D9%82%D8%B5%D9%8A%D8%AF%D8%A9%20%D8%AD%D8%A8%20%D9%88%D8%A3%D8%BA%D9%86%D9%8A%D8%A9%20%D9%8A%D8%A7%D8%A6%D8%B3%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "Editores mexicanos unidos",
    "coverSrc": "https://archive.org/services/img/20240624_20240624_1827",
    "sizeLabel": "209 KB"
  },
  "canto-general": {
    "pdfUrl": "https://archive.org/download/elshandawily4221/%D8%A7%D9%84%D9%86%D8%B4%D9%8A%D8%AF%20%D8%A7%D9%84%D8%B4%D8%A7%D9%85%D9%84%20-%20%D8%A8%D8%A7%D8%A8%D9%84%D9%88%20%D9%86%D9%8A%D8%B1%D9%88%D8%AF%D8%A7%20-%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%B5%D8%A7%D9%84%D8%AD%20%D8%B9%D9%84%D9%85%D8%A7%D9%86%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "International Publishers",
    "coverSrc": "https://archive.org/services/img/elshandawily4221",
    "sizeLabel": "6.8 MB"
  },
  "gitanjali": {
    "pdfUrl": "https://archive.org/download/gitanjalisongoff00tagouoft/gitanjalisongoff00tagouoft.pdf",
    "languageKind": "original",
    "publisher": "Macmillan",
    "coverSrc": "https://archive.org/services/img/gitanjalisongoff00tagouoft",
    "sizeLabel": "5.2 MB"
  },
  "stray-birds": {
    "pdfUrl": "https://archive.org/download/straybirds015459mbp/straybirds015459mbp.pdf",
    "languageKind": "original",
    "publisher": "Macmillan And Co.  Limited",
    "coverSrc": "https://covers.openlibrary.org/b/id/13548052-L.jpg?default=false",
    "sizeLabel": "2.3 MB"
  },
  "the-flowers-of-evil": {
    "pdfUrl": "https://archive.org/download/youcef04/Azhar-alchar.pdf",
    "languageKind": "arabic",
    "publisher": "youcef123",
    "coverSrc": "https://archive.org/services/img/youcef04",
    "sizeLabel": "1.0 MB"
  },
  "paris-spleen": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-131582/131582_%D8%B3%D8%A3%D9%85_%D8%A8%D8%A7%D8%B1%D9%8A%D8%B3_%D9%82%D8%B5%D8%A7%D8%A6%D8%AF_%D9%86%D8%AB%D8%B1%D9%8A%D8%A9_%D9%82%D8%B5%D9%8A%D8%B1%D8%A9_text.pdf",
    "languageKind": "arabic",
    "publisher": "المجلس الاعلى للثقافة",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-131582",
    "sizeLabel": "3.8 MB"
  },
  "masnavi": {
    "pdfUrl": "https://archive.org/download/masnavi-en/masnavi-en.pdf",
    "languageKind": "original",
    "publisher": "Bungāh-i Tarjamah va Nashr-i Kitāb-i Pārsah",
    "coverSrc": "https://archive.org/services/img/masnavi-en",
    "sizeLabel": "921 KB"
  },
  "divan-e-shams": {
    "pdfUrl": "https://archive.org/download/20251001_20251001_0409/%D9%82%D8%B5%D8%A7%D8%A6%D8%AF%20%D9%85%D8%AE%D8%AA%D8%A7%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%B4%D9%85%D8%B3%20%D8%AA%D8%A8%D8%B1%D9%8A%D8%B2%D9%8A%20-%20%D9%86%D8%B3%D8%AE%D8%A9%20%D8%A3%D9%88%D9%84%D9%89%20-%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%AC%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "ʻAbbās Ibn al-Dīn",
    "coverSrc": "https://archive.org/services/img/20251001_20251001_0409",
    "sizeLabel": "2.9 MB"
  },
  "the-confessions-rousseau": {
    "pdfUrl": "https://archive.org/download/7801801/%D8%A7%D9%84%D8%A7%D8%B9%D8%AA%D8%B1%D8%A7%D9%81%D8%A7%D8%AA%20-%20%D8%AC%D8%A7%D9%86%20%D8%AC%D8%A7%D9%83%20%D8%B1%D9%88%D8%B3%D9%88_text.pdf",
    "languageKind": "arabic",
    "publisher": "Hachette",
    "coverSrc": "https://archive.org/services/img/7801801",
    "sizeLabel": "48.7 MB"
  },
  "reveries-of-a-solitary-walker": {
    "pdfUrl": "https://archive.org/download/bub_gb_w54zSTrOX1IC/bub_gb_w54zSTrOX1IC.pdf",
    "languageKind": "original",
    "publisher": "المركز القومي للترجمة",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2021/01/22-471.jpg",
    "sizeLabel": "14.4 MB"
  },
  "the-world-of-yesterday": {
    "pdfUrl": "https://archive.org/download/elshandawily6011/%D8%B9%D8%A7%D9%84%D9%85%20%D8%A7%D9%84%D8%A3%D9%85%D8%B3%20-%D8%B3%D8%AA%D9%8A%D9%81%D8%A7%D9%86%20%20%D8%AA%D8%B3%D9%81%D8%A7%D9%8A%D8%AC_text.pdf",
    "languageKind": "arabic",
    "publisher": "Hesperides Press",
    "coverSrc": "https://archive.org/services/img/elshandawily6011",
    "sizeLabel": "19.5 MB"
  },
  "my-childhood-gorky": {
    "pdfUrl": "https://archive.org/download/mychildhoo00gork/mychildhoo00gork.pdf",
    "languageKind": "original",
    "publisher": "الأهلية",
    "coverSrc": "https://kotobon.com/uploads/products/45d41357558e129884f6.jpg",
    "sizeLabel": "19.2 MB"
  },
  "my-universities-gorky": {
    "pdfUrl": "https://archive.org/download/in.ernet.dli.2015.201106/2015.201106.My-Apprenticeship_text.pdf",
    "languageKind": "original",
    "publisher": "Izdatelʹstvo \"Ė\"",
    "sizeLabel": "43.0 MB",
    "coverSrc": "https://www.elbaladbookstore.com/public/uploads/all/d8ogjmpTntGZFSqcnqZ1yQOSB4j991YviENt2hGa.jpg"
  },
  "the-diary-of-a-young-girl": {
    "pdfUrl": "https://archive.org/download/20260812_20260812_1525/%D9%8A%D9%88%D9%85%D9%8A%D8%A7%D8%AA%20%D8%A2%D9%86%20%D9%81%D8%B1%D8%A7%D9%86%D9%83.pdf",
    "languageKind": "arabic",
    "publisher": "Vallentine, Mitchell",
    "coverSrc": "https://images.nextory.com/9782304024562.jpg?fit=clip%26auto=format%26h=590%26w=443",
    "sizeLabel": "1.6 MB"
  },
  "a-moveable-feast": {
    "pdfUrl": "https://archive.org/download/elshandawily6815/%D9%88%D9%84%D9%8A%D9%85%D8%A9%20%D9%85%D8%AA%D9%86%D9%82%D9%84%D8%A9%20-%20%D8%A5%D8%B1%D9%86%D8%B3%D8%AA%20%D9%87%D9%85%D9%86%D8%BA%D9%88%D8%A7%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Scribner Classics",
    "coverSrc": "https://archive.org/services/img/elshandawily6815",
    "sizeLabel": "10.0 MB"
  },
  "living-to-tell-the-tale": {
    "pdfUrl": "https://archive.org/download/20260417_20260417_0417/%D8%B9%D8%B4%D8%AA%20%D9%84%D8%A3%D8%B1%D9%88%D9%8A%20%23%20%D8%BA%D8%A7%D8%A8%D8%B1%D9%8A%D9%8A%D9%84%20%D8%BA%D8%A7%D8%B1%D8%B3%D9%8A%D8%A7%20%D9%85%D8%A7%D8%B1%D9%83%D9%8A%D8%B2_text.pdf",
    "languageKind": "arabic",
    "publisher": "Grupo Editorial Norma",
    "coverSrc": "https://archive.org/services/img/20260417_20260417_0417",
    "sizeLabel": "6.0 MB"
  },
  "istanbul-memories-and-the-city": {
    "pdfUrl": "https://archive.org/download/elshandawily7174/%D8%A7%D8%B3%D8%B7%D9%86%D8%A8%D9%88%D9%84%20%D8%A7%D9%84%D8%B0%D9%83%D8%B1%D9%8A%D8%A7%D8%AA%20%D9%88%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20-%20%D8%A3%D9%88%D8%B1%D9%87%D8%A7%D9%86%20%D8%A8%D8%A7%D9%85%D9%88%D9%82.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/elshandawily7174",
    "sizeLabel": "12.8 MB"
  },
  "i-confess-i-have-lived": {
    "pdfUrl": "https://alfredasis.cl/CONFIESOQUEHEVIVIDO.pdf",
    "languageKind": "original",
    "publisher": "Debolsillo",
    "coverSrc": "https://covers.openlibrary.org/b/id/1048424-L.jpg?default=false",
    "sizeLabel": "2.2 MB"
  },
  "iliad": {
    "pdfUrl": "https://archive.org/download/20210208_20210208_2326/%D8%A7%D9%84%D8%A5%D9%84%D9%8A%D8%A7%D8%B0%D8%A9_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/20210208_20210208_2326",
    "sizeLabel": "36.0 MB"
  },
  "odyssey": {
    "pdfUrl": "https://archive.org/download/elshandawily4713_202610/%D8%A7%D9%84%D8%A3%D9%88%D8%AF%D9%8A%D8%B3%D8%A9%20%D9%87%D9%88%D9%85%D9%8A%D8%B1%D9%88%D8%B3%20-%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%A7%D9%85%D9%8A%D9%86%20%D8%B3%D9%84%D8%A7%D9%85%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "and sold by all booksellers in town and country",
    "coverSrc": "https://archive.org/services/img/elshandawily4713_202610",
    "sizeLabel": "9.5 MB"
  },
  "don-quixote": {
    "pdfUrl": "https://archive.org/download/20260428_20260428_1721/%D8%AF%D9%88%D9%86%20%D9%83%D9%8A%D8%AE%D9%88%D8%AA%D9%87.pdf",
    "languageKind": "arabic",
    "publisher": "ANAYA INFANTIL Y JUVENIL",
    "coverSrc": "https://archive.org/services/img/20260428_20260428_1721",
    "sizeLabel": "20.1 MB"
  },
  "novelas-ejemplares": {
    "pdfUrl": "https://archive.org/download/novelasejemplare01cerv/novelasejemplare01cerv.pdf",
    "languageKind": "original",
    "publisher": "Madrid, La Lectura",
    "coverSrc": "https://images.nextory.com/8596547741442.jpg?fit=clip&auto=format&w=630",
    "sizeLabel": "23.9 MB"
  },
  "pride-and-prejudice": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Pride_and_Prejudice_%281817%29",
    "languageKind": "original",
    "publisher": "Editions Du Rocher",
    "coverSrc": "https://cdn.salla.sa/mDXeN/e8afc907-c360-4722-bb93-c396b4bd9132-333.33333333333x500-MQQM0D5EbVv5LaKab2XNcKsUwhvukACBU3rejaAt.png"
  },
  "emma-austen": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Emma_%28Austen%29",
    "languageKind": "original",
    "publisher": "Macmillan Collector's Library",
    "coverSrc": "https://covers.openlibrary.org/b/id/9278312-L.jpg?default=false"
  },
  "madame-bovary": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Madame_Bovary_%28Marx-Aveling_translation%29",
    "languageKind": "original",
    "publisher": "Pocket (FR)",
    "coverSrc": "https://covers.openlibrary.org/b/id/12993424-L.jpg?default=false"
  },
  "sentimental-education": {
    "pdfUrl": "https://archive.org/download/BBib-Alex-11288/%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9_%D8%A7%D9%84%D8%B9%D8%A7%D8%B7%D9%81%D9%8A%D8%A9_11288_%D9%81%D9%84%D9%88%D8%A8%D9%8A%D8%B1%D8%8C_%D8%BA%D9%88%D8%B3%D8%AA%D8%A7%D9%81_%D9%85%D8%A7%D8%B1%D9%88%D9%86%D8%8C_%D8%A7%D9%8A%D9%84%D9%89%D8%8C_text.pdf",
    "languageKind": "arabic",
    "publisher": "University of California Press",
    "coverSrc": "https://archive.org/services/img/BBib-Alex-11288",
    "sizeLabel": "14.2 MB"
  },
  "eugene-onegin": {
    "pdfUrl": "https://archive.org/download/in.ernet.dli.2015.165902/2015.165902.Eugene-Onegin-A-Novel-In-Verse_text.pdf",
    "languageKind": "original",
    "publisher": "Манн, Иванов и Фербер",
    "coverSrc": "https://covers.openlibrary.org/b/id/14561608-L.jpg?default=false",
    "sizeLabel": "20.3 MB"
  },
  "captains-daughter": {
    "pdfUrl": "https://archive.org/download/overalllibrary_gmail_20170306_1815/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D8%A8%D9%86%D8%A9%20%D8%A7%D9%84%D8%B6%D8%A7%D8%A8%D8%B7.pdf",
    "languageKind": "arabic",
    "publisher": "دار التنوع الثقافي",
    "coverSrc": "https://www.neelwafurat.com/images/lb/abookstore/covers/normal/443/443006.jpg",
    "sizeLabel": "11.0 MB"
  },
  "the-aleph": {
    "pdfUrl": "https://archive.org/download/el-aleph_202401/El%20Aleph%20%28Jorge%20Luis%20Borges%29%20%28Z-Library%29.pdf",
    "languageKind": "original",
    "publisher": "Editorial Losada",
    "coverSrc": "https://archive.org/services/img/el-aleph_202401",
    "sizeLabel": "359 KB"
  },
  "book-of-sand": {
    "pdfUrl": "https://archive.org/download/ar112etran72/%D8%AE%D9%88%D8%B1%D8%AE%D9%8A%20%D9%84%D9%88%D9%8A%D8%B3%20%D8%A8%D9%88%D8%B1%D8%AE%D9%8A%D8%B3-%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B1%D9%85%D9%84.pdf",
    "languageKind": "arabic",
    "publisher": "Emece Editores",
    "coverSrc": "https://archive.org/services/img/ar112etran72",
    "sizeLabel": "15.2 MB"
  },
  "ulysses-joyce": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-120146/120146%20-%20%D9%8A%D9%88%D9%84%D9%8A%D8%B3%D9%8A%D8%B3_text.pdf",
    "languageKind": "arabic",
    "publisher": "المدى",
    "coverSrc": "https://archive.org/services/img/AAlexandrina-120146",
    "sizeLabel": "8.9 MB"
  },
  "portrait-artist-joyce": {
    "pdfUrl": "https://archive.org/download/elshandawily4149/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%B5%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D9%86%D8%A7%D9%86%20%D9%81%D9%8A%20%D8%B4%D8%A8%D8%A7%D8%A8%D9%87%20-%20%D8%AC%D9%8A%D9%85%D8%B3%20%D8%AC%D9%88%D9%8A%D8%B3_text.pdf",
    "languageKind": "arabic",
    "publisher": "Signet",
    "coverSrc": "https://archive.org/services/img/elshandawily4149",
    "sizeLabel": "8.2 MB"
  },
  "siddhartha-hesse": {
    "pdfUrl": "https://archive.org/download/novels00064/Novels-00064.pdf",
    "languageKind": "arabic",
    "publisher": "Bantam Classics",
    "coverSrc": "https://archive.org/services/img/novels00064",
    "sizeLabel": "19.9 MB"
  },
  "steppenwolf": {
    "pdfUrl": "https://archive.org/download/steppenwolf0000herm/steppenwolf0000herm.pdf",
    "languageKind": "original",
    "publisher": "Henry Holt and company,Inc",
    "coverSrc": "https://archive.org/services/img/steppenwolf0000herm",
    "sizeLabel": "10.7 MB"
  },
  "magic-mountain": {
    "pdfUrl": "https://archive.org/download/elshandawily7791/%D8%A7%D9%84%D8%AC%D8%A8%D9%84%20%D8%A7%D9%84%D8%B3%D8%AD%D8%B1%D9%8A%20%20%20%D8%AA%D9%88%D9%85%D8%A7%D8%B3%20%D9%85%D8%A7%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "LGF",
    "coverSrc": "https://archive.org/services/img/elshandawily7791",
    "sizeLabel": "36.6 MB"
  },
  "death-in-venice": {
    "pdfUrl": "https://archive.org/download/20260428_20260428_0748/%D9%85%D9%88%D8%AA%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A8%D9%86%D8%AF%D9%82%D9%8A%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "Bristol Classical Press",
    "coverSrc": "https://archive.org/services/img/20260428_20260428_0748",
    "sizeLabel": "1.7 MB"
  },
  "things-fall-apart": {
    "pdfUrl": "https://archive.org/download/things-fall-apart-by-chinua-achebe-text_202511/Things%20Fall%20Apart%20by%20Chinua%20Achebe%20Text.pdf",
    "languageKind": "original",
    "publisher": "Longman",
    "coverSrc": "https://covers.openlibrary.org/b/id/12816943-L.jpg?default=false",
    "sizeLabel": "427 KB"
  },
  "no-longer-at-ease": {
    "pdfUrl": "https://archive.org/download/20260426_20260426_1132/%D9%84%D9%85%20%D9%8A%D8%B9%D8%AF%20%D9%87%D9%86%D8%A7%D9%83%20%D8%A5%D8%AD%D8%B3%D8%A7%D9%86%20%D8%A8%D8%A7%D9%84%D8%B1%D8%A7%D8%AD%D8%A9_text.pdf",
    "languageKind": "arabic",
    "publisher": "المركز القومي للترجمة",
    "coverSrc": "https://covers.openlibrary.org/b/id/6627849-L.jpg?default=false",
    "sizeLabel": "5.8 MB"
  },
  "beloved-morrison": {
    "pdfUrl": "https://archive.org/download/elshandawily4181/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D9%85%D8%AD%D8%A8%D9%88%D8%A8%D8%A9%20-%20%D8%AA%D9%88%D9%86%D9%8A%20%D9%85%D9%88%D8%B1%D9%8A%D8%B3%D9%88%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "Penguin Random House",
    "coverSrc": "https://archive.org/services/img/elshandawily4181",
    "sizeLabel": "9.0 MB"
  },
  "song-of-solomon-morrison": {
    "pdfUrl": "https://archive.org/download/song-of-solomon-toni-morrison/Song%20of%20Solomon%20-%20Toni%20Morrison.pdf",
    "languageKind": "original",
    "publisher": "Alfred A. Knopf",
    "coverSrc": "https://archive.org/services/img/song-of-solomon-toni-morrison",
    "sizeLabel": "1.5 MB"
  },
  "second-sex": {
    "pdfUrl": "https://archive.org/download/20260122_20260122_0454/%D8%A7%D9%84%D8%A3%D9%86%D8%AB%D9%89%20%D9%87%D9%8A%20%D8%A7%D9%84%D8%A3%D8%B5%D9%84_86542_Foulabook.com_.pdf",
    "languageKind": "arabic",
    "publisher": "Knopf",
    "coverSrc": "https://archive.org/services/img/20260122_20260122_0454",
    "sizeLabel": "10.1 MB"
  },
  "memoirs-dutiful-daughter": {
    "pdfUrl": "https://archive.org/download/elshandawily7896/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D9%85%D8%B0%D9%83%D8%B1%D8%A7%D8%AA%20%D9%81%D8%AA%D8%A7%D8%A9%20%D8%B1%D8%B5%D9%8A%D9%86%D8%A9_text.pdf",
    "languageKind": "arabic",
    "publisher": "Gallimard",
    "coverSrc": "https://archive.org/services/img/elshandawily7896",
    "sizeLabel": "6.8 MB"
  },
  "critique-pure-reason": {
    "pdfUrl": "https://archive.org/download/20260603_20260603_0344/%D9%86%D9%82%D8%AF%20%D8%A7%D9%84%D8%B9%D9%82%D9%84%20%D8%A7%D9%84%D9%85%D8%AD%D8%B6%20%23%20%D8%A5%D9%8A%D9%85%D8%A7%D9%86%D9%88%D9%8A%D9%84%20%D9%83%D8%A7%D9%86%D8%B7_text.pdf",
    "languageKind": "arabic",
    "publisher": "Bell & Daldy",
    "coverSrc": "https://archive.org/services/img/20260603_20260603_0344",
    "sizeLabel": "14.1 MB"
  },
  "groundwork-metaphysics-morals": {
    "pdfUrl": "https://archive.org/download/20261011_20261011_0648/%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3%20%D9%85%D9%8A%D8%AA%D8%A7%D9%81%D9%8A%D8%B2%D9%8A%D9%82%D8%A7%20%D8%A7%D9%84%D8%A3%D8%AE%D9%84%D8%A7%D9%82%20%23%23%20%D8%A5%D9%8A%D9%85%D8%A7%D9%86%D9%88%D9%8A%D9%84%20%D9%83%D8%A7%D9%86%D8%B7%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D9%88%D8%AA%D8%AD%D9%82%D9%8A%D9%82%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%BA%D9%81%D8%A7%D8%B1%20%D9%85%D9%83%D8%A7%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "L. Heimann",
    "coverSrc": "https://archive.org/services/img/20261011_20261011_0648",
    "sizeLabel": "7.3 MB"
  },
  "rubaiyat-khayyam": {
    "pdfUrl": "https://archive.org/download/20250410_20250410_1736/%D8%B1%D8%A8%D8%A7%D8%B9%D9%8A%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AE%D9%8A%D8%A7%D9%85_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Maʻārif",
    "coverSrc": "https://archive.org/services/img/20250410_20250410_1736",
    "sizeLabel": "2.1 MB"
  },
  "treatise-algebra-khayyam": {
    "pdfUrl": "https://archive.org/download/lalgbredomaralk00khaygoog/lalgbredomaralk00khaygoog.pdf",
    "languageKind": "arabic",
    "publisher": "B. Duprat",
    "coverSrc": "https://archive.org/services/img/lalgbredomaralk00khaygoog",
    "sizeLabel": "5.7 MB"
  },
  "divan-hafez": {
    "pdfUrl": "https://archive.org/download/BBib-Alex-01296/%D8%AF%D9%8A%D9%88%D8%A7%D9%86_%D8%AD%D8%A7%D9%81%D8%B8_%D8%A7%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A_01296_%D8%AD%D8%A7%D9%81%D8%B8_%D8%A7%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "مهرانديش للنشر",
    "coverSrc": "https://archive.org/services/img/BBib-Alex-01296",
    "sizeLabel": "32.8 MB"
  },
  "ghazals-hafez-selection": {
    "pdfUrl": "https://archive.org/download/isl_ghazal-ha-yi-hafiz-shiraz/isl_ghazal-ha-yi-hafiz-shirazi_PK6465D522022_text.pdf",
    "languageKind": "original",
    "publisher": "Muḥammad Mahdī Ṣādiqī Tihrānī",
    "coverSrc": "https://archive.org/services/img/isl_ghazal-ha-yi-hafiz-shiraz",
    "sizeLabel": "17.8 MB"
  },
  "confessions-mask": {
    "pdfUrl": "https://archive.org/download/khatabaya2007_yahoo_20170905_1403/%D8%A7%D8%B9%D8%AA%D8%B1%D8%A7%D9%81%D8%A7%D8%AA%20%D9%82%D9%86%D8%A7%D8%B9%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D9%84%D9%80%20%D9%8A%D9%88%D9%83%D9%8A%D9%88%20%D9%85%D9%8A%D8%B4%D9%8A%D9%85%D8%A7.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://archive.org/services/img/khatabaya2007_yahoo_20170905_1403",
    "sizeLabel": "3.1 MB"
  },
  "temple-golden-pavilion": {
    "pdfUrl": "https://www.q8castle.com/wp-content/uploads/pdfdownload/2025/1/st15.pdf",
    "languageKind": "arabic",
    "publisher": "مؤسسة هنداوي",
    "coverSrc": "https://covers.openlibrary.org/b/id/4617827-L.jpg?default=false",
    "sizeLabel": "1.5 MB"
  }
};
  var lists = [window.LibraryArabicWorks || [], window.LibraryWorldWorks || []];
  lists.forEach(function (list) {
    list.forEach(function (work) {
      var d = downloads[work.id];
      if (!d) return;
      work.pdfDownload = {
        pdfUrl: d.pdfUrl || null,
        languageKind: d.languageKind || null,
        publisher: d.publisher || null,
        sizeLabel: d.sizeLabel || null
      };
      if (d.coverSrc) work.coverSrc = d.coverSrc;
    });
  });
  window.LibraryPdfDownloads = downloads;
})(window);
