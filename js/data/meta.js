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
