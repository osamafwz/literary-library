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
    totals: { works: 44776, authors: 14063 },
    // Precomputed full-catalogue counts (base+deferred data) so homepage
    // section/branch counts are true before lazy data loads. Regenerate
    // whenever data files change; catalog.js takes max(computed, these).
    sectionStats: {"arabic":{"authorsTotal":11142,"worksTotal":35592,"authorsByGenre":{"novel":3840,"drama":103,"thought":6211,"poetry":510,"memoirs":1170},"worksByGenre":{"novel":13774,"drama":707,"thought":16913,"poetry":1697,"memoirs":2501}},"world":{"authorsTotal":2921,"worksTotal":9184,"authorsByGenre":{"novel":2493,"drama":81,"thought":330,"poetry":141,"memoirs":121},"worksByGenre":{"novel":6876,"drama":264,"thought":1531,"poetry":246,"memoirs":267}}},
    baseAuthorWorkCounts: {"naguib-mahfouz":146,"taha-hussein":115,"al-mutanabbi":2,"ibn-khaldun":6,"tawfiq-al-hakim":194,"al-jahiz":13,"ahmed-shawqi":34,"abbas-mahmoud-al-aqqad":177,"abu-al-ala-al-maarri":12,"mahmoud-darwish":29,"kahlil-gibran":33,"yusuf-idris":93,"tayeb-salih":10,"ghassan-kanafani":19,"nizar-qabbani":28,"hafez-ibrahim":2,"saadallah-wannous":8,"salah-abdel-sabour":7,"yahya-haqqi":4,"mustafa-sadiq-al-rafii":38,"mustafa-lutfi-al-manfaluti":16,"radwa-ashour":17,"amal-dunqul":6,"zaki-naguib-mahmoud":92,"sonallah-ibrahim":38,"jabra-ibrahim-jabra":25,"latifa-al-zayyat":3,"bahaa-taher":13,"ihsan-abdel-quddous":66,"abdel-wahab-el-messiri":57,"salama-moussa":77,"may-ziadeh":23,"khairy-shalaby":44,"anis-mansour":76,"imru-al-qays":2,"ibn-al-muqaffa":2,"abu-tammam":2,"abu-hayyan-al-tawhidi":5,"al-ghazali":12,"ibn-rushd":6,"rifaa-al-tahtawi":2,"muhammad-husayn-haykal":33,"badr-shakir-al-sayyab":15,"nazik-al-malaika":10,"abd-al-rahman-al-sharqawi":17,"gamal-al-ghitani":45,"emile-habibi":10,"abd-al-rahman-munif":28,"elias-khoury":13,"adonis":41,"shakespeare":48,"dostoevsky":42,"tolstoy":67,"plato":10,"aristotle":8,"dante":6,"goethe":3,"victor-hugo":25,"dickens":28,"kafka":31,"garcia-marquez":28,"nietzsche":32,"sophocles":5,"rumi":25,"descartes":7,"rousseau":16,"chekhov":68,"camus":26,"moliere":12,"ibsen":17,"sartre":49,"schopenhauer":9,"orwell":19,"hemingway":3,"virginia-woolf":7,"beckett":2,"baudelaire":8,"brecht":6,"neruda":9,"tagore":7,"gorky":24,"stefan-zweig":3,"milan-kundera":21,"orhan-pamuk":13,"anne-frank":1,"homer":5,"cervantes":2,"jane-austen":10,"flaubert":8,"pushkin":12,"borges":19,"james-joyce":12,"hermann-hesse":6,"thomas-mann":11,"chinua-achebe":5,"toni-morrison":9,"simone-de-beauvoir":13,"immanuel-kant":7,"omar-khayyam":7,"hafez-shirazi":2,"yukio-mishima":19},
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
