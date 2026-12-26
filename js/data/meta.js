(function () {
  'use strict';

  var sections = [
    {
      id: 'arabic',
      titleAr: 'الأدب العربي',
      shortTitleAr: 'الأدب العربي',
      descriptionAr: 'مختارات من روائع الأدباء المصريين والعرب عبر العصور',
      downloadMode: 'single',
      accent: 'burgundy',
      image: 'assets/images/arabic-literature.jpg'
    },
    {
      id: 'world',
      titleAr: 'الأدب العالمي',
      shortTitleAr: 'الأدب العالمي',
      descriptionAr: 'أمهات الأدب والفكر العالمي بنسختي الترجمة العربية والأصل',
      downloadMode: 'bilingual',
      accent: 'slate',
      image: 'assets/images/world-literature.jpg'
    }
  ];

  var genres = [
    {
      id: 'novel',
      titleAr: 'الرواية',
      shortTitleAr: 'الرواية',
      descriptionAr: 'روائع السرد الروائي والحكايات الكبرى التي ترصد النفس الإنسانية والمجتمع.',
      order: 1
    },
    {
      id: 'drama',
      titleAr: 'المسرح',
      shortTitleAr: 'المسرح',
      descriptionAr: 'نصوص مسرحية خالدة تجمع بين الحوار العميق والصراع الدرامي والفكري.',
      order: 2
    },
    {
      id: 'thought',
      titleAr: 'الفكر',
      shortTitleAr: 'الفكر',
      descriptionAr: 'مؤلفات فلسفية ونقدية وتاريخية واجتماعية أسهمت في تشكيل الوعي الثقافي.',
      order: 3
    },
    {
      id: 'poetry',
      titleAr: 'الشعر',
      shortTitleAr: 'الشعر',
      descriptionAr: 'دواوين وقصائد راسخة من الكلاسيكيات الموزونة حتى الشعر الحديث والتفعيلة.',
      order: 4
    },
    {
      id: 'memoirs',
      titleAr: 'المذكرات',
      shortTitleAr: 'المذكرات',
      descriptionAr: 'سير ذاتية ويوميات واعترافات ومشاهدات أدبية تضيء حياة المبدعين وعصورهم.',
      order: 5
    }
  ];

  var eras = [
    {
      id: 'classical',
      titleAr: 'العصور الكلاسيكية',
      shortTitleAr: 'كلاسيكي',
      rangeAr: 'قبل القرن 19'
    },
    {
      id: 'renaissance',
      titleAr: 'عصر النهضة والقرن التاسع عشر',
      shortTitleAr: 'النهضة والقرن 19',
      rangeAr: 'القرن 19 – مطلع 20'
    },
    {
      id: 'modern',
      titleAr: 'القرن العشرين',
      shortTitleAr: 'القرن 20',
      rangeAr: '1900 – 1999'
    },
    {
      id: 'contemporary',
      titleAr: 'المعاصر',
      shortTitleAr: 'معاصر',
      rangeAr: 'من أواخر القرن 20 إلى اليوم'
    }
  ];

  var languages = [
    { id: 'ar', labelAr: 'العربية', nativeName: 'العربية', dir: 'rtl' },
    { id: 'en', labelAr: 'الإنجليزية', nativeName: 'English', dir: 'ltr' },
    { id: 'fr', labelAr: 'الفرنسية', nativeName: 'Français', dir: 'ltr' },
    { id: 'ru', labelAr: 'الروسية', nativeName: 'Русский', dir: 'ltr' },
    { id: 'de', labelAr: 'الألمانية', nativeName: 'Deutsch', dir: 'ltr' },
    { id: 'es', labelAr: 'الإسبانية', nativeName: 'Español', dir: 'ltr' },
    { id: 'it', labelAr: 'الإيطالية', nativeName: 'Italiano', dir: 'ltr' },
    { id: 'el', labelAr: 'اليونانية', nativeName: 'Ελληνικά', dir: 'ltr' },
    { id: 'fa', labelAr: 'الفارسية', nativeName: 'فارسی', dir: 'rtl' },
    { id: 'no', labelAr: 'النرويجية', nativeName: 'Norsk', dir: 'ltr' },
    { id: 'ja', labelAr: 'اليابانية', nativeName: '日本語', dir: 'ltr' },
    { id: 'tr', labelAr: 'التركية', nativeName: 'Türkçe', dir: 'ltr' },
    { id: 'la', labelAr: 'اللاتينية', nativeName: 'Latina', dir: 'ltr' },
    { id: 'bn', labelAr: 'البنغالية', nativeName: 'বাংলা', dir: 'ltr' },
    { id: 'pt', labelAr: 'البرتغالية', nativeName: 'Português', dir: 'ltr' }
  ];

  function toMap(list) {
    var map = {};
    for (var i = 0; i < list.length; i += 1) {
      map[list[i].id] = list[i];
    }
    return map;
  }

  window.LibraryMeta = {
    totals: { works: 40568, authors: 13977 },
    // Precomputed full-catalogue counts (base+deferred data) so homepage
    // section/branch counts are true before lazy data loads. Regenerate
    // whenever data files change; catalog.js takes max(computed, these).
    sectionStats: {"arabic": {"authorsTotal": 11066, "worksTotal": 31843, "authorsByGenre": {"novel": 3836, "drama": 100, "thought": 6151, "poetry": 505, "memoirs": 1166}, "worksByGenre": {"novel": 12931, "drama": 517, "thought": 14593, "poetry": 1580, "memoirs": 2222}}, "world": {"authorsTotal": 2911, "worksTotal": 8725, "authorsByGenre": {"novel": 2491, "drama": 81, "thought": 323, "poetry": 141, "memoirs": 120}, "worksByGenre": {"novel": 6508, "drama": 241, "thought": 1473, "poetry": 241, "memoirs": 262}}},
    baseAuthorWorkCounts: {"naguib-mahfouz": 91, "taha-hussein": 67, "al-mutanabbi": 2, "ibn-khaldun": 6, "tawfiq-al-hakim": 115, "al-jahiz": 7, "ahmed-shawqi": 20, "abbas-mahmoud-al-aqqad": 89, "abu-al-ala-al-maarri": 9, "mahmoud-darwish": 29, "kahlil-gibran": 21, "yusuf-idris": 48, "tayeb-salih": 10, "ghassan-kanafani": 19, "nizar-qabbani": 28, "hafez-ibrahim": 2, "saadallah-wannous": 8, "salah-abdel-sabour": 7, "yahya-haqqi": 4, "mustafa-sadiq-al-rafii": 28, "mustafa-lutfi-al-manfaluti": 10, "radwa-ashour": 17, "amal-dunqul": 6, "zaki-naguib-mahmoud": 49, "sonallah-ibrahim": 22, "jabra-ibrahim-jabra": 25, "latifa-al-zayyat": 3, "bahaa-taher": 13, "ihsan-abdel-quddous": 66, "abdel-wahab-el-messiri": 57, "salama-moussa": 39, "may-ziadeh": 14, "khairy-shalaby": 44, "anis-mansour": 76, "imru-al-qays": 2, "ibn-al-muqaffa": 2, "abu-tammam": 2, "abu-hayyan-al-tawhidi": 4, "al-ghazali": 11, "ibn-rushd": 6, "rifaa-al-tahtawi": 2, "muhammad-husayn-haykal": 17, "badr-shakir-al-sayyab": 10, "nazik-al-malaika": 10, "abd-al-rahman-al-sharqawi": 17, "gamal-al-ghitani": 45, "emile-habibi": 10, "abd-al-rahman-munif": 28, "elias-khoury": 13, "adonis": 41, "shakespeare": 36, "dostoevsky": 42, "tolstoy": 58, "plato": 8, "aristotle": 8, "dante": 6, "goethe": 3, "victor-hugo": 24, "dickens": 24, "kafka": 31, "garcia-marquez": 28, "nietzsche": 31, "sophocles": 4, "rumi": 24, "descartes": 7, "rousseau": 13, "chekhov": 44, "camus": 25, "moliere": 9, "ibsen": 16, "sartre": 48, "schopenhauer": 9, "orwell": 17, "hemingway": 3, "virginia-woolf": 7, "beckett": 2, "baudelaire": 8, "brecht": 6, "neruda": 9, "tagore": 7, "gorky": 24, "stefan-zweig": 3, "milan-kundera": 20, "orhan-pamuk": 13, "anne-frank": 1, "homer": 2, "cervantes": 2, "jane-austen": 10, "flaubert": 8, "pushkin": 11, "borges": 19, "james-joyce": 11, "hermann-hesse": 6, "thomas-mann": 11, "chinua-achebe": 4, "toni-morrison": 9, "simone-de-beauvoir": 13, "immanuel-kant": 7, "omar-khayyam": 7, "hafez-shirazi": 2, "yukio-mishima": 15},
    sections: sections,
    genres: genres,
    eras: eras,
    languages: languages,
    sectionMap: toMap(sections),
    genreMap: toMap(genres),
    eraMap: toMap(eras),
    languageMap: toMap(languages)
  };
})();
