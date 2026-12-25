/* ==========================================================================
   المكتبة الأدبية — نظام إدارة وتحميل ملفات PDF (آمن وصادق)
   يدعم: الملفات المرفوعة محلياً، الروابط الخارجية الآمنة (https)،
   المعاينة المحلية المؤقتة عبر المتصفح، وبطاقة القراءة القابلة للطباعة PDF.
   Classic browser global: window.LibraryPDF
   ========================================================================== */
(function (window) {
  'use strict';

  var Search = window.LibrarySearch;
  var esc = Search ? Search.escapeHtml : function (s) { return String(s || ''); };

  // Ephemeral in-browser ObjectURLs keyed by slot key (e.g. "workId::arabic")
  var localFiles = {};
  // Cache of HEAD availability checks over http(s)
  var localHeadCache = {};

  function slotKey(workId, slot) {
    return workId + '::' + slot;
  }

  function isSafeExternalUrl(url) {
    if (typeof url !== 'string') return false;
    var trimmed = url.trim();
    if (!trimmed) return false;
    try {
      var parsed = new URL(trimmed, window.location.href);
      return parsed.protocol === 'https:';
    } catch (e) {
      return false;
    }
  }

  function isSafeRelativePath(path) {
    if (typeof path !== 'string') return false;
    var trimmed = path.trim();
    if (!trimmed) return false;
    if (/^(javascript|data|vbscript|file):/i.test(trimmed)) return false;
    if (trimmed.indexOf('..') !== -1) return false;
    return /^[a-zA-Z0-9._\-\/]+$/.test(trimmed);
  }

  function getResource(work, slot) {
    if (!work || !work.downloads) return null;
    if (work.downloads.mode === 'single') {
      return slot === 'arabic' ? work.downloads.arabic : null;
    }
    if (work.downloads.mode === 'dual') {
      if (slot === 'arabic') return work.downloads.arabicTranslation;
      if (slot === 'original') return work.downloads.originalEdition;
    }
    return null;
  }

  function getLocalAttachment(workId, slot) {
    return localFiles[slotKey(workId, slot)] || null;
  }

  function attachLocalFile(workId, slot, file) {
    var key = slotKey(workId, slot);
    if (localFiles[key] && localFiles[key].url) {
      try { URL.revokeObjectURL(localFiles[key].url); } catch (e) { /* noop */ }
    }
    var objectUrl = URL.createObjectURL(file);
    var sizeMb = file.size > 0 ? (file.size / (1024 * 1024)).toFixed(2) + ' MB' : '';
    localFiles[key] = {
      url: objectUrl,
      name: file.name || (workId + '.pdf'),
      sizeLabel: sizeMb
    };
    return localFiles[key];
  }

  function clearLocalFile(workId, slot) {
    var key = slotKey(workId, slot);
    if (localFiles[key] && localFiles[key].url) {
      try { URL.revokeObjectURL(localFiles[key].url); } catch (e) { /* noop */ }
    }
    delete localFiles[key];
  }

  function resolveDownloadInfo(work, slot) {
    var res = getResource(work, slot);
    if (!res) return { status: 'missing', path: '', resource: null };

    var local = getLocalAttachment(work.id, slot);
    if (local) {
      return {
        status: 'local',
        href: local.url,
        filename: local.name,
        sizeLabel: local.sizeLabel,
        path: res.path || '',
        resource: res
      };
    }

    if (res.status === 'external_verified' && isSafeExternalUrl(res.url)) {
      return {
        status: 'external',
        href: res.url.trim(),
        path: res.path || '',
        sizeLabel: res.fileSizeLabel || '',
        resource: res
      };
    }

    var relPath = res.path || res.url || '';
    if (relPath && isSafeRelativePath(relPath)) {
      if (res.status === 'available' || localHeadCache[relPath] === true) {
        return {
          status: 'available',
          href: relPath,
          filename: relPath.split('/').pop() || (work.id + '.pdf'),
          path: relPath,
          sizeLabel: res.fileSizeLabel || '',
          resource: res
        };
      }
      return {
        status: 'pending',
        path: relPath,
        sizeLabel: res.fileSizeLabel || '',
        resource: res
      };
    }

    return {
      status: 'pending',
      path: relPath,
      sizeLabel: '',
      resource: res
    };
  }

  // Silently check if a local PDF exists when running over http/https
  function probeLocalPdf(path, callback) {
    if (!path || !isSafeRelativePath(path)) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    if (typeof localHeadCache[path] === 'boolean') {
      if (localHeadCache[path] && callback) callback(true);
      return;
    }
    fetch(path, { method: 'HEAD' })
      .then(function (resp) {
        var ct = (resp.headers.get('content-type') || '').toLowerCase();
        var ok = resp.ok && (ct.indexOf('pdf') !== -1 || ct === '' || ct.indexOf('octet-stream') !== -1);
        localHeadCache[path] = ok;
        if (ok && callback) callback(true);
      })
      .catch(function () {
        localHeadCache[path] = false;
      });
  }

  function triggerDownload(info) {
    if (!info || !info.href) return false;
    if (info.status === 'external') {
      return false;
    }
    var a = document.createElement('a');
    a.href = info.href;
    a.download = info.filename || 'book.pdf';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  }

  function startDownload(work) {
    var d = work && work.pdfDownload;
    if (!d || !d.pdfUrl) return false;
    var base = String(window.PDF_PROXY_BASE_URL || '').replace(/\/$/, '');
    var filename = (work.titleAr || work.id || 'book') + '.pdf';
    var href = base
      ? base + '/?url=' + encodeURIComponent(d.pdfUrl) + '&name=' + encodeURIComponent(filename)
      : d.pdfUrl;
    var a = document.createElement('a');
    a.href = href;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  }

  function renderPrintDossier(work, author, meta) {
    var root = document.getElementById('print-dossier-root');
    if (!root || !work || !author) return;

    var genre = meta && meta.genreMap ? meta.genreMap[work.genreId] : null;
    var section = meta && meta.sectionMap ? meta.sectionMap[work.sectionId] : null;
    var isWorld = work.sectionId === 'world';
    var arRes = getResource(work, 'arabic');
    var origRes = isWorld ? getResource(work, 'original') : null;

    var quotesHtml = '';
    if (Array.isArray(work.quotes) && work.quotes.length) {
      quotesHtml = '<div class="dossier-section">' +
        '<h3>مقتبس مختار</h3>' +
        work.quotes.map(function (q) {
          return '<blockquote class="dossier-quote">«' + esc(q.textAr) + '»</blockquote>';
        }).join('') +
        '</div>';
    }

    var themesHtml = '';
    if (Array.isArray(work.themesAr) && work.themesAr.length) {
      themesHtml = '<p class="dossier-meta-line"><strong>المحاور:</strong> ' + esc(work.themesAr.join(' • ')) + '</p>';
    }

    var pathsHtml = '<div class="dossier-section">' +
      '<h3>مسارات ملفات PDF المتوقعة في المكتبة</h3>' +
      (arRes && arRes.path ? '<p class="dossier-path"><strong>' + (isWorld ? 'الترجمة العربية:' : 'نسخة الكتاب:') + '</strong> <span dir="ltr">' + esc(arRes.path) + '</span></p>' : '') +
      (origRes && origRes.path ? '<p class="dossier-path"><strong>العمل الأصلي:</strong> <span dir="ltr">' + esc(origRes.path) + '</span></p>' : '') +
      '</div>';

    root.innerHTML =
      '<div class="dossier-card">' +
        '<div class="dossier-header">' +
          '<div class="dossier-brand">المكتبة الأدبية — بطاقة عمل أدبي</div>' +
          '<div class="dossier-badges">' +
            esc(section ? section.titleAr : '') +
            (genre ? ' · ' + esc(genre.titleAr) : '') +
          '</div>' +
        '</div>' +
        '<h1 class="dossier-title">' + esc(work.titleAr) + '</h1>' +
        (work.titleOriginal ? '<p class="dossier-original" dir="ltr">' + esc(work.titleOriginal) + '</p>' : '') +
        '<div class="dossier-meta">' +
          '<p class="dossier-meta-line"><strong>المؤلف:</strong> ' + esc(author.nameAr) +
            (author.nameOriginal ? ' (<span dir="ltr">' + esc(author.nameOriginal) + '</span>)' : '') +
            ' · ' + esc(author.lifespanLabel || '') + '</p>' +
          '<p class="dossier-meta-line"><strong>البلد / اللغة:</strong> ' + esc(author.countryAr || '') +
            (work.originalLanguageLabelAr ? ' · ' + esc(work.originalLanguageLabelAr) : '') + '</p>' +
          '<p class="dossier-meta-line"><strong>سنة النشر:</strong> ' + esc(work.publicationYearLabel || String(work.publicationYear || '')) + '</p>' +
          (arRes && arRes.translatorAr ? '<p class="dossier-meta-line"><strong>المترجم:</strong> ' + esc(arRes.translatorAr) + '</p>' : '') +
          themesHtml +
        '</div>' +
        (work.pdfDownload && work.pdfDownload.publisher
          ? '<div class="dossier-section"><h3>الناشر</h3><p class="dossier-prose">' + esc(work.pdfDownload.publisher) + '</p></div>'
          : '') +
        quotesHtml +
        '<div class="dossier-section">' +
          '<h3>عن المؤلف</h3>' +
          '<p class="dossier-prose">' + esc(author.shortBioAr || '') + '</p>' +
        '</div>' +
        pathsHtml +
        '<div class="dossier-footer">' +
          'بطاقة تعريفية صادرة عن «المكتبة الأدبية» — للحفظ بصيغة PDF اختر «حفظ بتنسيق PDF / Save as PDF» من نافذة الطباعة.' +
        '</div>' +
      '</div>';

    window.setTimeout(function () {
      window.print();
    }, 60);
  }

  function formatDownloadStatusLabel(status) {
    if (status === 'available' || status === 'external') return 'متوفر PDF';
    if (status === 'local') return 'معاينة محلية';
    return 'PDF قيد الإضافة';
  }

  function cleanupAll() {
    Object.keys(localFiles).forEach(function (k) {
      if (localFiles[k] && localFiles[k].url) {
        try { URL.revokeObjectURL(localFiles[k].url); } catch (e) { /* noop */ }
      }
    });
    localFiles = {};
  }

  window.addEventListener('beforeunload', cleanupAll);

  window.LibraryPDF = {
    getResource: getResource,
    getLocalAttachment: getLocalAttachment,
    attachLocalFile: attachLocalFile,
    clearLocalFile: clearLocalFile,
    resolveDownloadInfo: resolveDownloadInfo,
    probeLocalPdf: probeLocalPdf,
    triggerDownload: triggerDownload,
    startDownload: startDownload,
    renderPrintDossier: renderPrintDossier,
    formatDownloadStatusLabel: formatDownloadStatusLabel,
    isSafeExternalUrl: isSafeExternalUrl,
    isSafeRelativePath: isSafeRelativePath
  };
})(window);
