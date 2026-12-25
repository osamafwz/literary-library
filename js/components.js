/* ==========================================================================
   سور الأزبكية — المكوّنات القابلة لإعادة الاستخدام
   Classic browser global: window.LibraryComponents
   ========================================================================== */
(function (window) {
  'use strict';

  var Icons = window.LibraryIcons;
  var Search = window.LibrarySearch;
  var Catalog = window.LibraryCatalog;
  var PDF = window.LibraryPDF;
  var Storage = window.LibraryStorage;

  var esc = Search ? Search.escapeHtml : function (s) { return String(s || ''); };

  function formatCountAr(n, singular, dual, plural) {
    if (n === 1) return singular;
    if (n === 2) return dual;
    if (n >= 3 && n <= 10) return n + ' ' + plural;
    return n + ' ' + singular;
  }

  function formatAuthorsCount(n) {
    return formatCountAr(n, 'أديب', 'أديبان', 'أدباء');
  }

  function formatWorksCount(n) {
    return formatCountAr(n, 'عمل', 'عملان', 'أعمال');
  }

  function getMonogram(author) {
    if (author.monogram) return author.monogram;
    var parts = String(author.nameAr || '').trim().split(/\s+/);
    if (parts.length >= 2) {
      return parts[0].charAt(0) + parts[parts.length - 1].charAt(0);
    }
    return parts[0] ? parts[0].slice(0, 2) : 'أ';
  }

  function renderBioParagraphs(bio) {
    if (Array.isArray(bio)) {
      return bio.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    }
    return String(bio || '')
      .split(/\n\s*\n/)
      .map(function (p) { return p.trim(); })
      .filter(Boolean)
      .map(function (p) { return '<p>' + esc(p) + '</p>'; })
      .join('');
  }

  function renderBreadcrumbs(items) {
    if (!items || !items.length) return '';
    return '<nav class="breadcrumbs" aria-label="مسار التنقل">' +
      items.map(function (item, idx) {
        var isLast = idx === items.length - 1;
        var sep = idx > 0
          ? '<span class="breadcrumbs__sep" aria-hidden="true">' + Icons.chevronLeft({ size: 14 }) + '</span>'
          : '';
        if (isLast || !item.href) {
          return sep + '<span class="breadcrumbs__current" aria-current="page">' + esc(item.label) + '</span>';
        }
        return sep + '<a href="' + esc(item.href) + '">' + esc(item.label) + '</a>';
      }).join('') +
      '</nav>';
  }

  function renderAuthorPlaque(author, primaryBranch, isLarge) {
    var branchMeta = Catalog.getGenre(primaryBranch);
    var branchLabel = branchMeta ? branchMeta.titleAr : '';
    var initials = getMonogram(author);
    return (
      '<div class="author-plaque" data-branch="' + esc(primaryBranch) + '" data-division="' + esc(author.sectionId) + '" aria-hidden="true">' +
        '<span class="author-plaque__corner author-plaque__corner--ts"></span>' +
        '<span class="author-plaque__corner author-plaque__corner--te"></span>' +
        '<span class="author-plaque__corner author-plaque__corner--bs"></span>' +
        '<span class="author-plaque__corner author-plaque__corner--be"></span>' +
        '<div class="author-plaque__ornament" aria-hidden="true">✦ ❦ ✦</div>' +
        '<div class="author-plaque__decorated-name">' + esc(author.nameAr) + '</div>' +
        '<div class="author-plaque__rule"></div>' +
        '<div class="author-plaque__branch">' + esc(branchLabel) + '</div>' +
        (isLarge && author.nameOriginal
          ? '<div class="author-plaque__name ltr-isolate">' + esc(author.nameOriginal) + '</div>'
          : '') +
      '</div>'
    );
  }

  function renderAuthorPortrait(author, opts) {
    opts = opts || {};
    var isLarge = !!opts.large;
    var primaryBranch = (author.genres && author.genres[0]) || 'novel';
    var hasPhoto = author.portraitSrc && typeof author.portraitSrc === 'string';
    var sizeClass = isLarge ? ' author-portrait--lg' : '';

    var inner = hasPhoto
      ? '<img class="author-portrait__img" src="' + esc(author.portraitSrc) + '" alt="صورة الأديب ' + esc(author.nameAr) + '" loading="lazy" decoding="async" data-portrait-fallback="true" />' +
        '<template class="portrait-fallback-tpl">' + renderAuthorPlaque(author, primaryBranch, isLarge) + '</template>'
      : renderAuthorPlaque(author, primaryBranch, isLarge);

    return (
      '<div class="author-portrait' + sizeClass + '" data-branch="' + esc(primaryBranch) + '">' +
        '<div class="author-portrait-frame">' +
          inner +
        '</div>' +
      '</div>'
    );
  }

  function renderAuthorCard(author, opts) {
    opts = opts || {};
    var primaryBranch = (author.genres && author.genres[0]) || 'novel';
    var primaryMeta = Catalog.getGenre(primaryBranch);
    var workCount = Catalog.getWorkCount(author.id);
    var showRank = opts.showRank && typeof author.importanceRank === 'number';
    var sectionMeta = Catalog.getSection(author.sectionId);

    return (
      '<a class="author-card" href="#/author/' + encodeURIComponent(author.id) + '" data-branch="' + esc(primaryBranch) + '" data-division="' + esc(author.sectionId) + '">' +
        renderAuthorPortrait(author) +
        '<div class="author-card__body">' +
          '<h3 class="author-card__name">' + esc(author.nameAr) + '</h3>' +
          (author.nameOriginal
            ? '<p class="author-card__latin ltr-isolate" lang="' + esc(author.originalLanguage || 'en') + '">' + esc(author.nameOriginal) + '</p>'
            : '') +
          '<p class="author-card__meta">' +
            esc(author.countryAr || '') +
            (author.lifespanLabel ? ' · ' + esc(author.lifespanLabel) : '') +
          '</p>' +
          '<div class="author-card__footer">' +
            '<span class="author-card__branch">' +
              esc(opts.showSection && sectionMeta ? sectionMeta.titleAr : (primaryMeta ? primaryMeta.titleAr : '')) +
            '</span>' +
            '<span>' +
              (showRank ? '<span title="الترتيب حسب الأهمية والتأثير">#' + author.importanceRank + '</span> · ' : '') +
              esc(formatWorksCount(workCount)) +
            '</span>' +
          '</div>' +
        '</div>' +
      '</a>'
    );
  }

  function renderWorkCover(work, author, opts) {
    opts = opts || {};
    var isHero = !!opts.hero;
    var isWorld = work.sectionId === 'world';
    var genreMeta = Catalog.getGenre(work.genreId);
    var classes = 'work-cover' + (isHero ? ' work-cover--hero' : '') + (opts.ltrSpine ? ' is-ltr' : '');
    var hasImg = work.coverSrc && typeof work.coverSrc === 'string';

    if (hasImg) {
      return (
        '<div class="' + classes + ' work-cover--actual" data-branch="' + esc(work.genreId) + '" data-division="' + esc(work.sectionId) + '">' +
          '<img class="work-cover__img" src="' + esc(work.coverSrc) + '" alt="غلاف ' + esc(work.titleAr) + '" loading="lazy" decoding="async" data-cover-fallback="true" />' +
          '<div class="work-cover__fallback" hidden>' +
            '<div class="work-cover__kicker">' + esc(genreMeta ? genreMeta.titleAr : '') + '</div>' +
            '<div class="work-cover__center"><div class="work-cover__title">' + esc(work.titleAr) + '</div><div class="work-cover__ornament">✦</div></div>' +
            '<div class="work-cover__author">' + esc(author ? author.nameAr : '') + '</div>' +
          '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="' + classes + '" data-branch="' + esc(work.genreId) + '" data-division="' + esc(work.sectionId) + '" aria-hidden="true">' +
        '<div class="work-cover__kicker">' + esc(genreMeta ? genreMeta.titleAr : '') + '</div>' +
        '<div class="work-cover__center">' +
          '<div class="work-cover__title">' + esc(work.titleAr) + '</div>' +
          '<div class="work-cover__ornament">✦</div>' +
          (isWorld && work.titleOriginal
            ? '<div class="work-cover__original ltr-isolate">' + esc(work.titleOriginal) + '</div>'
            : '') +
        '</div>' +
        '<div class="work-cover__author">' + esc(author ? author.nameAr : '') + '</div>' +
      '</div>'
    );
  }

  function renderWorkCard(work, opts) {
    opts = opts || {};
    var author = Catalog.getAuthorById(work.authorId);
    var genreMeta = Catalog.getGenre(work.genreId);
    var isWorld = work.sectionId === 'world';
    var isSaved = Storage.isWorkSaved(work.id);

    var footerBadges = isWorld
      ? '<span class="badge badge--world">' + Icons.download({ size: 12 }) + ' PDF</span>'
      : '<span class="badge badge--arabic">' + Icons.fileText({ size: 12 }) + ' PDF</span>';

    return (
      '<article class="work-card" data-branch="' + esc(work.genreId) + '">' +
        '<a class="work-card__cover-wrap" href="#/work/' + encodeURIComponent(work.id) + '" aria-label="' + esc(work.titleAr) + '">' +
          renderWorkCover(work, author) +
        '</a>' +
        '<div class="work-card__body">' +
          '<div class="work-card__badges">' +
            '<span class="badge badge--branch" data-branch="' + esc(work.genreId) + '">' + esc(genreMeta ? genreMeta.titleAr : '') + '</span>' +
            '<span class="badge badge--brass">' + esc(work.publicationYearLabel || String(work.publicationYear || '')) + '</span>' +
          '</div>' +
          '<h3 class="work-card__title">' +
            '<a href="#/work/' + encodeURIComponent(work.id) + '">' + esc(work.titleAr) + '</a>' +
          '</h3>' +
          (isWorld && work.titleOriginal
            ? '<p class="author-card__latin ltr-isolate" lang="' + esc(work.originalLanguage || 'en') + '">' + esc(work.titleOriginal) + '</p>'
            : '') +
          '<p class="work-card__author">' +
            (author ? '<a href="#/author/' + encodeURIComponent(author.id) + '">' + esc(author.nameAr) + '</a>' : '') +
          '</p>' +
          '<div class="work-card__footer">' +
            footerBadges +
            '<div style="display:flex;align-items:center;gap:6px;">' +
              '<button type="button" class="icon-btn' + (isSaved ? ' is-active' : '') + '" data-action="toggle-save-work" data-work-id="' + esc(work.id) + '" aria-label="' + (isSaved ? 'إزالة من المحفوظات' : 'حفظ في مكتبتي') + '" title="' + (isSaved ? 'محفوظ في مكتبتك' : 'حفظ في مكتبتي') + '">' +
                (isSaved ? Icons.bookmarkFilled({ size: 16 }) : Icons.bookmark({ size: 16 })) +
              '</button>' +
              '<a class="btn btn--sm btn--ghost" href="#/work/' + encodeURIComponent(work.id) + '">التفاصيل</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderPdfDownloadButton(work, extraClass) {
    var d = work.pdfDownload || null;
    if (!d || !d.pdfUrl) {
      return '<button type="button" class="pdf-download-btn is-unavailable ' + esc(extraClass || '') + '" disabled aria-disabled="true">' +
        Icons.download({ size: 24 }) + '<span>حمّل PDF</span></button>' +
        '<p class="pdf-download-note">نسخة PDF غير متاحة للتحميل حاليًا</p>';
    }
    var kindLabel = d.languageKind === 'original' ? 'النص الأصلي' : (d.languageKind === 'english' ? 'ترجمة إنجليزية' : (work.sectionId === 'world' ? 'الترجمة العربية' : 'النسخة العربية'));
    return '<button type="button" class="pdf-download-btn ' + esc(extraClass || '') + '" data-action="download-pdf" data-work-id="' + esc(work.id) + '" aria-label="حمّل PDF: ' + esc(work.titleAr) + '">' +
      Icons.download({ size: 26 }) + '<span>حمّل PDF</span></button>' +
      '<p class="pdf-download-note">' + esc(kindLabel) + (d.sizeLabel ? ' · ' + esc(d.sizeLabel) : '') + '</p>';
  }

  function renderPdfDownloadSection(work) {
    var d = work.pdfDownload || {};
    return '<section class="edition-section pdf-download-section" aria-labelledby="pdf-download-title">' +
      '<h2 id="pdf-download-title" class="edition-section__title">' + Icons.download({ size: 20 }) + ' العمل الكامل</h2>' +
      renderPdfDownloadButton(work) +
      (d.publisher ? '<p class="publisher-line"><span>الناشر:</span> ' + esc(d.publisher) + '</p>' : '') +
      '</section>';
  }

  function renderHeader(currentRoute) {
    var savedCount = Storage.getSavedWorkIds().length;
    var theme = Storage.getTheme();
    var isHome = currentRoute.name === 'home';
    var isArabic = currentRoute.name === 'section' && currentRoute.sectionId === 'arabic';
    var isWorld = currentRoute.name === 'section' && currentRoute.sectionId === 'world';
    var isSaved = currentRoute.name === 'saved';

    return (
      '<div class="container header-inner">' +
        '<a class="brand-link" href="#/" aria-label="سور الأزبكية — الرئيسية">' +
          Icons.logoMark({ size: 52 }) +
          '<span class="brand-text">' +
            '<span class="brand-title">سور الأزبكية</span>' +
            '<span class="brand-subtitle">أي كتاب ببلاش</span>' +
          '</span>' +
        '</a>' +
        '<nav class="header-nav" aria-label="التنقل الرئيسي">' +
          '<a class="nav-link' + (isHome ? ' is-active' : '') + '" href="#/">الرئيسية</a>' +
          '<a class="nav-link' + (isArabic ? ' is-active' : '') + '" data-division="arabic" href="#/section/arabic">الأدب العربي</a>' +
          '<a class="nav-link' + (isWorld ? ' is-active' : '') + '" data-division="world" href="#/section/world">الأدب العالمي</a>' +
          '<a class="nav-link' + (isSaved ? ' is-active' : '') + '" href="#/saved">المحفوظات' + (savedCount ? ' (' + savedCount + ')' : '') + '</a>' +
        '</nav>' +
        '<button type="button" class="pwa-install-btn" aria-label="حمّل التطبيق">' +
          Icons.download({ size: 17 }) + '<span>حمّل التطبيق</span>' +
        '</button>' +
        '<div class="header-actions">' +
          '<button type="button" class="header-search-trigger" data-action="open-search" aria-label="البحث السريع">' +
            Icons.search({ size: 16 }) +
            '<span class="header-search-trigger__label">ابحث عن أديب أو عمل...</span>' +
            '<kbd class="ltr-kbd">Ctrl+K</kbd>' +
          '</button>' +
          '<button type="button" class="icon-btn theme-toggle-btn" data-action="toggle-theme" aria-label="' + (theme === 'dark' ? 'التبديل للوضع النهاري' : 'التبديل لوضع القراءة الليلي') + '" title="' + (theme === 'dark' ? 'الوضع النهاري' : 'وضع القراءة الليلي') + '">' +
            (theme === 'dark' ? Icons.sun({ size: 18 }) : Icons.moon({ size: 18 })) +
          '</button>' +
          '<button type="button" class="icon-btn mobile-menu-btn" data-action="open-drawer" aria-label="فتح القائمة">' +
            Icons.menu({ size: 20 }) +
          '</button>' +
        '</div>' +
        '<nav class="mobile-bottom-nav" aria-label="التنقل السريع">' +
          '<a class="mobile-bottom-btn' + (isHome ? ' is-active' : '') + '" href="#/">' + Icons.library({ size: 20 }) + '<span>الرئيسية</span></a>' +
          '<a class="mobile-bottom-btn' + (isArabic ? ' is-active' : '') + '" href="#/section/arabic">' + Icons.bookOpen({ size: 20 }) + '<span>عربي</span></a>' +
          '<button type="button" class="mobile-bottom-btn mobile-bottom-btn--search" data-action="open-search" aria-label="البحث">' + Icons.search({ size: 21 }) + '<span>بحث</span></button>' +
          '<a class="mobile-bottom-btn' + (isWorld ? ' is-active' : '') + '" href="#/section/world">' + Icons.globe({ size: 20 }) + '<span>عالمي</span></a>' +
          '<a class="mobile-bottom-btn' + (isSaved ? ' is-active' : '') + '" href="#/saved">' + Icons.bookmark({ size: 20 }) + '<span>محفوظات</span></a>' +
        '</nav>' +
      '</div>'
    );
  }

  function renderFooter() {
    var genres = (Catalog.meta && Catalog.meta.genres) || [];
    return (
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-double-rule" aria-hidden="true"></div>' +
          '<div class="footer-grid">' +
            '<div>' +
              '<a class="brand-link" href="#/">' +
                Icons.logoMark({ size: 84, className: 'logo-footer' }) +
                '<span class="brand-text">' +
                  '<span class="brand-title">سور الأزبكية</span>' +
                  '<span class="brand-subtitle">أي كتاب ببلاش</span>' +
                '</span>' +
              '</a>' +
              '<p class="footer-brand__desc">أي كتاب ببلاش: أعمال كاملة من الأدب العربي والعالمي للبحث والتحميل المباشر.</p>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-heading">الأقسام الرئيسية</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="#/">الرئيسية</a></li>' +
                '<li><a href="#/section/arabic">الأدب العربي</a></li>' +
                '<li><a href="#/section/world">الأدب العالمي</a></li>' +
                '<li><a href="#/saved">مكتبتي المحفوظة</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-heading">الفروع الأدبية</h3>' +
              '<ul class="footer-links">' +
                genres.map(function (g) {
                  return '<li><a href="#/search?genre=' + encodeURIComponent(g.id) + '">' + esc(g.titleAr) + '</a></li>';
                }).join('') +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-heading">أقسام السور</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="#/search">البحث المتقدم</a></li>' +
                '<li><a href="#/guide">دليل الأعمال</a></li>' +
                '<li><button type="button" class="btn btn--ghost btn--sm" style="padding:0;" data-action="open-guide-modal">عن التحميل</button></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>© سور الأزبكية — أي كتاب ببلاش — جميع الأدباء مرتّبون افتراضياً حسب الأكثر أهمية وتأثيراً</span>' +
            '<span>حمّل العمل الكامل بصيغة PDF من صفحة كل عمل</span>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  function renderSearchDropdown(query) {
    var trimmed = String(query || '').trim();
    if (!trimmed) return '';
    var results = Catalog.searchAll(trimmed, { authorLimit: 4, workLimit: 4 });
    if (!results.authors.length && !results.works.length) {
      return '<div class="search-dropdown"><div class="search-dropdown__empty">لا توجد نتائج مطابقة لـ «' + esc(trimmed) + '»</div></div>';
    }

    var html = '<div class="search-dropdown">';
    if (results.authors.length) {
      html += '<div class="search-dropdown__group-label">الأدباء</div>';
      html += results.authors.map(function (a) {
        var sec = Catalog.getSection(a.sectionId);
        return (
          '<a class="search-dropdown__item" href="#/author/' + encodeURIComponent(a.id) + '">' +
            Icons.feather({ size: 16 }) +
            '<div class="search-dropdown__main">' +
              '<div class="search-dropdown__title">' + esc(a.nameAr) + '</div>' +
              '<div class="search-dropdown__meta">' + esc(sec ? sec.titleAr : '') + ' · ' + esc(a.countryAr || '') + ' · ' + esc(a.lifespanLabel || '') + '</div>' +
            '</div>' +
          '</a>'
        );
      }).join('');
    }
    if (results.works.length) {
      html += '<div class="search-dropdown__group-label">الأعمال الأدبية</div>';
      html += results.works.map(function (w) {
        var auth = Catalog.getAuthorById(w.authorId);
        var g = Catalog.getGenre(w.genreId);
        return (
          '<a class="search-dropdown__item" href="#/work/' + encodeURIComponent(w.id) + '">' +
            Icons.bookOpen({ size: 16 }) +
            '<div class="search-dropdown__main">' +
              '<div class="search-dropdown__title">' + esc(w.titleAr) + '</div>' +
              '<div class="search-dropdown__meta">' + esc(auth ? auth.nameAr : '') + (g ? ' · ' + esc(g.titleAr) : '') + ' · PDF' + '</div>' +
            '</div>' +
          '</a>'
        );
      }).join('');
    }
    html += '<div class="search-dropdown__footer">' +
      '<a class="btn btn--ghost btn--sm" href="#/search?q=' + encodeURIComponent(trimmed) + '">عرض كل النتائج (' + (results.authorsTotal + results.worksTotal) + ') ' + Icons.arrowLeft({ size: 14 }) + '</a>' +
      '</div></div>';
    return html;
  }

  function renderSearchModal() {
    var recent = Storage.getRecentSearches();
    return (
      '<div class="modal-backdrop" data-action="close-overlay" role="dialog" aria-modal="true" aria-label="البحث في سور الأزبكية">' +
        '<div class="modal-dialog">' +
          '<div class="search-modal-input-row">' +
            Icons.search({ size: 20 }) +
            '<input id="search-modal-input" class="search-modal-input" type="search" placeholder="ابحث عن أديب، رواية، مسرحية، ديوان، كتاب فكري..." autocomplete="off" />' +
            '<kbd class="ltr-kbd">ESC</kbd>' +
            '<button type="button" class="icon-btn" data-action="close-overlay" aria-label="إغلاق">' + Icons.close({ size: 18 }) + '</button>' +
          '</div>' +
          '<div id="search-modal-results" class="search-modal-results">' +
            (recent.length
              ? '<div class="search-dropdown__group-label">عمليات بحث أخيرة</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:8px;padding:4px 8px 12px;">' +
                recent.map(function (q) {
                  return '<button type="button" class="chip" data-action="fill-modal-search" data-query="' + esc(q) + '">' + esc(q) + '</button>';
                }).join('') +
                '</div>'
              : '') +
            '<div class="search-dropdown__group-label">اقتراحات سريعة</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;padding:4px 8px 10px;">' +
              ['نجيب محفوظ', 'طه حسين', 'دوستويفسكي', 'شكسبير', 'محمود درويش', 'الأيام', 'الجريمة والعقاب', 'مقدمة ابن خلدون'].map(function (s) {
                return '<button type="button" class="chip" data-action="fill-modal-search" data-query="' + esc(s) + '">' + esc(s) + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderGuideModal() {
    return '<div class="modal-backdrop" data-action="close-overlay"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="guide-modal-title">' +
      '<div class="modal-header"><h2 id="guide-modal-title" class="modal-title">تحميل الأعمال</h2><button type="button" class="icon-btn" data-action="close-overlay" aria-label="إغلاق">' + Icons.x({ size: 18 }) + '</button></div>' +
      '<div class="modal-body"><p class="prose">افتح صفحة أي عمل واضغط زر «حمّل PDF»، وسيبدأ تحميل العمل الكامل مباشرة وأنت في السور.</p></div></div></div>';
  }

  function renderDrawer(currentRoute) {
    var savedCount = Storage.getSavedWorkIds().length;
    var genres = (Catalog.meta && Catalog.meta.genres) || [];
    return (
      '<div class="drawer-backdrop" data-action="close-overlay" role="dialog" aria-modal="true" aria-label="القائمة الرئيسية">' +
        '<div class="drawer-panel">' +
          '<div class="drawer-header">' +
            '<span class="brand-title">سور الأزبكية</span>' +
            '<button type="button" class="icon-btn" data-action="close-overlay" aria-label="إغلاق القائمة">' + Icons.close({ size: 20 }) + '</button>' +
          '</div>' +
          '<nav class="drawer-nav">' +
            '<a class="drawer-nav-link' + (currentRoute.name === 'home' ? ' is-active' : '') + '" href="#/" data-action="close-overlay"><span class="drawer-nav-link__inner">' + Icons.library({ size: 18 }) + ' الرئيسية</span></a>' +
            '<a class="drawer-nav-link' + (currentRoute.name === 'section' && currentRoute.sectionId === 'arabic' ? ' is-active' : '') + '" href="#/section/arabic" data-action="close-overlay"><span class="drawer-nav-link__inner">' + Icons.feather({ size: 18 }) + ' الأدب العربي</span></a>' +
            '<a class="drawer-nav-link' + (currentRoute.name === 'section' && currentRoute.sectionId === 'world' ? ' is-active' : '') + '" href="#/section/world" data-action="close-overlay"><span class="drawer-nav-link__inner">' + Icons.globe({ size: 18 }) + ' الأدب العالمي</span></a>' +
            '<a class="drawer-nav-link' + (currentRoute.name === 'saved' ? ' is-active' : '') + '" href="#/saved" data-action="close-overlay"><span class="drawer-nav-link__inner">' + Icons.bookmark({ size: 18 }) + ' المحفوظات' + (savedCount ? ' (' + savedCount + ')' : '') + '</span></a>' +
            '<a class="drawer-nav-link' + (currentRoute.name === 'search' ? ' is-active' : '') + '" href="#/search" data-action="close-overlay"><span class="drawer-nav-link__inner">' + Icons.search({ size: 18 }) + ' البحث المتقدم</span></a>' +
            '<a class="drawer-nav-link' + (currentRoute.name === 'guide' ? ' is-active' : '') + '" href="#/guide" data-action="close-overlay"><span class="drawer-nav-link__inner">' + Icons.folder({ size: 18 }) + ' دليل الأعمال</span></a>' +
            '<div class="drawer-section-title">الفروع الأدبية</div>' +
            genres.map(function (g) {
              return '<a class="drawer-nav-link" href="#/search?genre=' + encodeURIComponent(g.id) + '" data-action="close-overlay"><span class="drawer-nav-link__inner">' + Icons.branchIcon(g.id, { size: 16 }) + ' ' + esc(g.titleAr) + '</span></a>';
            }).join('') +
          '</nav>' +
        '</div>' +
      '</div>'
    );
  }

  function renderConfirmModal(title, message, confirmActionAttr) {
    return (
      '<div class="modal-backdrop" data-action="close-overlay" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
        '<div class="modal-dialog modal-dialog--sm">' +
          '<div class="modal-header">' +
            '<h2 class="modal-title">' + esc(title) + '</h2>' +
            '<button type="button" class="icon-btn" data-action="close-overlay" aria-label="إغلاق">' + Icons.close({ size: 18 }) + '</button>' +
          '</div>' +
          '<div class="modal-body"><p class="prose">' + esc(message) + '</p></div>' +
          '<div class="modal-footer">' +
            '<button type="button" class="btn btn--danger" ' + confirmActionAttr + '>نعم، تأكيد</button>' +
            '<button type="button" class="btn btn--secondary" data-action="close-overlay">إلغاء</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  window.LibraryComponents = {
    formatAuthorsCount: formatAuthorsCount,
    formatWorksCount: formatWorksCount,
    renderBioParagraphs: renderBioParagraphs,
    renderBreadcrumbs: renderBreadcrumbs,
    renderAuthorPortrait: renderAuthorPortrait,
    renderAuthorCard: renderAuthorCard,
    renderWorkCover: renderWorkCover,
    renderWorkCard: renderWorkCard,
    renderPdfDownloadSection: renderPdfDownloadSection,
    renderPdfDownloadButton: renderPdfDownloadButton,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    renderSearchDropdown: renderSearchDropdown,
    renderSearchModal: renderSearchModal,
    renderGuideModal: renderGuideModal,
    renderDrawer: renderDrawer,
    renderConfirmModal: renderConfirmModal
  };
})(window);
