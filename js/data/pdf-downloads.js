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
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2017/03/22-166.png",
    "sizeLabel": "11.8 MB"
  },
  "awlad-haratina": {
    "pdfUrl": "https://archive.org/download/123boukrika44_maktoob_20140110_1517/%D8%A3%D9%88%D9%84%D8%A7%D8%AF%20%D8%AD%D8%A7%D8%B1%D8%AA%D9%86%D8%A7_text.pdf",
    "languageKind": "arabic",
    "publisher": "Heinemann Educ",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/09/226.jpg",
    "sizeLabel": "11.4 MB"
  },
  "al-liss-wal-kilab": {
    "pdfUrl": "https://archive.org/download/al-liss-wal-kilab-naguib-mahfouz-pdf/%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%81%D9%88%D8%B8%20%D8%A7%D9%84%D9%84%D8%B5%20%D9%88%D8%A7%D9%84%D9%83%D9%84%D8%A7%D8%A8_text.pdf",
    "languageKind": "arabic",
    "publisher": "Egyptian Book Center",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/22-28.png",
    "sizeLabel": "2.5 MB"
  },
  "asda-al-sira-al-dhatiyya": {
    "pdfUrl": "https://archive.org/download/draymanahmed1985_gmail_20160830_2213/%D8%A3%D8%B5%D8%AF%D8%A7%D8%A1%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9%20-%20%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%81%D9%88%D8%B8_text.pdf",
    "languageKind": "arabic",
    "publisher": "The American University in Cairo Press",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2017/03/22-159.png",
    "sizeLabel": "7.0 MB"
  },
  "al-ayyam": {
    "pdfUrl": "https://archive.org/download/elshandawily14033/%D8%A7%D9%84%D8%A3%D9%8A%D8%A7%D9%85%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B7%D9%87%20%D8%AD%D8%B3%D9%8A%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Maʻārif",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/1679.jpg",
    "sizeLabel": "7.4 MB"
  },
  "fi-al-shir-al-jahili": {
    "pdfUrl": "https://archive.org/download/20260826_20260826_1745/%D9%81%D9%8A%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%20%D8%A7%D9%84%D8%AC%D8%A7%D9%87%D9%84%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "الدار المصرية اللبنانية",
    "sizeLabel": "12.8 MB"
  },
  "dua-al-karawan": {
    "pdfUrl": "https://archive.org/download/elshandawily14013/%D8%AF%D8%B9%D8%A7%D8%A1%20%D8%A7%D9%84%D9%83%D8%B1%D9%88%D8%A7%D9%86%20-%20%D8%B7%D9%87%20%D8%AD%D8%B3%D9%8A%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار المعارف",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/08/2281.jpg",
    "sizeLabel": "3.3 MB"
  },
  "diwan-al-mutanabbi": {
    "pdfUrl": "https://archive.org/download/A1987030/%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%A7%D9%84%D9%85%D8%AA%D9%86%D8%A8%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "al-Maṭbʻah al-ʻIlmīyah li-Yūsuf Ibr[ā]hīm Sādir",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/08/225.jpg",
    "sizeLabel": "15.0 MB"
  },
  "al-sayfiyyat": {
    "pdfUrl": "https://archive.org/download/dewanmotnbi/motnbi9_text.pdf",
    "languageKind": "arabic",
    "publisher": "Muʼassasat Jāʼizat ʻAbd al-ʻAzīz Saʻūd al-Bābaṭīn lil-Ibdāʻ al-Shiʻrī",
    "sizeLabel": "12.4 MB"
  },
  "muqaddimat-ibn-khaldun": {
    "pdfUrl": "https://archive.org/download/20191115_20191115_1451/%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D9%86%D9%88%D8%B1%20-%20%D9%85%D9%82%D8%AF%D9%85%D8%A9%20%D8%A7%D8%A8%D9%86%20%D8%AE%D9%84%D8%AF%D9%88%D9%86%20%D8%AA_%20%D8%A7%D9%84%D8%AF%D8%B1%D9%88%D9%8A%D8%B4.pdf",
    "languageKind": "arabic",
    "publisher": "دار يعرب",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/07/28.jpg",
    "sizeLabel": "12.1 MB"
  },
  "al-tarif-bi-ibn-khaldun": {
    "pdfUrl": "https://archive.org/download/1951_20210313/%D8%A7%D9%84%D8%AA%D8%B9%D8%B1%D9%8A%D9%81%20%D8%A8%D8%A7%D8%A8%D9%86%20%D8%AE%D9%84%D8%AF%D9%88%D9%86%20%D9%88%D8%B1%D8%AD%D9%84%D8%AA%D9%87%20%D8%BA%D8%B1%D8%A8%D8%A7%20%D9%88%D8%B4%D8%B1%D9%82%D8%A7%20-%20%D9%84%D8%AC%D9%86%D8%A9%20%D8%A7%D9%84%D8%AA%D8%A3%D9%84%D9%8A%D9%81%20%D9%88%D8%A7%D9%84%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D9%88%D8%A7%D9%84%D9%86%D8%B4%D8%B1%201951_text.pdf",
    "languageKind": "arabic",
    "publisher": "الهيئة العامة لقصور الثقافة",
    "sizeLabel": "13.1 MB"
  },
  "ahl-al-kahf": {
    "pdfUrl": "https://archive.org/download/elshandawily13326/%D8%A3%D9%87%D9%84%20%D8%A7%D9%84%D9%83%D9%87%D9%81%20-%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85.pdf",
    "languageKind": "arabic",
    "publisher": "al-Hayʼah al-Miṣrīyah al-ʻĀmmah lil-Kitāb",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/ahl.jpg",
    "sizeLabel": "2.7 MB"
  },
  "shahrazad": {
    "pdfUrl": "https://archive.org/download/elshandawily13342/%D8%B4%D9%87%D8%B1%D8%B2%D8%A7%D8%AF%20-%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85_text.pdf",
    "languageKind": "arabic",
    "publisher": "Maktabat al-Ādāb",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2023/12/22-84.jpg",
    "sizeLabel": "2.3 MB"
  },
  "awdat-al-ruh": {
    "pdfUrl": "https://archive.org/download/elshandawily13347/%D8%B9%D9%88%D8%AF%D8%A9%20%D8%A7%D9%84%D8%B1%D9%88%D8%AD%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85%20-%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Kitāb al-Lubnānī",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/7476517102008001.jpg",
    "sizeLabel": "11.6 MB"
  },
  "yawmiyyat-naib-fi-al-aryaf": {
    "pdfUrl": "https://archive.org/download/elshandawily13365/%D9%8A%D9%88%D9%85%D9%8A%D8%A7%D8%AA%20%D9%86%D8%A7%D8%A6%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A3%D8%B1%D9%8A%D8%A7%D9%81%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20-%20%D8%AA%D9%88%D9%81%D9%8A%D9%82%20%D8%A7%D9%84%D8%AD%D9%83%D9%8A%D9%85.pdf",
    "languageKind": "arabic",
    "publisher": "Maktabat Miṣr",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/Rural_diary_hakeem.jpg",
    "sizeLabel": "3.6 MB"
  },
  "al-bayan-wal-tabyin": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-145959/145959%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%20%D9%88%D8%A7%D9%84%D8%AA%D8%A8%D9%8A%D9%8A%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار الكتب العلمية",
    "sizeLabel": "15.6 MB"
  },
  "al-bukhala": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-027926/027926%20-%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%A8%D8%AE%D9%84%D8%A7%D8%A1_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار صادر",
    "sizeLabel": "5.8 MB"
  },
  "al-shawqiyyat": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-153055/153055%20-%20%D8%A7%D9%84%D8%B4%D9%88%D9%82%D9%8A%D8%A7%D8%AA_text.pdf",
    "languageKind": "arabic",
    "publisher": "المكتبة التجارية الكبرى",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-448.png",
    "sizeLabel": "4.8 MB"
  },
  "masra-kilubatra": {
    "pdfUrl": "https://archive.org/download/5104pdf/5104%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%82%D8%B1%D8%A7%20%D8%A7%D9%88%D9%86%D9%84%D8%A7%D9%8A%D9%86%20%20%20%20pdf%20%20%20%D9%85%D8%B5%D8%B1%D8%B9%20%D9%83%D9%84%D9%8A%D9%88%D8%A8%D8%A7%D8%AA%D8%B1%D8%A7%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%B4%D9%88%D9%82%D9%8A%20%D8%A8%D9%83_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "6.7 MB"
  },
  "majnun-layla": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-212236/212236%20-%20%D9%85%D8%AC%D9%86%D9%88%D9%86%20%D9%84%D9%8A%D9%84%D9%89_text.pdf",
    "languageKind": "arabic",
    "publisher": "شركة فن الطباعة",
    "sizeLabel": "4.6 MB"
  },
  "abqariyyat-muhammad": {
    "pdfUrl": "https://archive.org/download/20260320_20260320_0200/%D8%B9%D8%A8%D9%82%D8%B1%D9%8A%D8%A9%20%D9%85%D8%AD%D9%85%D8%AF%28%D8%B5%29%20%23%20%D8%B9%D8%A8%D8%A7%D8%B3%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%AF_text.pdf",
    "languageKind": "arabic",
    "publisher": "Maṭbaʻat Dār al-Taʼlīf",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/22-31.jpg",
    "sizeLabel": "2.2 MB"
  },
  "sara-aqqad": {
    "pdfUrl": "https://archive.org/download/AAskZad-1258789/Book%20%D8%B3%D8%A7%D8%B1%D8%A9%20%5B1258789%5D%20---%20%D8%B9%D8%A8%D8%A7%D8%B3%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%AF%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "Nawfal",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/Q07.jpg",
    "sizeLabel": "1.1 MB"
  },
  "luzum-ma-la-yalzam": {
    "pdfUrl": "https://archive.org/download/1-2_20231101/%D8%A7%D9%84%D9%84%D8%B2%D9%88%D9%85%D9%8A%D8%A7%D8%AA%20%D8%A3%D9%88%20%D9%84%D8%B2%D9%88%D9%85%20%D9%85%D8%A7%20%D9%84%D8%A7%20%D9%8A%D9%84%D8%B2%D9%85%20%D9%84%D8%A3%D8%A8%D9%8A%20%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D8%A1%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D9%8A1-2_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "17.8 MB"
  },
  "risalat-al-ghufran": {
    "pdfUrl": "https://archive.org/download/kollhaga-risalat-al-ghufran/risalat-al-ghufran.pdf",
    "languageKind": "arabic",
    "publisher": "دار الكتب العلمية",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/08/2225.jpg",
    "sizeLabel": "522 KB"
  },
  "jidariyya": {
    "pdfUrl": "https://archive.org/download/20261010_20261010_0437/%D8%AC%D8%AF%D8%A7%D8%B1%D9%8A%D8%A9%20%23%20%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%AF%D8%B1%D9%88%D9%8A%D8%B4_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Balad",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/3018318.jpg",
    "sizeLabel": "1.2 MB"
  },
  "fi-hadrat-al-ghiyab": {
    "pdfUrl": "https://archive.org/download/20210716_20210716_2152/%D9%85%D8%AD%D9%85%D9%88%D8%AF%20%D8%AF%D8%B1%D9%88%D9%8A%D8%B4%20%D9%81%D9%8A%20%D8%AD%D8%B6%D8%B1%D8%A9%20%D8%A7%D9%84%D8%BA%D9%8A%D8%A7%D8%A8.pdf",
    "languageKind": "arabic",
    "publisher": "الأهلية للنشر والتوزيع",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/06/22-28.jpg",
    "sizeLabel": "1.7 MB"
  },
  "al-nabi": {
    "pdfUrl": "https://archive.org/download/AAskZad-1295481/Book%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%5B1295481%5D%20---%20%D8%AC%D8%A8%D8%B1%D8%A7%D9%86%20%D8%AE%D9%84%D9%8A%D9%84%20%D8%AC%D8%A8%D8%B1%D8%A7%D9%86%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A3%D9%86%D8%B7%D9%88%D9%86%D9%8A%D9%88%D8%B3%20%D8%A8%D8%B4%D9%8A%D8%B1%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "Kitābunā lil-Nashr",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22-58.jpg",
    "sizeLabel": "1.7 MB"
  },
  "al-ajniha-al-mutakassira": {
    "pdfUrl": "https://archive.org/download/20190717_20190717_2112/%D8%A7%D9%84%D8%A3%D8%AC%D9%86%D8%AD%D8%A9_%D8%A7%D9%84%D9%85%D8%AA%D9%83%D8%B3%D8%B1%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "https://www.hindawi.org/",
    "sizeLabel": "11.7 MB"
  },
  "al-haram": {
    "pdfUrl": "https://bookleaks.com/files/fhrst2/0703.pdf",
    "languageKind": "arabic",
    "publisher": "مؤسسة هنداوي",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/07/22-13.jpg"
  },
  "al-farafir": {
    "pdfUrl": "https://archive.org/download/20261124_20261124_0949/%D8%A7%D9%84%D9%81%D8%B1%D8%A7%D9%81%D9%8A%D8%B1.pdf",
    "languageKind": "arabic",
    "publisher": "Nahḍah Miṣr",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2019/05/22-1.png",
    "sizeLabel": "21.6 MB"
  },
  "mawsim-al-hijra-ila-al-shamal": {
    "pdfUrl": "https://archive.org/download/elshandawily3372/%D9%85%D9%88%D8%B3%D9%85%20%D8%A7%D9%84%D9%87%D8%AC%D8%B1%D8%A9%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%B4%D9%85%D8%A7%D9%84%20-%20%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%20%D8%B5%D8%A7%D9%84%D8%AD_text.pdf",
    "languageKind": "arabic",
    "publisher": "Būrṣat al-Kutub",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/2243.jpg",
    "sizeLabel": "3.7 MB"
  },
  "urs-al-zayn": {
    "pdfUrl": "https://archive.org/download/ar108roman25/%D8%A7%D9%84%D8%B7%D9%8A%D8%A8%20%D8%B5%D8%A7%D9%84%D8%AD-%D8%B9%D8%B1%D8%B3%20%D8%A7%D9%84%D8%B2%D9%8A%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "Noor Publishing",
    "sizeLabel": "3.0 MB"
  },
  "rijal-fi-al-shams": {
    "pdfUrl": "https://archive.org/download/elshandawily14383/%D8%B1%D8%AC%D8%A7%D9%84%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B4%D9%85%D8%B3%20%20%D8%AA%D8%A3%D9%84%D9%8A%D9%81%20%D8%BA%D8%B3%D8%A7%D9%86%20%D9%83%D9%86%D9%81%D8%A7%D9%86%D9%8A.pdf",
    "languageKind": "arabic",
    "publisher": "Mifraś, hotsaʾah le-or",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/4653511.jpg",
    "sizeLabel": "421 KB"
  },
  "al-bab": {
    "pdfUrl": "https://archive.org/download/elshandawily14367/%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%20%20%D8%AA%D8%A3%D9%84%D9%8A%D9%81%20%D8%BA%D8%B3%D8%A7%D9%86%20%D9%83%D9%86%D9%81%D8%A7%D9%86%D9%8A.pdf",
    "languageKind": "arabic",
    "publisher": "Lulu.com",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-96.png",
    "sizeLabel": "232 KB"
  },
  "qalat-li-al-samra": {
    "pdfUrl": "https://archive.org/download/AAskZad-1152358/Book%20%D9%82%D8%A7%D9%84%D8%AA%20%D9%84%D9%8A%20%D8%A7%D9%84%D8%B3%D9%85%D8%B1%D8%A7%D8%A1%20%5B1152358%5D%20---%20%D9%86%D8%B2%D8%A7%D8%B1%20%D9%82%D8%A8%D8%A7%D9%86%D9%8A%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "نوفل",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/04/22-830.jpg",
    "sizeLabel": "3.8 MB"
  },
  "qissati-ma-al-shir": {
    "pdfUrl": "https://archive.org/download/20220829_20220829/%D9%86%D8%B2%D8%A7%D8%B1%20%D9%82%D8%A8%D8%A7%D9%86%D9%8A%20-%20%D9%82%D8%B5%D8%AA%D9%8A%20%D9%85%D8%B9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%2C%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9%20%D9%84%D9%86%D8%B2%D8%A7%D8%B1%20%D9%82%D8%A8%D8%A7%D9%86%D9%8A_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "8.5 MB"
  },
  "diwan-hafez-ibrahim": {
    "pdfUrl": "https://archive.org/download/lis_diw1604/lis_diw1604_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "16.4 MB"
  },
  "layali-satih": {
    "pdfUrl": "https://archive.org/download/booka026/booka026.pdf",
    "languageKind": "arabic",
    "publisher": "Al-Dār al-Qawmīyah lil-Ṭibāʻah wa-al-Nashr",
    "coverSrc": "https://downloads.hindawi.org/covers/svg/270x360/39150590.svg?v=5",
    "sizeLabel": "5.7 MB"
  },
  "haflat-samar-5-huzayran": {
    "publisher": "دار الآداب",
  },
  "al-malik-huwa-al-malik": {
    "pdfUrl": "https://archive.org/download/elshandawily13820/%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%87%D9%88%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20-%20%D8%B3%D8%B9%D8%AF%20%D8%A7%D9%84%D9%84%D9%87%20%D9%88%D9%86%D9%88%D8%B3.pdf",
    "languageKind": "arabic",
    "publisher": "دار الآداب",
    "sizeLabel": "321 KB"
  },
  "tuqus-al-isharat-wal-tahawwulat": {
    "pdfUrl": "https://archive.org/download/20251014_20251014_1311/%D8%B7%D9%82%D9%88%D8%B3%20%D8%A7%D9%84%D8%A5%D8%B4%D8%A7%D8%B1%D8%A7%D8%AA%20%D9%88%D8%A7%D9%84%D8%AA%D8%AD%D9%88%D9%84%D8%A7%D8%AA.pdf",
    "languageKind": "arabic",
    "sizeLabel": "5.2 MB"
  },
  "al-nas-fi-biladi": {
    "pdfUrl": "https://archive.org/download/2020250505/%D8%B5%D9%84%D8%A7%D8%AD%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B5%D8%A8%D9%88%D8%B1%20%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF%20%D8%A7%D9%84%D8%A3%D9%88%D9%84.pdf",
    "languageKind": "arabic",
    "publisher": "دار الشروق",
    "sizeLabel": "2.1 MB"
  },
  "masat-al-hallaj": {
    "pdfUrl": "https://archive.org/download/ArabTheater00006/Arab-Theater-00006.pdf",
    "languageKind": "arabic",
    "publisher": "al-Hayʼah al-Miṣrīyah al-ʻĀmmah lil-Kitāb",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-17.jpg",
    "sizeLabel": "1.5 MB"
  },
  "qindil-umm-hashim": {
    "pdfUrl": "https://archive.org/download/20250827_20250827_1132/%D9%82%D9%86%D8%AF%D9%8A%D9%84%20%D8%A3%D9%85%20%D9%87%D8%A7%D8%B4%D9%85_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22-97.jpg",
    "sizeLabel": "2.6 MB"
  },
  "khalliha-ala-allah": {
    "pdfUrl": "https://archive.org/download/dodylonging_gmail_20161205/%D9%8A%D8%AD%D9%8A%D9%89%20%D8%AD%D9%82%D9%89%20%20%D8%AE%D9%84%D9%8A%D9%87%D8%A7%20%D8%B9%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "7.1 MB"
  },
  "wahy-al-qalam": {
    "pdfUrl": "https://archive.org/download/muhamadaboras05_gmail/%D9%88%D8%AD%D9%8A%20%D8%A7%D9%84%D9%82%D9%84%D9%85%20-%20%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%20%D8%A7%D9%84%D8%A3%D9%88%D9%84_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Minhāj lil-Nashr wa-al-Tawzīʻ",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/01_wakl_0000.jpg",
    "sizeLabel": "30.2 MB"
  },
  "tarikh-adab-al-arab": {
    "pdfUrl": "https://archive.org/download/1_20240522_20240522_2115/%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE%20%D8%A7%D9%93%D8%AF%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%20-%20%D8%AC2_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-292.png",
    "sizeLabel": "10.4 MB"
  },
  "al-nazarat": {
    "pdfUrl": "https://archive.org/download/20240224_20240224_1843/%D8%A7%D9%84%D9%86%D8%B8%D8%B1%D8%A7%D8%AA%20-%20%D9%85%D8%B5%D8%B7%D9%81%D9%89%20%D9%84%D8%B7%D9%81%D9%8A%20%D8%A7%D9%84%D9%85%D9%86%D9%81%D9%84%D9%88%D8%B7%D9%8A%20-%20%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D9%83%D9%84%20%D8%A7%D9%84%D9%83%D8%AA%D8%A8.pdf",
    "languageKind": "arabic",
    "publisher": "Iqraʼ",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/Man_abarat.jpg",
    "sizeLabel": "11.9 MB"
  },
  "al-abarat": {
    "pdfUrl": "https://archive.org/download/20240224_20240224_1901/%D8%A7%D9%84%D8%B9%D8%A8%D8%B1%D8%A7%D8%AA%20-%20%D9%85%D8%B5%D8%B7%D9%81%D9%89%20%D9%84%D8%B7%D9%81%D9%8A%20%D8%A7%D9%84%D9%85%D9%86%D9%81%D9%84%D9%88%D8%B7%D9%8A%20-%20%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D9%83%D9%84%20%D8%A7%D9%84%D9%83%D8%AA%D8%A8.pdf",
    "languageKind": "arabic",
    "publisher": "Dānishgāh-i Arāk",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/Man_abarat.jpg",
    "sizeLabel": "1.7 MB"
  },
  "thulathiyyat-gharnata": {
    "pdfUrl": "https://archive.org/download/2001-thlathiatGranada-ashor/2001-thlathiatGranada-ashor.pdf",
    "languageKind": "arabic",
    "publisher": "دار الشروق",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/805a62f3648c9ab455c10c50da94816e.jpg",
    "sizeLabel": "19.5 MB"
  },
  "athqal-min-radwa": {
    "pdfUrl": "https://archive.org/download/maktabah2000_gmail_20160906_0344/%D8%A3%D8%AB%D9%82%D9%84%20%D9%85%D9%86%20%D8%B1%D8%B6%D9%88%D9%89%20%D8%B3%D9%8A%D8%B1%D8%A9%20%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9%20%D9%84%D9%80%20%D8%B1%D8%B6%D9%88%D9%89%20%D8%B9%D8%A7%D8%B4%D9%88%D8%B1.pdf",
    "languageKind": "arabic",
    "publisher": "dar al shorouk",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/18295750.jpg",
    "sizeLabel": "5.2 MB"
  },
  "al-buka-bayna-yaday-zarqa": {
    "pdfUrl": "https://archive.org/download/arabic05009/arabic05009_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "2.3 MB"
  },
  "awraq-al-ghurfa-8": {
    "pdfUrl": "https://archive.org/download/arabic05009/arabic05009_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "2.3 MB"
  },
  "tajdid-al-fikr-al-arabi": {
    "pdfUrl": "https://archive.org/download/elshandawily13856/%D8%AA%D8%AC%D8%AF%D9%8A%D8%AF%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%20-%20%D8%B2%D9%83%D9%8A%20%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%85%D9%88%D8%AF_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dar al-Shourooq",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/13558571.jpg",
    "sizeLabel": "10.0 MB"
  },
  "qissat-nafs": {
    "pdfUrl": "https://archive.org/download/elshandawily13868/%D9%82%D8%B5%D8%A9%20%D9%86%D9%81%D8%B3%20-%20%D8%B2%D9%83%D9%8A%20%D9%86%D8%AC%D9%8A%D8%A8%20%D9%85%D8%AD%D9%85%D9%88%D8%AF_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/6576765.jpg",
    "sizeLabel": "6.7 MB"
  },
  "dhat": {
    "pdfUrl": "https://archive.org/download/elshandawily13911/%D8%B0%D8%A7%D8%AA%20-%20%D8%B5%D9%86%D8%B9%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85.pdf",
    "languageKind": "arabic",
    "publisher": "Qudsīyah",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/Books_L0a1s1d2d5wws225.jpg",
    "sizeLabel": "6.0 MB"
  },
  "yawmiyyat-al-wahat": {
    "pdfUrl": "https://downloads.hindawi.org/books/94207318.pdf",
    "languageKind": "arabic",
    "publisher": "دار الثقافة الجديدة",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2019/05/22-8.png"
  },
  "al-safina": {
    "pdfUrl": "https://archive.org/download/elshandawily13126/%D8%A7%D9%84%D8%B3%D9%81%D9%8A%D9%86%D8%A9%20-%20%D8%AC%D8%A8%D8%B1%D8%A7%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%AC%D8%A8%D8%B1%D8%A7_text.pdf",
    "languageKind": "arabic",
    "publisher": "muʾssasat al-balāgh",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2021/01/22-179.jpg",
    "sizeLabel": "6.8 MB"
  },
  "al-bir-al-ula": {
    "pdfUrl": "https://archive.org/download/colour_4design_hotmail_20150103_1835/%D8%A7%D9%84%D8%A8%D8%A6%D8%B1%20%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89%20%D8%AC%D8%A8%D8%B1%D8%A7%20%D8%A7%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%AC%D8%A8%D8%B1%D8%A7.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/01/22-600.jpg",
    "sizeLabel": "3.1 MB"
  },
  "al-bab-al-maftuh": {
    "pdfUrl": "https://archive.org/download/elshandawily3241/%D8%A7%D9%84%D8%A8%D8%A7%D8%A8%20%D8%A7%D9%84%D9%85%D9%81%D8%AA%D9%88%D8%AD%20-%20%D9%84%D8%B7%D9%8A%D9%81%D8%A9%20%D8%A7%D9%84%D8%B2%D9%8A%D8%A7%D8%AA_text.pdf",
    "languageKind": "arabic",
    "publisher": "Muʼassasat al-Shaykh Muḥammad ibn Ṣāliḥ al-ʻUthaymīn al-Khayrīyah",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/08/22149.jpg",
    "sizeLabel": "6.9 MB"
  },
  "hamlat-taftish": {
    "pdfUrl": "https://archive.org/download/hmlit-taftish/hmlit-taftish_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2017/05/22-24.png",
    "sizeLabel": "5.8 MB"
  },
  "khalati-safiyya-wal-dayr": {
    "pdfUrl": "https://archive.org/download/20260501_20260501_0059/%D8%A8%D9%87%D8%A7%D8%A1%20%D8%B7%D8%A7%D9%87%D8%B1%20-%20%D8%AE%D8%A7%D9%84%D8%AA%D9%8A%20%D8%B5%D9%81%D9%8A%D8%A9%20%D9%88%D8%A7%D9%84%D8%AF%D9%8A%D8%B1.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/08/2261.jpg",
    "sizeLabel": "3.6 MB"
  },
  "wahat-al-ghurub": {
    "pdfUrl": "https://archive.org/download/saharelsaman11161_gmail_201710/%D9%88%D8%A7%D8%AD%D8%A9%20%D8%A7%D9%84%D8%BA%D8%B1%D9%88%D8%A8%20_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Ādāb lil-Nashr wa-al-Tawzīʻ",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/08/2256.jpg",
    "sizeLabel": "7.1 MB"
  },
  "fi-baytina-rajul": {
    "pdfUrl": "https://archive.org/download/20210102_20210102_2359/%D8%A7%D8%AD%D8%B3%D8%A7%D9%86%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D9%82%D8%AF%D9%88%D8%B3%20%D9%81%D9%8A%20%D8%A8%D9%8A%D8%AA%D9%86%D8%A7%20%D8%B1%D8%AC%D9%84_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/07/22-22.jpg",
    "sizeLabel": "11.5 MB"
  },
  "la-anam": {
    "pdfUrl": "https://archive.org/download/noor-book.com_20250208/Noor-Book.com%20%20%D9%84%D8%A7%20%D8%A3%D9%86%D8%A7%D9%85.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2019/01/22.jpg",
    "sizeLabel": "35.3 MB"
  },
  "mawsuat-al-yahud-wal-yahudiyya": {
    "pdfUrl": "https://archive.org/download/21251-foulabook.com/%D9%85%D9%88%D8%B3%D9%88%D8%B9%D8%A9%20%D8%A7%D9%84%D9%8A%D9%87%D9%88%D8%AF%20%D9%88%D8%A7%D9%84%D9%8A%D9%87%D9%88%D8%AF%D9%8A%D8%A9%20%D9%88%D8%A7%D9%84%D8%B5%D9%87%D9%8A%D9%88%D9%86%D9%8A%D8%A9%20-%20%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF%20%D8%A7%D9%84%D8%A3%D9%88%D9%84%20-%20%D8%A7%D9%84%D8%A5%D8%B7%D8%A7%D8%B1%20%D8%A7%D9%84%D9%86%D8%B8%D8%B1%D9%8A_69626_Foulabook.com__text.pdf",
    "languageKind": "arabic",
    "publisher": "Bayt al-ʻArab lil-Tawthīq al-ʻAṣrī",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/08/22-135.jpg",
    "sizeLabel": "32.4 MB"
  },
  "rihlati-al-fikriyya": {
    "pdfUrl": "https://archive.org/download/Re7laty.alfekriah.almeseery/books-sea.com_re7laty.alfekriah.almeseery.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Shurūq",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/08/22-140.jpg",
    "sizeLabel": "20.8 MB"
  },
  "hurriyyat-al-fikr": {
    "pdfUrl": "https://archive.org/download/opiniontt_yahoo/%D8%AD%D8%B1%D9%8A%D8%A9%20%D8%A7%D9%84%D9%81%D9%83%D8%B1%20%D9%88%D8%A3%D8%A8%D8%B7%D8%A7%D9%84%D9%87%D8%A7%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE-%D8%B3%D9%84%D8%A7%D9%85%D8%A9%20%D9%85%D9%88%D8%B3%D9%89_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "4.3 MB"
  },
  "tarbiyat-salama-moussa": {
    "pdfUrl": "https://archive.org/download/AAskZad-1239286/Book%20%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9%20%D8%B3%D9%84%D8%A7%D9%85%D8%A9%20%D9%85%D9%88%D8%B3%D9%89%20%5B1239286%5D%20---%20%D8%B3%D9%84%D8%A7%D9%85%D8%A9%20%D9%85%D9%88%D8%B3%D9%89%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Kātib al-Miṣrī",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-735.png",
    "sizeLabel": "14.8 MB"
  },
  "bahithat-al-badiya": {
    "pdfUrl": "https://archive.org/download/njp.32101073507111/njp.32101073507111.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-676.png",
    "sizeLabel": "3.2 MB"
  },
  "zulumat-wa-ashia": {
    "pdfUrl": "https://archive.org/download/elshandawily12891/%D8%B8%D9%84%D9%85%D8%A7%D8%AA%20%D9%88%D8%A3%D8%B4%D8%B9%D8%A9%20%20%20%20-%20%D9%85%D9%8A%20%D8%B2%D9%8A%D8%A7%D8%AF%D8%A9.pdf",
    "languageKind": "arabic",
    "sizeLabel": "5.2 MB"
  },
  "wakalat-atiyya": {
    "pdfUrl": "https://archive.org/download/elshandawily13667/%D9%88%D9%83%D8%A7%D9%84%D8%A9%20%D8%B9%D8%B7%D9%8A%D8%A9%20.%20-%20%D8%AE%D9%8A%D8%B1%D9%8A%20%D8%B4%D9%84%D8%A8%D9%8A_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/06/22-783.jpg",
    "sizeLabel": "11.8 MB"
  },
  "al-watad": {
    "pdfUrl": "https://archive.org/download/elshandawily13644/%D8%A7%D9%84%D9%88%D8%AA%D8%AF%20-%20%D8%AE%D9%8A%D8%B1%D9%8A%20%D8%B4%D9%84%D8%A8%D9%8A.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Fikr",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/06/22-782.jpg",
    "sizeLabel": "2.4 MB"
  },
  "hawla-al-alam-fi-200-yawm": {
    "pdfUrl": "https://archive.org/download/ra7lat005/%D8%AD%D9%88%D9%84%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%20%D9%81%D9%8A%20200%20%D9%8A%D9%88%D9%85%20-%20%D8%A3%D9%86%D9%8A%D8%B3%20%D9%85%D9%86%D8%B5%D9%88%D8%B1%20.pdf",
    "languageKind": "arabic",
    "publisher": "دار الشروق",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/1371.jpg",
    "sizeLabel": "10.0 MB"
  },
  "fi-salun-al-aqqad": {
    "pdfUrl": "https://archive.org/download/20210617_20210617_1526/%D9%81%D9%8A%20%D8%B5%D8%A7%D9%84%D9%88%D9%86%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%AF%20%D9%83%D8%A7%D9%86%D8%AA%20%D9%84%D9%86%D8%A7%20%D8%A3%D9%8A%D8%A7%D9%85%E2%99%A6_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "27.2 MB"
  },
  "muallaqat-imru-al-qays": {
    "pdfUrl": "https://archive.org/download/QAHMAD_L_YAHOO_201702/%D9%85%D8%B9%D9%84%D9%82%D8%A9%20%D8%A7%D9%85%D8%B1%D8%A6%20%D8%A7%D9%84%D9%82%D9%8A%D8%B3%20%D8%A8%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B5%D9%85%D8%B9%D9%8A%20%E2%88%9A.pdf",
    "languageKind": "arabic",
    "sizeLabel": "512 KB"
  },
  "diwan-imru-al-qays": {
    "pdfUrl": "https://archive.org/download/3426pdf_202001/3426%20%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%82%D8%B1%D8%A7%20%D8%A7%D9%88%D9%86%D9%84%D8%A7%D9%8A%D9%86%20%20%20%20pdf%20%20%20%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%A7%D9%85%D8%B1%D8%A6%20%D8%A7%D9%84%D9%82%D9%8A%D8%B3%20-%20%D8%AA%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A3%D8%A8%D9%88%20%D8%A7%D9%84%D9%81%D8%B6%D9%84%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20-%20%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B1%D9%81.pdf",
    "languageKind": "arabic",
    "sizeLabel": "9.6 MB"
  },
  "kalila-wa-dimna": {
    "pdfUrl": "https://archive.org/download/AAskZad-1158416/Book%20%D9%83%D9%84%D9%8A%D9%84%D8%A9%20%D9%88%D8%AF%D9%85%D9%86%D8%A9%20%5B1158416%5D%20---%20%D8%AF%D9%8A%D8%A8%D9%8A%D8%A7%20-%20%D9%81%D9%8A%D9%84%D8%B3%D9%88%D9%81%20%D9%87%D9%86%D8%AF%D9%8A%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A7%D8%A8%D9%86%20%D8%A7%D9%84%D9%85%D9%82%D9%81%D8%B9%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "دار الكرمة",
    "coverSrc": "https://downloads.hindawi.org/covers/svg/270x360/29061736.svg?v=5",
    "sizeLabel": "30.5 MB"
  },
  "al-adab-al-kabir": {
    "pdfUrl": "https://archive.org/download/AAskZad-1263357/Book%20%D8%A7%D9%84%D8%A3%D8%AF%D8%A8%20%D8%A7%D9%84%D9%83%D8%A8%D9%8A%D8%B1%20%D9%88%D8%A7%D9%84%D8%A3%D8%AF%D8%A8%20%D8%A7%D9%84%D8%B5%D8%BA%D9%8A%D8%B1%20%5B1263357%5D%20---%20%D8%A7%D8%A8%D9%86%20%D8%A7%D9%84%D9%85%D9%82%D9%81%D8%B9%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A3%D8%AD%D9%85%D8%AF%20%D8%B2%D9%83%D9%8A%20%28%D8%AA%D8%AD%D9%82%D9%8A%D9%82%29.pdf",
    "languageKind": "arabic",
    "publisher": "ʻĀlam al-Kutub al-Ḥadīth",
    "coverSrc": "https://downloads.hindawi.org/covers/svg/270x360/84694028.svg?v=5",
    "sizeLabel": "1.3 MB"
  },
  "diwan-abu-tammam": {
    "pdfUrl": "https://ar.wikisource.org/api/rest_v1/page/pdf/%D8%AF%D9%8A%D9%88%D8%A7%D9%86_%D8%A3%D8%A8%D9%8A_%D8%AA%D9%85%D8%A7%D9%85",
    "languageKind": "arabic",
    "publisher": "دار صادر",
  },
  "al-hamasa": {
    "pdfUrl": "https://archive.org/download/1-1955_202107/%D9%8A%20%D8%A7%D9%84%D9%85%D8%A8%D9%87%D8%AC%20%D9%81%D9%8A%20%D8%AA%D9%81%D8%B3%D9%8A%D8%B1%20%D8%A7%D8%B3%D9%85%D8%A7%D8%A1%20%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1%20%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%A7%D9%84%D8%AD%D9%85%D8%A7%D8%B3%D8%A9%20-%20%D9%85%D8%B7%D8%A8%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AA%D8%B1%D9%82%D9%8A%20-%201929_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار ابن الجوزي",
    "sizeLabel": "2.9 MB"
  },
  "al-imta-wal-muanasa": {
    "pdfUrl": "https://archive.org/download/20200809_20200809_1950/%D8%A7%D9%84%D8%A5%D9%85%D8%AA%D8%A7%D8%B9%20%D9%88%D8%A7%D9%84%D9%85%D8%A4%D8%A7%D9%86%D8%B3%D8%A9_text.pdf",
    "languageKind": "arabic",
    "publisher": "Kunūz al-Maʻrifah",
    "sizeLabel": "21.6 MB"
  },
  "al-muqabasat": {
    "pdfUrl": "https://archive.org/download/AAskZad-1154608/Book%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%A8%D8%B3%D8%A7%D8%AA%20%5B1154608%5D%20---%20%D8%A3%D8%A8%D9%88%20%D8%AD%D9%8A%D8%A7%D9%86%20%D8%A7%D9%84%D8%AA%D9%88%D8%AD%D9%8A%D8%AF%D9%8A%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%AD%D8%B3%D9%86%20%D8%A7%D9%84%D8%B3%D9%86%D8%AF%D9%88%D8%A8%D9%8A%20%28%D8%AA%D8%AD%D9%82%D9%8A%D9%82%29.pdf",
    "languageKind": "arabic",
    "publisher": "آفاق",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/05/22-402.jpg",
    "sizeLabel": "8.6 MB"
  },
  "ihya-ulum-al-din": {
    "pdfUrl": "https://archive.org/download/phptop_gmail/%D8%A5%D8%AD%D9%8A%D8%A7%D8%A1%20%D8%B9%D9%84%D9%88%D9%85%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "دار المعرفة",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/07/22-7.png",
    "sizeLabel": "17.5 MB"
  },
  "al-munqidh-min-al-dalal": {
    "pdfUrl": "https://archive.org/download/almon9id_mina_dalal/%D8%A7%D9%84%D9%85%D9%86%D9%82%D8%B0%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B6%D9%84%D8%A7%D9%84.pdf",
    "languageKind": "arabic",
    "publisher": "دار المنهاج",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22-84.jpg",
    "sizeLabel": "331 KB"
  },
  "fasl-al-maqal": {
    "pdfUrl": "https://archive.org/download/fasl_lma9al_fima_bayna_chari3a/%D9%81%D8%B5%D9%84%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D9%84%20%D9%88%D8%AA%D9%82%D8%B1%D9%8A%D8%B1%20%D9%85%D8%A7%D8%A8%D9%8A%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D8%B9%D8%A9%20%D9%88%D8%A7%D9%84%D8%AD%D9%83%D9%85%D8%A9%20%D9%85%D9%86%20%D8%A7%D9%84%D8%A5%D8%AA%D8%B5%D8%A7%D9%84_text.pdf",
    "languageKind": "arabic",
    "publisher": "E.J. Brill",
    "sizeLabel": "2.6 MB"
  },
  "tahafut-al-tahafut": {
    "pdfUrl": "https://archive.org/download/20200920_20200920_1327/%D8%AA%D9%87%D8%A7%D9%81%D8%AA%20%D8%A7%D9%84%D8%AA%D9%87%D8%A7%D9%81%D8%AA.pdf",
    "languageKind": "arabic",
    "publisher": "Independently published",
    "sizeLabel": "4.7 MB"
  },
  "takhlis-al-ibriz": {
    "pdfUrl": "https://archive.org/download/adelbelkheiri_gmail_20130901_1356/%D8%AA%D8%AE%D9%84%D9%8A%D8%B5%20%D8%A7%D9%84%D8%A5%D8%A8%D8%B1%D9%8A%D8%B2%20%D9%81%D9%8A%20%D8%AA%D9%84%D8%AE%D9%8A%D8%B5%20%D8%A8%D8%A7%D8%B1%D9%8A%D8%B2.pdf",
    "languageKind": "arabic",
    "publisher": "Muṣṭafá al-Bābī al-Ḥalabī wa-Alwāduh",
    "coverSrc": "https://downloads.hindawi.org/covers/svg/270x360/46205086.svg?v=5",
    "sizeLabel": "1.2 MB"
  },
  "al-murshid-al-amin": {
    "pdfUrl": "https://archive.org/download/elshandawily13832/%D8%A7%D9%84%D9%85%D8%B1%D8%B4%D8%AF%20%D8%A7%D9%84%D8%A7%D9%85%D9%8A%D9%86%20%D9%84%D9%84%D8%A8%D9%86%D8%A7%D8%AA%20%D9%88%20%D8%A7%D9%84%D8%A8%D9%86%D9%8A%D9%86%20-%20%D8%B1%D9%81%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B7%D9%87%D8%B7%D8%A7%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "11.1 MB"
  },
  "zaynab-haykal": {
    "pdfUrl": "https://archive.org/download/AAskZad-1252808/Book%20%D8%B2%D9%8A%D9%86%D8%A8%20%5B1252808%5D%20---%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%87%D9%8A%D9%83%D9%84%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Hādī lil-Ṭibāʻah wa-al-Nashr wa-al-Tawzīʻ",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/11/22-592.jpg",
    "sizeLabel": "41.7 MB"
  },
  "hayat-muhammad": {
    "pdfUrl": "https://archive.org/download/AAskZad-1238408/Book%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D9%85%D8%AD%D9%85%D8%AF%20%5B1238408%5D%20---%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%AD%D8%B3%D9%8A%D9%86%20%D9%87%D9%8A%D9%83%D9%84%20%28%D9%85%D8%A4%D9%84%D9%81%29.pdf",
    "languageKind": "arabic",
    "publisher": "Muʼassasat al-Intishār al-ʻArabī",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22-5.png",
    "sizeLabel": "49.9 MB"
  },
  "unshudat-al-matar": {
    "pdfUrl": "https://ar.wikisource.org/api/rest_v1/page/pdf/%D8%A3%D9%86%D8%B4%D9%88%D8%AF%D8%A9_%D8%A7%D9%84%D9%85%D8%B7%D8%B1",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-411.png"
  },
  "manzil-al-aqnan": {
    "pdfUrl": "https://archive.org/download/lis01800/lis01800_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2019/09/22-4.png",
    "sizeLabel": "1.0 MB"
  },
  "ashiqat-al-layl": {
    "pdfUrl": "https://archive.org/download/the-nights-lover/The%20Nights%20Lover_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "3.7 MB"
  },
  "qadaya-al-shir-al-muasir": {
    "pdfUrl": "https://archive.org/download/elshandawily12804/%D9%82%D8%B6%D8%A7%D9%8A%D8%A7%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%20%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B5%D8%B1%20-%20%D9%86%D8%A7%D8%B2%D9%83%20%D8%A7%D9%84%D9%85%D9%84%D8%A7%D8%A6%D9%83%D8%A9_text.pdf",
    "languageKind": "arabic",
    "sizeLabel": "5.3 MB"
  },
  "al-ard-al-sharqawi": {
    "pdfUrl": "https://archive.org/download/elshandawily793/%20%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B1%D8%B6-%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D8%A7%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "al-Ṭayyib ʻAwaḍ ʻAbd al-Ḥalīm",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/6037287.jpg",
    "sizeLabel": "4.7 MB"
  },
  "al-husayn-thairan": {
    "pdfUrl": "https://archive.org/download/Heliopolis1957_gmail_20180330_1617/%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D8%A7%D9%88%D9%8A%20%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86%20%D8%AB%D8%A7%D8%A6%D8%B1%D8%A7.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/4100.jpg",
    "sizeLabel": "3.5 MB"
  },
  "al-zayni-barakat": {
    "pdfUrl": "https://archive.org/download/diwan_20170920_1200/%D8%A7%D9%84%D8%B2%D9%8A%D9%86%D9%8A%20%D8%A8%D8%B1%D9%83%D8%A7%D8%AA_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Badawī lil-Nashr wa-al-Tawzīʻ",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2023/10/22-415.jpg",
    "sizeLabel": "8.8 MB"
  },
  "al-tajalliyat": {
    "pdfUrl": "https://archive.org/download/20260516_20260516_1327/%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%AA%D8%AC%D9%84%D9%8A%D8%A7%D8%AA%20%23%20%D8%AC%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%BA%D9%8A%D8%B7%D8%A7%D9%86%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Islam International Publications Limited",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/09/22-1.jpg",
    "sizeLabel": "5.5 MB"
  },
  "al-mutashael": {
    "pdfUrl": "https://archive.org/download/moharram1000_gmail_20171107_1751/%D8%A7%D9%84%D9%85%D8%AA%D8%B4%D8%A7%D8%A6%D9%84%20%D9%84%D9%80%20%D8%A7%D9%85%D9%8A%D9%84%20%D8%AD%D8%A8%D9%8A%D8%A8%D9%8A.pdf",
    "languageKind": "arabic",
    "publisher": "Nashr-i Nūn",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/06/33-6.png",
    "sizeLabel": "4.9 MB"
  },
  "sudasiyyat-al-ayyam-al-sitta": {
    "pdfUrl": "https://foulabook.com/storage/book/92713.Foulabook.com.2018-02-23.1519399420.pdf",
    "languageKind": "arabic",
    "publisher": "دار الجليل للطباعة والنشر",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2019/12/22-21.jpg"},
  "mudun-al-milh": {
    "pdfUrl": "https://archive.org/download/02_20260327_202603/%D9%85%D8%AF%D9%86%20%D8%A7%D9%84%D9%85%D9%84%D8%AD%2002%20%D8%A7%D9%84%D8%A7%D8%AE%D8%AF%D9%88%D8%AF%20%23%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D9%85%D9%86%D9%8A%D9%81_text.pdf",
    "languageKind": "arabic",
    "publisher": "Al-Muʼassasah al-ʻArabīyah lil-Dirāsāt wa-al-Nashr",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/booksstream.Com_R550.jpg",
    "sizeLabel": "15.3 MB"
  },
  "sharq-al-mutawassit": {
    "pdfUrl": "https://archive.org/download/20260327_20260327_0920/%D8%B4%D8%B1%D9%82%20%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%B3%D8%B7%20%23%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D9%85%D9%86%D9%8A%D9%81.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Janūb",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-694.png",
    "sizeLabel": "3.2 MB"
  },
  "bab-al-shams": {
    "pdfUrl": "https://archive.org/download/bas-2/Bas-2.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/01/22-387.jpg",
    "sizeLabel": "7.9 MB"
  },
  "mamlakat-al-ghuraba": {
    "pdfUrl": "https://archive.org/download/Eng-books/Khoury%2C%20Elias%20-%20Kingdom%20of%20Strangers%2C%20The%20%28Arkansas%2C%201996%29.pdf",
    "languageKind": "english",
    "publisher": "دار الآداب",
    "sizeLabel": "1.3 MB",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/12/22-681.jpg"
  },
  "aghani-mihyar-al-dimashqi": {
    "pdfUrl": "https://archive.org/download/1_20251008_202510/%D8%A7%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D9%8A%D8%A9%201.pdf",
    "languageKind": "arabic",
    "sizeLabel": "5.5 MB",
    "publisher": "دار العودة",
  },
  "al-thabit-wal-mutahawwil": {
    "pdfUrl": "https://archive.org/download/thabit-wal-motahawil-adoniss/%D8%A7%D9%84%D8%AB%D8%A7%D8%A8%D8%AA%20%D9%88%D8%A7%D9%84%D9%85%D8%AA%D8%AD%D9%88%D9%84%20-%20%D8%A3%D8%AF%D9%88%D9%86%D9%8A%D8%B3%20-%D8%A7%D9%84%D8%AC%D8%B2%D8%A1%204_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Bidāyah Nāshirūn wa-Muwazziʻūn",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/12/22-1324.jpg",
    "sizeLabel": "9.0 MB"
  },
  "crime-and-punishment": {
    "pdfUrl": "https://archive.org/download/AAskZad-1251936/Book%20%D8%A7%D9%84%D8%AC%D8%B1%D9%8A%D9%85%D8%A9%20%D9%88%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%A8%20%5B1251936%5D%20---%20%D9%81%D9%8A%D8%AF%D9%88%D8%B1%20%D8%AF%D9%88%D8%B3%D8%AA%D9%88%D9%8A%D9%81%D8%B3%D9%83%D9%8A%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D9%86%D8%B3%D9%8A%D9%85%20%D9%88%D8%A7%D9%83%D9%8A%D9%85%20%D9%8A%D8%A7%D8%B2%D8%AC%D9%89%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29_%D9%85%D9%85%D8%AF%D9%88%D8%AD%20%D8%A3%D8%A8%D9%88%20%D8%A7%D9%84%D9%88%D9%8A%20%28%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "Fernando Pereira",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-432.jpg",
    "sizeLabel": "4.1 MB"
  },
  "brothers-karamazov": {
    "pdfUrl": "https://archive.org/download/The_Brothers_Karamazov/%D8%A7%D9%84%D8%A5%D8%AE%D9%88%D8%A9%20%D9%83%D8%A7%D8%B1%D8%A7%D9%85%D8%A7%D8%B2%D9%88%D9%81%20-%20%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "Brooking International",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-101.png",
    "sizeLabel": "8.6 MB"
  },
  "war-and-peace": {
    "pdfUrl": "https://archive.org/download/p7q09810/p7q09810_text.pdf",
    "languageKind": "arabic",
    "publisher": "Rosebud Publishing",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/2249.jpg",
    "sizeLabel": "37.7 MB"
  },
  "anna-karenina": {
    "pdfUrl": "https://archive.org/download/123boukrika44_maktoob_20140110_1505/%D8%A2%D9%86%D8%A7%20%D9%83%D8%A7%D8%B1%D9%86%D9%8A%D9%86%D8%A7%20-%20%D8%AA%D9%88%D9%84%D8%B3%D8%AA%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Editores mexicanos unidos",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/booksstream.Com_M04R.jpg",
    "sizeLabel": "16.4 MB"
  },
  "great-expectations": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Great_Expectations_%281890%29",
    "languageKind": "original",
    "publisher": "Macmillan Collector's Library",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/06/22-825.jpg"
  },
  "a-tale-of-two-cities": {
    "pdfUrl": "https://archive.org/download/active_201810/%D9%82%D8%B5%D8%A9%20%D9%85%D8%AF%D9%8A%D9%86%D8%AA%D9%8A%D9%86%20-%20%D8%AA%D8%B4%D8%A7%D8%B1%D9%84%D8%B2%20%D8%AF%D9%8A%D9%83%D9%86%D8%B2.pdf",
    "languageKind": "arabic",
    "publisher": "E.P. Dutton & co., inc.",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/591714026.jpg",
    "sizeLabel": "8.1 MB"
  },
  "les-miserables": {
    "pdfUrl": "https://archive.org/download/AAskZad-1237880/Book%20%D8%A7%D9%84%D8%A8%D8%A4%D8%B3%D8%A7%D8%A1%20%5B1237880%5D%20---%20%D9%81%D9%8A%D9%83%D8%AA%D9%88%D8%B1%20%D9%87%D9%88%D8%AC%D9%88%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%B3%D8%A7%D9%85%D9%8A%20%D8%A7%D9%84%D8%AF%D8%B1%D9%88%D8%A8%D9%8A%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "Zhong yang bian yi chu ban she",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/rapee3-c40fb865c5.jpg",
    "sizeLabel": "6.6 MB"
  },
  "hunchback-of-notre-dame": {
    "pdfUrl": "https://archive.org/download/elshandawily4070/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A3%D8%AD%D8%AF%D8%A8%20%D9%86%D9%88%D8%AA%D8%B1%D8%AF%D8%A7%D9%85%20-%20%D9%81%D9%8A%D9%83%D8%AA%D9%88%D8%B1%20%D9%87%D9%8A%D8%AC%D9%88_text.pdf",
    "languageKind": "arabic",
    "publisher": "Printed by R. Coulouma for the members of the Limited Editions Club",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22-196.png",
    "sizeLabel": "13.1 MB"
  },
  "one-hundred-years-of-solitude": {
    "pdfUrl": "https://archive.org/download/elshandawily6112/%D9%85%D8%A6%D8%A9%20%D8%B9%D8%A7%D9%85%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B9%D8%B2%D9%84%D8%A9%20-%20%D8%BA%D8%A7%D8%A8%D8%B1%D9%8A%D9%8A%D9%84%20%D8%BA%D8%A7%D8%B1%D8%B3%D9%8A%D8%A7%20%D9%85%D8%A7%D8%B1%D9%83%D9%8A%D8%B2.pdf",
    "languageKind": "arabic",
    "publisher": "Penguin Random House",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/01/22-63.jpg",
    "sizeLabel": "8.0 MB"
  },
  "love-in-the-time-of-cholera": {
    "pdfUrl": "https://archive.org/download/elshandawily6089/%D8%A7%D9%84%D8%AD%D8%A8%20%D9%81%D9%8A%20%D8%B2%D9%85%D9%86%20%D8%A7%D9%84%D9%83%D9%88%D9%84%D9%8A%D8%B1%D8%A7%20-%20%D8%AC%D8%A7%D8%A8%D8%B1%D9%8A%D9%84%20%D8%B9%D8%A7%D8%B1%D8%B3%D9%8A%D8%A7%20%D9%85%D8%A7%D8%B1%D9%83%D9%8A%D8%B2_text.pdf",
    "languageKind": "arabic",
    "publisher": "Knopf",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/RewaeatA-12.jpg",
    "sizeLabel": "8.6 MB"
  },
  "the-metamorphosis": {
    "pdfUrl": "https://archive.org/download/chakrounfakher_yahoo_Pdf_201610/%D8%A7%D9%84%D9%85%D8%B3%D8%AE%20%D9%84%D9%83%D8%A7%D9%81%D9%83%D8%A7.pdf.pdf",
    "languageKind": "arabic",
    "publisher": "Floating Press, The",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/01/22-27.png",
    "sizeLabel": "3.1 MB"
  },
  "the-trial": {
    "pdfUrl": "https://archive.org/download/elshandawily4127/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%83%D9%85%D8%A9%20-%20%D9%81%D8%B1%D8%A7%D9%86%D8%B2%20%D9%83%D8%A7%D9%81%D9%83%D8%A7_text.pdf",
    "languageKind": "arabic",
    "publisher": "F. Pustet",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-168.jpg",
    "sizeLabel": "19.4 MB"
  },
  "the-stranger": {
    "pdfUrl": "https://archive.org/download/20210125_20210125_1200/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%BA%D8%B1%D9%8A%D8%A8%20-%20%D8%A3%D9%84%D8%A8%D9%8A%D8%B1%20%D9%83%D8%A7%D9%85%D9%88%20_text.pdf",
    "languageKind": "arabic",
    "publisher": "Fackelverlag",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/2231.jpg",
    "sizeLabel": "16.6 MB"
  },
  "the-plague": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-202061/202061%20-%20%D8%A7%D9%84%D8%B7%D8%A7%D8%B9%D9%88%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "المؤسسة المصرية العامة للتاليف و الترجمة و الطباعة و النشر",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/33-12.png",
    "sizeLabel": "7.6 MB"
  },
  "nineteen-eighty-four": {
    "pdfUrl": "https://archive.org/download/houssam_2008_yahoo_1984/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%201984.pdf",
    "languageKind": "arabic",
    "publisher": "Editorium, The",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/157555492.jpg",
    "sizeLabel": "6.0 MB"
  },
  "animal-farm": {
    "pdfUrl": "https://archive.org/download/ssssak_95_msn/%D9%85%D8%B2%D8%B1%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AD%D9%8A%D9%88%D8%A7%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "Penguin Random House",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/a3ac08e1-9ff3-45cb-8369-833e828a1e6e.png",
    "sizeLabel": "3.1 MB"
  },
  "the-old-man-and-the-sea": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-132175/132175%20-%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D9%88%D8%A7%D9%84%D8%A8%D8%AD%D8%B1_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار العلم للملايين",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/22-116.jpg",
    "sizeLabel": "3.7 MB"
  },
  "a-farewell-to-arms": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/A_Farewell_to_Arms",
    "languageKind": "original",
    "publisher": "Scribners",
  },
  "mrs-dalloway": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Mrs._Dalloway",
    "languageKind": "original",
    "publisher": "Svjetlost Izdavac̆ko Preduzeće",
  },
  "to-the-lighthouse": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/To_the_Lighthouse",
    "languageKind": "original",
    "publisher": "Quality Paperback Book Club",
  },
  "ward-no-6": {
    "pdfUrl": "https://archive.org/download/6_20250803_202508/%D8%B9%D9%86%D8%A8%D8%B1%20%D8%B1%D9%82%D9%85%206%20-%20%D8%A3%D9%86%D8%B7%D9%88%D9%86%20%D8%AA%D8%B4%D9%8A%D8%AE%D9%88%D9%81.pdf",
    "languageKind": "arabic",
    "publisher": "Gallimard",
    "coverSrc": "https://downloads.hindawi.org/covers/svg/270x360/13638464.svg?v=5",
    "sizeLabel": "7.0 MB"
  },
  "my-name-is-red": {
    "pdfUrl": "https://archive.org/download/elshandawily4071/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D8%B3%D9%85%D9%8A%20%D8%A3%D8%AD%D9%85%D8%B1%20-%20%D8%A3%D9%88%D8%B1%D9%87%D8%A7%D9%86%20%D8%A8%D8%A7%D9%85%D9%88%D9%82_text.pdf",
    "languageKind": "arabic",
    "publisher": "Editorial Galaxia, S.A.",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/CjPBWUQ.jpg",
    "sizeLabel": "12.2 MB"
  },
  "snow-pamuk": {
    "pdfUrl": "https://archive.org/download/abeer_20151230/%D8%AB%D9%84%D8%AC%20.%D8%A3%D9%88%D8%B1%D9%87%D8%A7%D9%86%20%D8%A8%D8%A7%D9%85%D9%88%D9%82_text.pdf",
    "languageKind": "arabic",
    "publisher": "BFI Pub.",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/Booksstream_k33_imgH166.jpg",
    "sizeLabel": "34.9 MB"
  },
  "unbearable-lightness-of-being": {
    "pdfUrl": "https://archive.org/download/elshandawily4189/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D9%83%D8%A7%D8%A6%D9%86%20%D9%84%D8%A7%20%D8%AA%D8%AD%D8%AA%D9%85%D9%84%20%D8%AE%D9%81%D8%AA%D9%87%20-%20%D9%85%D9%8A%D9%84%D8%A7%D9%86%20%D9%83%D9%88%D9%86%D8%AF%D9%8A%D8%B1%D8%A7_text.pdf",
    "languageKind": "arabic",
    "publisher": "Fischer (Tb.), Frankfurt",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/01/22-16.png",
    "sizeLabel": "8.6 MB"
  },
  "the-ignorance-kundera": {
    "pdfUrl": "https://archive.org/download/elshandawily6512/%D8%A7%D9%84%D8%AC%D9%87%D9%84%20-%20%D9%85%D9%8A%D9%84%D8%A7%D9%86%20%D9%83%D9%88%D9%86%D8%AF%D9%8A%D8%B1%D8%A7.pdf",
    "languageKind": "arabic",
    "publisher": "Perennial",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/01/22-18.png",
    "sizeLabel": "2.9 MB"
  },
  "sorrows-of-young-werther": {
    "pdfUrl": "https://archive.org/download/00074962bsb/00074962bsb_text.pdf",
    "languageKind": "original",
    "publisher": "الأهلية",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/07/22-61.png",
    "sizeLabel": "6.6 MB"
  },
  "letter-from-an-unknown-woman": {
    "pdfUrl": "https://archive.org/download/ktp2019-bk1207/ktp2019-bk1207.pdf",
    "languageKind": "arabic",
    "publisher": "مسكيلياني للنشر والتوزيع",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2018/03/22.jpg",
    "sizeLabel": "2.8 MB"
  },
  "hamlet": {
    "pdfUrl": "https://archive.org/download/20261014_20261014_0410/%D9%87%D8%A7%D9%85%D9%84%D8%AA%20%23%20%D9%88%D9%84%D9%8A%D9%85%20%D8%B4%D9%83%D8%B3%D8%A8%D9%8A%D8%B1%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%AC%D8%A8%D8%B1%D8%A7%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%AC%D8%A8%D8%B1%D8%A7%20%23%20%D8%A7%D9%84%D9%85%D8%A4%D8%B3%D8%B3%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9%20%D9%84%D9%84%D8%AF%D8%B1%D8%A7%D8%B3%D8%A7%D8%AA%20%D9%88%D8%A7%D9%84%D9%86%D8%B4%D8%B1%20..pdf",
    "languageKind": "arabic",
    "publisher": "Printed by R. Young for Iohn Smethwicke, and are to be sold at his shop in Saint Dunstans Church-yard in Fleet-stteet [sic], under the Diall",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/booksstream.Com_RM48.jpg",
    "sizeLabel": "3.8 MB"
  },
  "macbeth": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Macbeth_%28Shakespeare%29",
    "languageKind": "original",
    "publisher": "دار سامح",
  },
  "king-lear": {
    "pdfUrl": "https://archive.org/download/20261012_20261012_2346/%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%84%D9%8A%D8%B1%20%23%20%D9%88%D9%84%D9%8A%D9%85%20%D8%B4%D9%83%D8%B3%D8%A8%D9%8A%D8%B1%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%AC%D9%84%D8%A7%D9%84%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%23%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%D8%A9%20%D9%84%D9%84%D9%83%D8%AA%D8%A8%20%D9%88%D8%A7%D9%84%D9%86%D8%B4%D8%B1%20._text.pdf",
    "languageKind": "arabic",
    "publisher": "E.P. Dutton & co., inc.",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/22-32.png",
    "sizeLabel": "3.0 MB"
  },
  "oedipus-rex": {
    "pdfUrl": "https://archive.org/download/Oedipus.Rex.Sophocles.trans.Watling/Oedipus.Rex_Sophocles%5Btrans.Watling%5D.pdf",
    "languageKind": "original",
    "publisher": "Printed for Bernard Lintott, at the Cross-Keys between the two Temple Gates in Fleet-street",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-437.jpg",
    "sizeLabel": "770 KB"
  },
  "antigone": {
    "pdfUrl": "https://archive.org/download/Shando845/%D8%B3%D9%88%D9%81%D9%88%D9%83%D9%84%D9%8A%D8%B3%20%20%D8%A3%D9%86%D8%AA%D9%8A%D8%AC%D9%88%D9%86%D8%A9%20%20_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/12/22-1328.jpg",
    "sizeLabel": "937 KB"
  },
  "a-dolls-house": {
    "pdfUrl": "https://archive.org/download/AAskZad-1292396/Book%20%D8%A8%D9%8A%D8%AA%20%D8%A7%D9%84%D8%AF%D9%85%D9%8A%D8%A9%20%5B1292396%5D%20---%20%D9%87%D9%86%D8%B1%D9%8A%D9%83%20%D8%A5%D8%A8%D8%B3%D9%86%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A3%D8%B3%D8%A7%D9%85%D8%A9%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "Reclam",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/07/144bc636-a0fb-48e3-9113-a60b128a13e8.jpg",
    "sizeLabel": "7.3 MB"
  },
  "an-enemy-of-the-people": {
    "pdfUrl": "https://archive.org/download/AAskZad-1262002/Book%20%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%B9%D8%AF%D9%88%20%D8%A7%D9%84%D8%B4%D8%B9%D8%A8%20%5B1262002%5D%20---%20%D9%87%D9%86%D8%B1%D9%8A%D9%83%20%D8%A5%D8%A8%D8%B3%D9%86%20%28%D9%85%D8%A4%D9%84%D9%81%29_%D8%A3%D8%B3%D8%A7%D9%85%D8%A9%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%28%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%29.pdf",
    "languageKind": "arabic",
    "publisher": "الأهلية",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/07/22-23.jpg",
    "sizeLabel": "1.2 MB"
  },
  "waiting-for-godot": {
    "pdfUrl": "https://archive.org/download/SamuelBeckett_En-attendant-Godot/SamuelBeckett-EnAttendantGodot.pdf",
    "languageKind": "original",
    "publisher": "نينوى",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/07/22-21.jpg",
    "sizeLabel": "9.3 MB"
  },
  "endgame-beckett": {
    "pdfUrl": "https://archive.org/download/Shando520/%20%20%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D9%86%D9%87%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D9%84%D8%B9%D8%A8%D8%A9%20%20.pdf",
    "languageKind": "arabic",
    "publisher": "Grove Pr",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-97.jpg",
    "sizeLabel": "868 KB"
  },
  "mother-courage": {
    "pdfUrl": "https://archive.org/download/masrahiaat-elshandawily0194/%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D8%B3%D8%B1%D8%AD%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%20%D9%85%D9%86%20%D8%A7%D9%84%D8%B9%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D9%85%D8%AE%D8%AA%D8%A7%D8%B1%D8%A9%20%D8%A8%D8%B1%D8%AA%D9%88%D9%84%D8%AA%20%D8%A8%D8%B1%D9%8A%D8%B4%D8%AA%203.pdf",
    "languageKind": "arabic",
    "publisher": "المجلس الوطني للثقافة والفنون والآداب",
    "sizeLabel": "4.5 MB"
  },
  "life-of-galileo": {
    "pdfUrl": "https://archive.org/download/Masrahiaat-ELshandawily0167/%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D8%B3%D8%B1%D8%AD%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%D9%8A%20%D8%B7%D8%A8%D9%88%D9%84%20%D9%81%D9%8A%20%D8%A7%D9%84%D9%84%D9%8A%D9%84%20%2C%20%D8%AD%D9%8A%D8%A7%D8%A9%20%D8%AC%D8%A7%D9%84%D9%84%D9%8A%D9%88%20%D8%A8%D8%B1%D8%AA%D9%88%D9%84%D8%AA%20%D8%A8%D8%B1%D8%B4%D8%AA.pdf",
    "languageKind": "arabic",
    "publisher": "المجلس الوطني للثقافة والفنون والآداب",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/07/22-2-206x300.gif",
    "sizeLabel": "3.7 MB"
  },
  "the-miser": {
    "pdfUrl": "https://archive.org/download/1951-./%D9%85%D8%B3%D8%B1%D8%AD%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A8%D8%AE%D9%8A%D9%84%20%23%20%D9%85%D9%88%D9%84%D9%8A%D9%8A%D8%B1%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%A5%D9%84%D9%8A%D8%A7%D8%B3%20%D8%A3%D8%A8%D9%88%20%D8%B4%D8%A8%D9%83%D8%A9%20%23%20%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%B5%D8%A7%D8%AF%D8%B1%201951%20._text.pdf",
    "languageKind": "arabic",
    "publisher": "Larousse-Bordas",
    "sizeLabel": "1.5 MB"
  },
  "tartuffe": {
    "pdfUrl": "https://archive.org/download/elshandawily6460/%D8%B7%D8%B1%D8%B7%D9%88%D9%81%20-%20%D9%85%D9%88%D9%84%D9%8A%D9%8A%D8%B1.pdf",
    "languageKind": "arabic",
    "publisher": "Dover Publications",
    "sizeLabel": "2.1 MB"
  },
  "the-cherry-orchard": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-141057/141057%20-%20%D8%A8%D8%B3%D8%AA%D8%A7%D9%86%20%D8%A7%D9%84%D9%83%D8%B1%D8%B2_text.pdf",
    "languageKind": "arabic",
    "publisher": "مكتبة النهضة المصرية",
    "coverSrc": "https://downloads.hindawi.org/covers/svg/270x360/74869130.svg?v=5",
    "sizeLabel": "2.4 MB"
  },
  "the-republic": {
    "pdfUrl": "https://archive.org/download/20221105_20221105_1601/%D8%A3%D9%81%D9%84%D8%A7%D8%B7%D9%88%D9%86%20-%20%D8%AC%D9%85%D9%87%D9%88%D8%B1%D9%8A%D8%A9%20%D8%A3%D9%81%D9%84%D8%A7%D8%B7%D9%88%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "Bibliopolis",
    "sizeLabel": "7.0 MB"
  },
  "the-symposium": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-107562/107562%20-%20%D8%A7%D9%84%D9%85%D8%A3%D8%AF%D8%A8%D8%A9%20-%20%D9%81%D9%84%D8%B3%D9%81%D8%A9%20%D8%A7%D9%84%D8%AD%D8%A8_text.pdf",
    "languageKind": "arabic",
    "publisher": "دار المعارف",
    "sizeLabel": "3.3 MB"
  },
  "nicomachean-ethics": {
    "pdfUrl": "https://archive.org/download/AristotlesNicomacheanEthics/Aristotles%20-%20Nicomachean%20Ethics.pdf",
    "languageKind": "original",
    "sizeLabel": "4.4 MB"
  },
  "poetics-aristotle": {
    "pdfUrl": "https://archive.org/download/20191222/%D9%81%D9%86%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%20%D8%A3%D8%B1%D8%B3%D8%B7%D9%88%20%D8%AA%D8%AD%D9%82%D9%8A%D9%82%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A8%D8%AF%D9%88%D9%8A.pdf",
    "languageKind": "arabic",
    "sizeLabel": "8.3 MB"
  },
  "thus-spoke-zarathustra": {
    "pdfUrl": "https://archive.org/download/20261028_20261028_1932/%D9%87%D9%83%D8%B0%D8%A7%20%D8%AA%D9%83%D9%84%D9%85%20%D8%B2%D8%B1%D8%A7%D8%AF%D8%B4%D8%AA.pdf",
    "languageKind": "arabic",
    "publisher": "T.F. Unwin",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/Thus-Spoke-Zarathustra-Nietzsche.jpg",
    "sizeLabel": "9.5 MB"
  },
  "beyond-good-and-evil": {
    "pdfUrl": "https://archive.org/download/elshandawily6626/%D9%85%D8%A7%20%D9%88%D8%B1%D8%A7%D8%A1%20%D8%A7%D9%84%D8%AE%D9%8A%D8%B1%20%D9%88%D8%A7%D9%84%D8%B4%D8%B1-%20%D9%81%D8%B1%D9%8A%D8%AF%D9%8A%D8%B1%D9%83%20%D9%86%D9%8A%D8%AA%D8%B4%D9%87.pdf",
    "languageKind": "arabic",
    "publisher": "Independently Published",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/01/22-912.jpg",
    "sizeLabel": "4.6 MB"
  },
  "world-as-will-and-representation": {
    "pdfUrl": "https://archive.org/download/bub_gb_tfOsreM1UnIC/bub_gb_tfOsreM1UnIC.pdf",
    "languageKind": "original",
    "publisher": "Trübner & Co.",
    "sizeLabel": "31.5 MB"
  },
  "essays-and-aphorisms": {
    "pdfUrl": "https://archive.org/download/counselsmaximsbe0000scho/counselsmaximsbe0000scho.pdf",
    "languageKind": "original",
    "publisher": "London, S. Sonnenschein & Co",
    "sizeLabel": "8.3 MB"
  },
  "being-and-nothingness": {
    "pdfUrl": "https://archive.org/download/20261010_20261010_1555/%D8%A7%D9%84%D9%88%D8%AC%D9%88%D8%AF%20%D9%88%D8%A7%D9%84%D8%B9%D8%AF%D9%85%20%D8%8C%20%D8%A8%D8%AD%D8%AB%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A3%D9%86%D8%B7%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7%20%D8%A7%D9%84%D8%B8%D8%A7%D9%87%D8%B1%D8%AA%D9%8A%D8%A9%20%23%23%20%D8%AC%D8%A7%D9%86%20%D8%A8%D9%88%D9%84%20%D8%B3%D8%A7%D8%B1%D8%AA%D8%B1%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A8%D8%AF%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Rowohlt",
    "sizeLabel": "30.1 MB"
  },
  "existentialism-is-a-humanism": {
    "pdfUrl": "https://archive.org/download/elshandawily5560/%20%D8%A7%D9%84%D9%88%D8%AC%D9%88%D8%AF%D9%8A%D8%A9%20%D9%85%D8%B0%D9%87%D8%A8%20%D8%A5%D9%86%D8%B3%D8%A7%D9%86%D9%8A%20-%20%D8%AC%D8%A7%D9%86%20%D8%A8%D9%88%D9%84%20%D8%B3%D8%A7%D8%B1%D8%AA%D8%B1_text.pdf",
    "languageKind": "arabic",
    "publisher": "Nagel",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2017/03/22-20.png",
    "sizeLabel": "2.3 MB"
  },
  "discourse-on-the-method": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-018634/018634%20-%20%D9%85%D9%82%D8%A7%D9%84%20%D8%B9%D9%86%20%D8%A7%D9%84%D9%85%D9%86%D9%87%D8%AC_text.pdf",
    "languageKind": "arabic",
    "publisher": "الهيئة المصرية العامة للكتاب",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/05/22-230.jpg",
    "sizeLabel": "5.1 MB"
  },
  "meditations-on-first-philosophy": {
    "pdfUrl": "https://archive.org/download/bub_gb_8E_Txzru5kcC/bub_gb_8E_Txzru5kcC.pdf",
    "languageKind": "original",
    "publisher": "sumtibus Friderici Knochii, & filii",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/11/22-708.jpg",
    "sizeLabel": "25.7 MB"
  },
  "the-divine-comedy": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Divina_Commedia",
    "languageKind": "original",
    "publisher": "Cambridge University Press",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-435.jpg"
  },
  "la-vita-nuova": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Vita_Nuova",
    "languageKind": "original",
    "publisher": "Società tipografico-Editrice nazionale",
  },
  "faust": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Goethe%27s_Faust_%28Taylor%29",
    "languageKind": "original",
    "publisher": "Bantam Classics",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/2236.jpg"
  },
  "west-eastern-divan": {
    "pdfUrl": "https://archive.org/download/20261012_202610/%D8%A7%D9%84%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%82%D9%8A%20%D9%84%D9%84%D9%85%D8%A4%D9%84%D9%81%20%D8%A7%D9%84%D8%BA%D8%B1%D8%A8%D9%8A%20%23%20%D9%8A%D9%88%D9%87%D8%A7%D9%86%20%D8%AC%D9%88%D8%AA%D9%87%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A8%D8%AF%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Gehenna Press",
    "sizeLabel": "12.0 MB"
  },
  "twenty-love-poems": {
    "pdfUrl": "https://archive.org/download/20240624_20240624_1827/%D8%B9%D8%B4%D8%B1%D9%88%D9%86%20%D9%82%D8%B5%D9%8A%D8%AF%D8%A9%20%D8%AD%D8%A8%20%D9%88%D8%A3%D8%BA%D9%86%D9%8A%D8%A9%20%D9%8A%D8%A7%D8%A6%D8%B3%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "Editores mexicanos unidos",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22-96.jpg",
    "sizeLabel": "209 KB"
  },
  "canto-general": {
    "pdfUrl": "https://archive.org/download/elshandawily4221/%D8%A7%D9%84%D9%86%D8%B4%D9%8A%D8%AF%20%D8%A7%D9%84%D8%B4%D8%A7%D9%85%D9%84%20-%20%D8%A8%D8%A7%D8%A8%D9%84%D9%88%20%D9%86%D9%8A%D8%B1%D9%88%D8%AF%D8%A7%20-%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%B5%D8%A7%D9%84%D8%AD%20%D8%B9%D9%84%D9%85%D8%A7%D9%86%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "International Publishers",
    "sizeLabel": "6.8 MB"
  },
  "gitanjali": {
    "pdfUrl": "https://archive.org/download/gitanjalisongoff00tagouoft/gitanjalisongoff00tagouoft.pdf",
    "languageKind": "original",
    "publisher": "Macmillan",
    "sizeLabel": "5.2 MB"
  },
  "stray-birds": {
    "pdfUrl": "https://archive.org/download/straybirds015459mbp/straybirds015459mbp.pdf",
    "languageKind": "original",
    "publisher": "Macmillan And Co.  Limited",
    "sizeLabel": "2.3 MB"
  },
  "the-flowers-of-evil": {
    "pdfUrl": "https://archive.org/download/youcef04/Azhar-alchar.pdf",
    "languageKind": "arabic",
    "publisher": "youcef123",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2023/10/22-436.jpg",
    "sizeLabel": "1.0 MB"
  },
  "paris-spleen": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-131582/131582_%D8%B3%D8%A3%D9%85_%D8%A8%D8%A7%D8%B1%D9%8A%D8%B3_%D9%82%D8%B5%D8%A7%D8%A6%D8%AF_%D9%86%D8%AB%D8%B1%D9%8A%D8%A9_%D9%82%D8%B5%D9%8A%D8%B1%D8%A9_text.pdf",
    "languageKind": "arabic",
    "publisher": "المجلس الاعلى للثقافة",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/11/22-710.jpg",
    "sizeLabel": "3.8 MB"
  },
  "masnavi": {
    "pdfUrl": "https://archive.org/download/masnavi-en/masnavi-en.pdf",
    "languageKind": "original",
    "publisher": "Bungāh-i Tarjamah va Nashr-i Kitāb-i Pārsah",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2023/10/22-822.jpg",
    "sizeLabel": "921 KB"
  },
  "divan-e-shams": {
    "pdfUrl": "https://archive.org/download/20251001_20251001_0409/%D9%82%D8%B5%D8%A7%D8%A6%D8%AF%20%D9%85%D8%AE%D8%AA%D8%A7%D8%B1%D8%A9%20%D9%85%D9%86%20%D8%AF%D9%8A%D9%88%D8%A7%D9%86%20%D8%B4%D9%85%D8%B3%20%D8%AA%D8%A8%D8%B1%D9%8A%D8%B2%D9%8A%20-%20%D9%86%D8%B3%D8%AE%D8%A9%20%D8%A3%D9%88%D9%84%D9%89%20-%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D8%B3%D8%B9%D9%8A%D8%AF%20%D8%AC%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%AF%D9%8A%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "ʻAbbās Ibn al-Dīn",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/05/22-375.jpg",
    "sizeLabel": "2.9 MB"
  },
  "the-confessions-rousseau": {
    "pdfUrl": "https://archive.org/download/7801801/%D8%A7%D9%84%D8%A7%D8%B9%D8%AA%D8%B1%D8%A7%D9%81%D8%A7%D8%AA%20-%20%D8%AC%D8%A7%D9%86%20%D8%AC%D8%A7%D9%83%20%D8%B1%D9%88%D8%B3%D9%88_text.pdf",
    "languageKind": "arabic",
    "publisher": "Hachette",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-21.jpg",
    "sizeLabel": "48.7 MB"
  },
  "reveries-of-a-solitary-walker": {
    "pdfUrl": "https://archive.org/download/bub_gb_w54zSTrOX1IC/bub_gb_w54zSTrOX1IC.pdf",
    "languageKind": "original",
    "publisher": "المركز القومي للترجمة",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-407.png",
    "sizeLabel": "14.4 MB"
  },
  "the-world-of-yesterday": {
    "pdfUrl": "https://archive.org/download/elshandawily6011/%D8%B9%D8%A7%D9%84%D9%85%20%D8%A7%D9%84%D8%A3%D9%85%D8%B3%20-%D8%B3%D8%AA%D9%8A%D9%81%D8%A7%D9%86%20%20%D8%AA%D8%B3%D9%81%D8%A7%D9%8A%D8%AC_text.pdf",
    "languageKind": "arabic",
    "publisher": "Hesperides Press",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/01/22-1028.jpg",
    "sizeLabel": "19.5 MB"
  },
  "my-childhood-gorky": {
    "pdfUrl": "https://archive.org/download/mychildhoo00gork/mychildhoo00gork.pdf",
    "languageKind": "original",
    "publisher": "الأهلية",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/10/22-225.jpg",
    "sizeLabel": "19.2 MB"
  },
  "my-universities-gorky": {
    "pdfUrl": "https://archive.org/download/in.ernet.dli.2015.201106/2015.201106.My-Apprenticeship_text.pdf",
    "languageKind": "original",
    "publisher": "Izdatelʹstvo \"Ė\"",
    "sizeLabel": "43.0 MB",
  },
  "the-diary-of-a-young-girl": {
    "pdfUrl": "https://archive.org/download/20260812_20260812_1525/%D9%8A%D9%88%D9%85%D9%8A%D8%A7%D8%AA%20%D8%A2%D9%86%20%D9%81%D8%B1%D8%A7%D9%86%D9%83.pdf",
    "languageKind": "arabic",
    "publisher": "Vallentine, Mitchell",
    "sizeLabel": "1.6 MB"
  },
  "a-moveable-feast": {
    "pdfUrl": "https://archive.org/download/elshandawily6815/%D9%88%D9%84%D9%8A%D9%85%D8%A9%20%D9%85%D8%AA%D9%86%D9%82%D9%84%D8%A9%20-%20%D8%A5%D8%B1%D9%86%D8%B3%D8%AA%20%D9%87%D9%85%D9%86%D8%BA%D9%88%D8%A7%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "Scribner Classics",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/8373.jpg",
    "sizeLabel": "10.0 MB"
  },
  "living-to-tell-the-tale": {
    "pdfUrl": "https://archive.org/download/20260417_20260417_0417/%D8%B9%D8%B4%D8%AA%20%D9%84%D8%A3%D8%B1%D9%88%D9%8A%20%23%20%D8%BA%D8%A7%D8%A8%D8%B1%D9%8A%D9%8A%D9%84%20%D8%BA%D8%A7%D8%B1%D8%B3%D9%8A%D8%A7%20%D9%85%D8%A7%D8%B1%D9%83%D9%8A%D8%B2_text.pdf",
    "languageKind": "arabic",
    "publisher": "Grupo Editorial Norma",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/5900728.jpg",
    "sizeLabel": "6.0 MB"
  },
  "istanbul-memories-and-the-city": {
    "pdfUrl": "https://archive.org/download/elshandawily7174/%D8%A7%D8%B3%D8%B7%D9%86%D8%A8%D9%88%D9%84%20%D8%A7%D9%84%D8%B0%D9%83%D8%B1%D9%8A%D8%A7%D8%AA%20%D9%88%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20-%20%D8%A3%D9%88%D8%B1%D9%87%D8%A7%D9%86%20%D8%A8%D8%A7%D9%85%D9%88%D9%82.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/22-95.jpg",
    "sizeLabel": "12.8 MB"
  },
  "i-confess-i-have-lived": {
    "pdfUrl": "https://alfredasis.cl/CONFIESOQUEHEVIVIDO.pdf",
    "languageKind": "original",
    "publisher": "Debolsillo",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-318.jpg",
    "sizeLabel": "2.2 MB"
  },
  "iliad": {
    "pdfUrl": "https://archive.org/download/20210208_20210208_2326/%D8%A7%D9%84%D8%A5%D9%84%D9%8A%D8%A7%D8%B0%D8%A9_text.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/07/22-2.png",
    "sizeLabel": "36.0 MB"
  },
  "odyssey": {
    "pdfUrl": "https://archive.org/download/elshandawily4713_202610/%D8%A7%D9%84%D8%A3%D9%88%D8%AF%D9%8A%D8%B3%D8%A9%20%D9%87%D9%88%D9%85%D9%8A%D8%B1%D9%88%D8%B3%20-%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D8%A7%D9%85%D9%8A%D9%86%20%D8%B3%D9%84%D8%A7%D9%85%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "and sold by all booksellers in town and country",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/07/22-3.png",
    "sizeLabel": "9.5 MB"
  },
  "don-quixote": {
    "pdfUrl": "https://archive.org/download/20260428_20260428_1721/%D8%AF%D9%88%D9%86%20%D9%83%D9%8A%D8%AE%D9%88%D8%AA%D9%87.pdf",
    "languageKind": "arabic",
    "publisher": "ANAYA INFANTIL Y JUVENIL",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-440.jpg",
    "sizeLabel": "20.1 MB"
  },
  "novelas-ejemplares": {
    "pdfUrl": "https://archive.org/download/novelasejemplare01cerv/novelasejemplare01cerv.pdf",
    "languageKind": "original",
    "publisher": "Madrid, La Lectura",
    "sizeLabel": "23.9 MB"
  },
  "pride-and-prejudice": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Pride_and_Prejudice_%281817%29",
    "languageKind": "original",
    "publisher": "Editions Du Rocher",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/download11.jpg"
  },
  "emma-austen": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Emma_%28Austen%29",
    "languageKind": "original",
    "publisher": "Macmillan Collector's Library",
  },
  "madame-bovary": {
    "pdfUrl": "https://en.wikisource.org/api/rest_v1/page/pdf/Madame_Bovary_%28Marx-Aveling_translation%29",
    "languageKind": "original",
    "publisher": "Pocket (FR)",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/06/madame-bouvary.Ar_.png"
  },
  "sentimental-education": {
    "pdfUrl": "https://archive.org/download/BBib-Alex-11288/%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9_%D8%A7%D9%84%D8%B9%D8%A7%D8%B7%D9%81%D9%8A%D8%A9_11288_%D9%81%D9%84%D9%88%D8%A8%D9%8A%D8%B1%D8%8C_%D8%BA%D9%88%D8%B3%D8%AA%D8%A7%D9%81_%D9%85%D8%A7%D8%B1%D9%88%D9%86%D8%8C_%D8%A7%D9%8A%D9%84%D9%89%D8%8C_text.pdf",
    "languageKind": "arabic",
    "publisher": "University of California Press",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/2214-206x300.gif",
    "sizeLabel": "14.2 MB"
  },
  "eugene-onegin": {
    "pdfUrl": "https://archive.org/download/in.ernet.dli.2015.165902/2015.165902.Eugene-Onegin-A-Novel-In-Verse_text.pdf",
    "languageKind": "original",
    "publisher": "Манн, Иванов и Фербер",
    "sizeLabel": "20.3 MB"
  },
  "captains-daughter": {
    "pdfUrl": "https://archive.org/download/overalllibrary_gmail_20170306_1815/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%A7%D8%A8%D9%86%D8%A9%20%D8%A7%D9%84%D8%B6%D8%A7%D8%A8%D8%B7.pdf",
    "languageKind": "arabic",
    "publisher": "دار التنوع الثقافي",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/05/22-692.png",
    "sizeLabel": "11.0 MB"
  },
  "the-aleph": {
    "pdfUrl": "https://archive.org/download/el-aleph_202401/El%20Aleph%20%28Jorge%20Luis%20Borges%29%20%28Z-Library%29.pdf",
    "languageKind": "original",
    "publisher": "Editorial Losada",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/05/22-10.jpeg",
    "sizeLabel": "359 KB"
  },
  "book-of-sand": {
    "pdfUrl": "https://archive.org/download/ar112etran72/%D8%AE%D9%88%D8%B1%D8%AE%D9%8A%20%D9%84%D9%88%D9%8A%D8%B3%20%D8%A8%D9%88%D8%B1%D8%AE%D9%8A%D8%B3-%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D8%B1%D9%85%D9%84.pdf",
    "languageKind": "arabic",
    "publisher": "Emece Editores",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2020/12/22-110.jpg",
    "sizeLabel": "15.2 MB"
  },
  "ulysses-joyce": {
    "pdfUrl": "https://archive.org/download/AAlexandrina-120146/120146%20-%20%D9%8A%D9%88%D9%84%D9%8A%D8%B3%D9%8A%D8%B3_text.pdf",
    "languageKind": "arabic",
    "publisher": "المدى",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2022/04/22-1041.jpg",
    "sizeLabel": "8.9 MB"
  },
  "portrait-artist-joyce": {
    "pdfUrl": "https://archive.org/download/elshandawily4149/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D8%B5%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D9%86%D8%A7%D9%86%20%D9%81%D9%8A%20%D8%B4%D8%A8%D8%A7%D8%A8%D9%87%20-%20%D8%AC%D9%8A%D9%85%D8%B3%20%D8%AC%D9%88%D9%8A%D8%B3_text.pdf",
    "languageKind": "arabic",
    "publisher": "Signet",
    "coverSrc": "https://downloads.hindawi.org/covers/svg/270x360/84708207.svg?v=5",
    "sizeLabel": "8.2 MB"
  },
  "siddhartha-hesse": {
    "pdfUrl": "https://archive.org/download/novels00064/Novels-00064.pdf",
    "languageKind": "arabic",
    "publisher": "Bantam Classics",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2017/07/22-4.png",
    "sizeLabel": "19.9 MB"
  },
  "steppenwolf": {
    "pdfUrl": "https://archive.org/download/steppenwolf0000herm/steppenwolf0000herm.pdf",
    "languageKind": "original",
    "publisher": "Henry Holt and company,Inc",
    "sizeLabel": "10.7 MB"
  },
  "magic-mountain": {
    "pdfUrl": "https://archive.org/download/elshandawily7791/%D8%A7%D9%84%D8%AC%D8%A8%D9%84%20%D8%A7%D9%84%D8%B3%D8%AD%D8%B1%D9%8A%20%20%20%D8%AA%D9%88%D9%85%D8%A7%D8%B3%20%D9%85%D8%A7%D9%86.pdf",
    "languageKind": "arabic",
    "publisher": "LGF",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/2238.jpg",
    "sizeLabel": "36.6 MB"
  },
  "death-in-venice": {
    "pdfUrl": "https://archive.org/download/20260428_20260428_0748/%D9%85%D9%88%D8%AA%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A8%D9%86%D8%AF%D9%82%D9%8A%D8%A9.pdf",
    "languageKind": "arabic",
    "publisher": "Bristol Classical Press",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/22-334.jpg",
    "sizeLabel": "1.7 MB"
  },
  "things-fall-apart": {
    "pdfUrl": "https://archive.org/download/things-fall-apart-by-chinua-achebe-text_202511/Things%20Fall%20Apart%20by%20Chinua%20Achebe%20Text.pdf",
    "languageKind": "original",
    "publisher": "Longman",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/223.png",
    "sizeLabel": "427 KB"
  },
  "no-longer-at-ease": {
    "pdfUrl": "https://archive.org/download/20260426_20260426_1132/%D9%84%D9%85%20%D9%8A%D8%B9%D8%AF%20%D9%87%D9%86%D8%A7%D9%83%20%D8%A5%D8%AD%D8%B3%D8%A7%D9%86%20%D8%A8%D8%A7%D9%84%D8%B1%D8%A7%D8%AD%D8%A9_text.pdf",
    "languageKind": "arabic",
    "publisher": "المركز القومي للترجمة",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2021/02/22-1.jpg",
    "sizeLabel": "5.8 MB"
  },
  "beloved-morrison": {
    "pdfUrl": "https://archive.org/download/elshandawily4181/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D9%85%D8%AD%D8%A8%D9%88%D8%A8%D8%A9%20-%20%D8%AA%D9%88%D9%86%D9%8A%20%D9%85%D9%88%D8%B1%D9%8A%D8%B3%D9%88%D9%86_text.pdf",
    "languageKind": "arabic",
    "publisher": "Penguin Random House",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2015/12/2216-206x300.gif",
    "sizeLabel": "9.0 MB"
  },
  "song-of-solomon-morrison": {
    "pdfUrl": "https://archive.org/download/song-of-solomon-toni-morrison/Song%20of%20Solomon%20-%20Toni%20Morrison.pdf",
    "languageKind": "original",
    "publisher": "Alfred A. Knopf",
    "sizeLabel": "1.5 MB"
  },
  "second-sex": {
    "pdfUrl": "https://archive.org/download/20260122_20260122_0454/%D8%A7%D9%84%D8%A3%D9%86%D8%AB%D9%89%20%D9%87%D9%8A%20%D8%A7%D9%84%D8%A3%D8%B5%D9%84_86542_Foulabook.com_.pdf",
    "languageKind": "arabic",
    "publisher": "Knopf",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/12/22-5.png",
    "sizeLabel": "10.1 MB"
  },
  "memoirs-dutiful-daughter": {
    "pdfUrl": "https://archive.org/download/elshandawily7896/%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D9%85%D8%B0%D9%83%D8%B1%D8%A7%D8%AA%20%D9%81%D8%AA%D8%A7%D8%A9%20%D8%B1%D8%B5%D9%8A%D9%86%D8%A9_text.pdf",
    "languageKind": "arabic",
    "publisher": "Gallimard",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2017/04/22-1-206x300.gif",
    "sizeLabel": "6.8 MB"
  },
  "critique-pure-reason": {
    "pdfUrl": "https://archive.org/download/20260603_20260603_0344/%D9%86%D9%82%D8%AF%20%D8%A7%D9%84%D8%B9%D9%82%D9%84%20%D8%A7%D9%84%D9%85%D8%AD%D8%B6%20%23%20%D8%A5%D9%8A%D9%85%D8%A7%D9%86%D9%88%D9%8A%D9%84%20%D9%83%D8%A7%D9%86%D8%B7_text.pdf",
    "languageKind": "arabic",
    "publisher": "Bell & Daldy",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22.jpeg",
    "sizeLabel": "14.1 MB"
  },
  "groundwork-metaphysics-morals": {
    "pdfUrl": "https://archive.org/download/20261011_20261011_0648/%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3%20%D9%85%D9%8A%D8%AA%D8%A7%D9%81%D9%8A%D8%B2%D9%8A%D9%82%D8%A7%20%D8%A7%D9%84%D8%A3%D8%AE%D9%84%D8%A7%D9%82%20%23%23%20%D8%A5%D9%8A%D9%85%D8%A7%D9%86%D9%88%D9%8A%D9%84%20%D9%83%D8%A7%D9%86%D8%B7%20%23%20%D8%AA%D8%B1%D8%AC%D9%85%D8%A9%20%D9%88%D8%AA%D8%AD%D9%82%D9%8A%D9%82%20%D8%B9%D8%A8%D8%AF%20%D8%A7%D9%84%D8%BA%D9%81%D8%A7%D8%B1%20%D9%85%D9%83%D8%A7%D9%88%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "L. Heimann",
    "coverSrc": "https://downloads.hindawi.org/covers/svg/270x360/63839518.svg?v=5",
    "sizeLabel": "7.3 MB"
  },
  "rubaiyat-khayyam": {
    "pdfUrl": "https://archive.org/download/20250410_20250410_1736/%D8%B1%D8%A8%D8%A7%D8%B9%D9%8A%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AE%D9%8A%D8%A7%D9%85_text.pdf",
    "languageKind": "arabic",
    "publisher": "Dār al-Maʻārif",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22-137.png",
    "sizeLabel": "2.1 MB"
  },
  "treatise-algebra-khayyam": {
    "pdfUrl": "https://archive.org/download/lalgbredomaralk00khaygoog/lalgbredomaralk00khaygoog.pdf",
    "languageKind": "arabic",
    "publisher": "B. Duprat",
    "sizeLabel": "5.7 MB"
  },
  "divan-hafez": {
    "pdfUrl": "https://archive.org/download/BBib-Alex-01296/%D8%AF%D9%8A%D9%88%D8%A7%D9%86_%D8%AD%D8%A7%D9%81%D8%B8_%D8%A7%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A_01296_%D8%AD%D8%A7%D9%81%D8%B8_%D8%A7%D9%84%D8%B4%D9%8A%D8%B1%D8%A7%D8%B2%D9%8A_text.pdf",
    "languageKind": "arabic",
    "publisher": "مهرانديش للنشر",
    "sizeLabel": "32.8 MB"
  },
  "ghazals-hafez-selection": {
    "pdfUrl": "https://archive.org/download/isl_ghazal-ha-yi-hafiz-shiraz/isl_ghazal-ha-yi-hafiz-shirazi_PK6465D522022_text.pdf",
    "languageKind": "original",
    "publisher": "Muḥammad Mahdī Ṣādiqī Tihrānī",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2025/01/22-255.jpg",
    "sizeLabel": "17.8 MB"
  },
  "confessions-mask": {
    "pdfUrl": "https://archive.org/download/khatabaya2007_yahoo_20170905_1403/%D8%A7%D8%B9%D8%AA%D8%B1%D8%A7%D9%81%D8%A7%D8%AA%20%D9%82%D9%86%D8%A7%D8%B9%20%D8%B1%D9%88%D8%A7%D9%8A%D8%A9%20%D9%84%D9%80%20%D9%8A%D9%88%D9%83%D9%8A%D9%88%20%D9%85%D9%8A%D8%B4%D9%8A%D9%85%D8%A7.pdf",
    "languageKind": "arabic",
    "coverSrc": "https://8ghrb.com/wp-content/uploads/2016/03/22-46.png",
    "sizeLabel": "3.1 MB"
  },
  "temple-golden-pavilion": {
    "pdfUrl": "https://www.q8castle.com/wp-content/uploads/pdfdownload/2025/1/st15.pdf",
    "languageKind": "arabic",
    "publisher": "مؤسسة هنداوي",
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
