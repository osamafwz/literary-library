/* ==========================================================================
   المكتبة الأدبية — فهرس البيانات الموحّد ومساعدات التصفية والترتيب
   Classic browser global: window.LibraryCatalog
   ========================================================================== */
(function (window) {
  'use strict';

  var Search = window.LibrarySearch;
  var Meta = window.LibraryMeta || {
    sections: [],
    genres: [],
    eras: [],
    languages: [],
    sectionMap: {},
    genreMap: {},
    eraMap: {},
    languageMap: {}
  };

  var arabicAuthors = [], worldAuthors = [], arabicWorks = [], worldWorks = [];
  var allAuthors = [], allWorks = [], authorMap = {}, workMap = {}, worksByAuthorMap = {};

  // (Re)build indexes from the global data arrays. Called at load with the base
  // catalogue, and again by js/app.js after the deferred data files arrive.
  function rebuild() {
    arabicAuthors = Array.isArray(window.LibraryArabicAuthors) ? window.LibraryArabicAuthors : [];
    worldAuthors = Array.isArray(window.LibraryWorldAuthors) ? window.LibraryWorldAuthors : [];
    arabicWorks = Array.isArray(window.LibraryArabicWorks) ? window.LibraryArabicWorks : [];
    worldWorks = Array.isArray(window.LibraryWorldWorks) ? window.LibraryWorldWorks : [];
    allAuthors = arabicAuthors.concat(worldAuthors);
    allWorks = arabicWorks.concat(worldWorks);
    authorMap = {};
    allAuthors.forEach(function (a) { if (a && a.id) authorMap[a.id] = a; });
    workMap = {};
    worksByAuthorMap = {};
    allWorks.forEach(function (w) {
      if (!w || !w.id) return;
      workMap[w.id] = w;
      if (!worksByAuthorMap[w.authorId]) worksByAuthorMap[w.authorId] = [];
      worksByAuthorMap[w.authorId].push(w);
    });
    Object.keys(worksByAuthorMap).forEach(function (aid) {
      worksByAuthorMap[aid].sort(function (a, b) {
        return (a.publicationYear || 0) - (b.publicationYear || 0);
      });
    });
    if (window.LibraryCatalog) {
      window.LibraryCatalog.allAuthors = allAuthors;
      window.LibraryCatalog.allWorks = allWorks;
    }
  }
  rebuild();

  function norm(text) {
    return Search ? Search.normalizeArabic(text) : String(text || '').toLowerCase();
  }

  function matchText(text, normQuery) {
    if (!normQuery) return true;
    return Search ? Search.matchesQuery(text, normQuery) : norm(text).indexOf(normQuery) !== -1;
  }

  function getRank(author) {
    return typeof author.importanceRank === 'number' ? author.importanceRank : 9999;
  }

  function getWorkCount(authorId) {
    var loaded = (worksByAuthorMap[authorId] || []).length;
    var pre = (Meta.baseAuthorWorkCounts && Meta.baseAuthorWorkCounts[authorId]) || 0;
    return Math.max(loaded, pre);
  }

  function sortAuthors(list, sortBy) {
    var copy = list.slice();
    var mode = sortBy || 'importance';
    copy.sort(function (a, b) {
      if (mode === 'name') {
        return String(a.nameAr || '').localeCompare(String(b.nameAr || ''), 'ar');
      }
      if (mode === 'birthYearAsc') {
        return (a.birthYear || 0) - (b.birthYear || 0);
      }
      if (mode === 'birthYearDesc') {
        return (b.birthYear || 0) - (a.birthYear || 0);
      }
      if (mode === 'workCountDesc') {
        var diff = getWorkCount(b.id) - getWorkCount(a.id);
        return diff !== 0 ? diff : getRank(a) - getRank(b);
      }
      // Default: الأكثر أهمية وتأثيراً (importanceRank تصاعدي: 1 = الأعلى تأثيراً)
      var rankDiff = getRank(a) - getRank(b);
      if (rankDiff !== 0) return rankDiff;
      return String(a.nameAr || '').localeCompare(String(b.nameAr || ''), 'ar');
    });
    return copy;
  }

  function getAuthorById(id) {
    return authorMap[id] || null;
  }

  function getWorkById(id) {
    return workMap[id] || null;
  }

  function getSection(id) {
    return (Meta.sectionMap && Meta.sectionMap[id]) || null;
  }

  function getGenre(id) {
    return (Meta.genreMap && Meta.genreMap[id]) || null;
  }

  function getEra(id) {
    return (Meta.eraMap && Meta.eraMap[id]) || null;
  }

  function getLanguage(code) {
    return (Meta.languageMap && Meta.languageMap[code]) || null;
  }

  function getWorksByAuthor(authorId, genreId) {
    var list = worksByAuthorMap[authorId] || [];
    if (!genreId || genreId === 'all') return list.slice();
    return list.filter(function (w) { return w.genreId === genreId; });
  }

  function getAuthors(opts) {
    opts = opts || {};
    var sectionId = opts.sectionId || 'all';
    var genreId = opts.genreId || 'all';
    var eraId = opts.eraId || 'all';
    var country = opts.country || 'all';
    var language = opts.language || 'all';
    var normQuery = opts.query ? norm(opts.query) : '';

    var filtered = allAuthors.filter(function (a) {
      if (sectionId !== 'all' && a.sectionId !== sectionId) return false;
      if (genreId !== 'all' && (!Array.isArray(a.genres) || a.genres.indexOf(genreId) === -1)) return false;
      if (eraId !== 'all' && a.eraId !== eraId) return false;
      if (country !== 'all' && a.countryAr !== country) return false;
      if (language !== 'all' && a.originalLanguage !== language) return false;
      if (normQuery) {
        var haystack = [
          a.nameAr,
          a.nameOriginal || '',
          a.countryAr || '',
          a.shortBioAr || ''
        ].join(' ');
        if (!matchText(haystack, normQuery)) return false;
      }
      return true;
    });

    return sortAuthors(filtered, opts.sortBy || 'importance');
  }

  function getWorks(opts) {
    opts = opts || {};
    var sectionId = opts.sectionId || 'all';
    var genreId = opts.genreId || 'all';
    var normQuery = opts.query ? norm(opts.query) : '';

    var filtered = allWorks.filter(function (w) {
      if (sectionId !== 'all' && w.sectionId !== sectionId) return false;
      if (genreId !== 'all' && w.genreId !== genreId) return false;
      if (normQuery) {
        var author = authorMap[w.authorId];
        var haystack = [
          w.titleAr,
          w.titleOriginal || '',
          author ? author.nameAr : '',
          author && author.nameOriginal ? author.nameOriginal : '',
          Array.isArray(w.themesAr) ? w.themesAr.join(' ') : '',
          w.synopsisAr || ''
        ].join(' ');
        if (!matchText(haystack, normQuery)) return false;
      }
      return true;
    });

    // Order works by their author's importanceRank, then publicationYear
    filtered.sort(function (a, b) {
      var authA = authorMap[a.authorId];
      var authB = authorMap[b.authorId];
      var rA = authA ? getRank(authA) : 9999;
      var rB = authB ? getRank(authB) : 9999;
      if (rA !== rB) return rA - rB;
      return (a.publicationYear || 0) - (b.publicationYear || 0);
    });

    return filtered;
  }

  function getFeaturedAuthors(limit) {
    var picks = [];
    // Alternate top featured from Arabic & World ordered by importanceRank
    var ar = sortAuthors(arabicAuthors.filter(function (a) { return a.featured; }), 'importance');
    var wd = sortAuthors(worldAuthors.filter(function (a) { return a.featured; }), 'importance');
    var maxLen = Math.max(ar.length, wd.length);
    for (var i = 0; i < maxLen; i++) {
      if (ar[i]) picks.push(ar[i]);
      if (wd[i]) picks.push(wd[i]);
    }
    return typeof limit === 'number' ? picks.slice(0, limit) : picks;
  }

  function getFeaturedWorks(limit) {
    var ar = arabicWorks.filter(function (w) { return w.featured; });
    var wd = worldWorks.filter(function (w) { return w.featured; });
    var picks = [];
    var maxLen = Math.max(ar.length, wd.length);
    for (var i = 0; i < maxLen; i++) {
      if (ar[i]) picks.push(ar[i]);
      if (wd[i]) picks.push(wd[i]);
    }
    return typeof limit === 'number' ? picks.slice(0, limit) : picks;
  }

  function getSectionCountries(sectionId) {
    var set = {};
    var out = [];
    allAuthors.forEach(function (a) {
      if (sectionId !== 'all' && a.sectionId !== sectionId) return;
      if (a.countryAr && !set[a.countryAr]) {
        set[a.countryAr] = true;
        out.push(a.countryAr);
      }
    });
    return out.sort(function (a, b) { return a.localeCompare(b, 'ar'); });
  }

  function getSectionLanguages(sectionId) {
    var set = {};
    var out = [];
    allAuthors.forEach(function (a) {
      if (sectionId !== 'all' && a.sectionId !== sectionId) return;
      var code = a.originalLanguage;
      if (code && !set[code]) {
        set[code] = true;
        var metaLang = getLanguage(code);
        out.push({
          code: code,
          labelAr: metaLang ? metaLang.labelAr : code
        });
      }
    });
    return out.sort(function (a, b) { return a.labelAr.localeCompare(b.labelAr, 'ar'); });
  }

  function getSectionCounts(sectionId) {
    var authors = sectionId === 'all'
      ? allAuthors
      : allAuthors.filter(function (a) { return a.sectionId === sectionId; });
    var works = sectionId === 'all'
      ? allWorks
      : allWorks.filter(function (w) { return w.sectionId === sectionId; });

    var authorsByGenre = {};
    var worksByGenre = {};
    (Meta.genres || []).forEach(function (g) {
      authorsByGenre[g.id] = 0;
      worksByGenre[g.id] = 0;
    });

    authors.forEach(function (a) {
      (a.genres || []).forEach(function (gid) {
        if (typeof authorsByGenre[gid] === 'number') authorsByGenre[gid]++;
      });
    });
    works.forEach(function (w) {
      if (typeof worksByGenre[w.genreId] === 'number') worksByGenre[w.genreId]++;
    });

    // Before deferred data loads only the base catalogue is present, so
    // floor every count at the precomputed full-catalogue value in meta.js.
    var pre = (Meta.sectionStats && Meta.sectionStats[sectionId]) || null;
    if (pre) {
      (Meta.genres || []).forEach(function (g) {
        if (pre.authorsByGenre) authorsByGenre[g.id] = Math.max(authorsByGenre[g.id] || 0, pre.authorsByGenre[g.id] || 0);
        if (pre.worksByGenre) worksByGenre[g.id] = Math.max(worksByGenre[g.id] || 0, pre.worksByGenre[g.id] || 0);
      });
    }
    return {
      authorsTotal: Math.max(authors.length, (pre && pre.authorsTotal) || 0),
      worksTotal: Math.max(works.length, (pre && pre.worksTotal) || 0),
      authorsByGenre: authorsByGenre,
      worksByGenre: worksByGenre
    };
  }

  function getRelatedWorks(work, limit) {
    limit = limit || 4;
    if (!work) return [];
    var sameAuthor = allWorks.filter(function (w) {
      return w.id !== work.id && w.authorId === work.authorId;
    });
    var sameGenreSection = allWorks.filter(function (w) {
      return w.id !== work.id && w.authorId !== work.authorId && w.sectionId === work.sectionId && w.genreId === work.genreId;
    });
    var sameGenreOther = allWorks.filter(function (w) {
      return w.id !== work.id && w.authorId !== work.authorId && w.sectionId !== work.sectionId && w.genreId === work.genreId;
    });

    var combined = sameAuthor.concat(sameGenreSection, sameGenreOther);
    var seen = {};
    var unique = [];
    for (var i = 0; i < combined.length; i++) {
      var item = combined[i];
      if (!seen[item.id]) {
        seen[item.id] = true;
        unique.push(item);
      }
      if (unique.length >= limit) break;
    }
    return unique;
  }

  function searchAll(query, opts) {
    opts = opts || {};
    var normQuery = norm(query);
    if (!normQuery) return { authors: [], works: [] };

    var authors = getAuthors({
      sectionId: opts.sectionId || 'all',
      genreId: opts.genreId || 'all',
      query: normQuery,
      sortBy: 'importance'
    });

    var works = getWorks({
      sectionId: opts.sectionId || 'all',
      genreId: opts.genreId || 'all',
      query: normQuery
    });

    return {
      authors: opts.authorLimit ? authors.slice(0, opts.authorLimit) : authors,
      works: opts.workLimit ? works.slice(0, opts.workLimit) : works,
      authorsTotal: authors.length,
      worksTotal: works.length
    };
  }

  function getStats() {
    var arabic = getSectionCounts('arabic');
    var world = getSectionCounts('world');
    return {
      totalAuthors: Math.max(allAuthors.length, (Meta.totals && Meta.totals.authors) || 0),
      totalWorks: Math.max(allWorks.length, (Meta.totals && Meta.totals.works) || 0),
      totalGenres: (Meta.genres || []).length,
      arabic: arabic,
      world: world
    };
  }

  window.LibraryCatalog = {
    meta: Meta,
    allAuthors: allAuthors,
    allWorks: allWorks,
    getAuthorById: getAuthorById,
    getWorkById: getWorkById,
    getSection: getSection,
    getGenre: getGenre,
    getEra: getEra,
    getLanguage: getLanguage,
    getWorksByAuthor: getWorksByAuthor,
    getWorkCount: getWorkCount,
    getAuthors: getAuthors,
    getWorks: getWorks,
    getFeaturedAuthors: getFeaturedAuthors,
    getFeaturedWorks: getFeaturedWorks,
    getSectionCountries: getSectionCountries,
    getSectionLanguages: getSectionLanguages,
    getSectionCounts: getSectionCounts,
    getRelatedWorks: getRelatedWorks,
    searchAll: searchAll,
    getStats: getStats,
    sortAuthors: sortAuthors,
    rebuild: rebuild
  };
})(window);
