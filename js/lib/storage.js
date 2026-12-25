/* ==========================================================================
   المكتبة الأدبية — Safe localStorage Persistence Layer
   Classic browser global: window.LibraryStorage
   ========================================================================== */
(function (window) {
  'use strict';

  var KEYS = {
    THEME: 'literary_library_theme',
    SAVED_WORKS: 'literary_library_saved_works',
    SAVED_AUTHORS: 'literary_library_saved_authors',
    NOTES: 'literary_library_notes',
    RECENT_SEARCHES: 'literary_library_recent_searches'
  };

  var MAX_RECENT_SEARCHES = 6;
  var memoryFallback = {};

  function hasLocalStorage() {
    try {
      var testKey = '__literary_library_probe__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }

  var storageAvailable = hasLocalStorage();

  function readRaw(key) {
    if (storageAvailable) {
      try {
        return window.localStorage.getItem(key);
      } catch (e) {
        return Object.prototype.hasOwnProperty.call(memoryFallback, key) ? memoryFallback[key] : null;
      }
    }
    return Object.prototype.hasOwnProperty.call(memoryFallback, key) ? memoryFallback[key] : null;
  }

  function writeRaw(key, value) {
    if (storageAvailable) {
      try {
        window.localStorage.setItem(key, value);
        return true;
      } catch (e) {
        memoryFallback[key] = value;
        return false;
      }
    }
    memoryFallback[key] = value;
    return false;
  }

  function readJson(key, fallback) {
    var raw = readRaw(key);
    if (!raw) return fallback;
    try {
      var parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      return writeRaw(key, JSON.stringify(value));
    } catch (e) {
      return false;
    }
  }

  function sanitizeStringArray(arr, limit) {
    if (!Array.isArray(arr)) return [];
    var seen = {};
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var item = typeof arr[i] === 'string' ? arr[i].trim() : '';
      if (!item || seen[item]) continue;
      seen[item] = true;
      out.push(item);
      if (limit && out.length >= limit) break;
    }
    return out;
  }

  function sanitizeNotes(obj) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
    var out = {};
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) {
      var k = String(keys[i]).trim();
      var v = typeof obj[k] === 'string' ? obj[k] : '';
      if (k && v.trim()) {
        out[k] = v;
      }
    }
    return out;
  }

  function applyTheme(theme) {
    var valid = theme === 'dark' ? 'dark' : 'light';
    if (window.document && window.document.documentElement) {
      window.document.documentElement.setAttribute('data-theme', valid);
    }
    return valid;
  }

  var api = {
    KEYS: KEYS,

    isAvailable: function () {
      return storageAvailable;
    },

    /* Theme */
    getTheme: function () {
      var raw = readRaw(KEYS.THEME);
      return raw === 'dark' ? 'dark' : 'light';
    },

    setTheme: function (theme) {
      var valid = applyTheme(theme);
      writeRaw(KEYS.THEME, valid);
      return valid;
    },

    toggleTheme: function () {
      var next = this.getTheme() === 'dark' ? 'light' : 'dark';
      return this.setTheme(next);
    },

    /* Saved Works */
    getSavedWorkIds: function () {
      return sanitizeStringArray(readJson(KEYS.SAVED_WORKS, []));
    },

    isWorkSaved: function (workId) {
      if (!workId) return false;
      return this.getSavedWorkIds().indexOf(String(workId)) !== -1;
    },

    addSavedWork: function (workId) {
      var id = String(workId || '').trim();
      if (!id) return this.getSavedWorkIds();
      var list = this.getSavedWorkIds();
      if (list.indexOf(id) === -1) {
        list.unshift(id);
        writeJson(KEYS.SAVED_WORKS, list);
      }
      return list;
    },

    removeSavedWork: function (workId) {
      var id = String(workId || '').trim();
      var list = this.getSavedWorkIds().filter(function (item) { return item !== id; });
      writeJson(KEYS.SAVED_WORKS, list);
      return list;
    },

    toggleSavedWork: function (workId) {
      var id = String(workId || '').trim();
      if (!id) return false;
      if (this.isWorkSaved(id)) {
        this.removeSavedWork(id);
        return false;
      }
      this.addSavedWork(id);
      return true;
    },

    clearSavedWorks: function () {
      writeJson(KEYS.SAVED_WORKS, []);
    },

    /* Saved Authors */
    getSavedAuthorIds: function () {
      return sanitizeStringArray(readJson(KEYS.SAVED_AUTHORS, []));
    },

    isAuthorSaved: function (authorId) {
      if (!authorId) return false;
      return this.getSavedAuthorIds().indexOf(String(authorId)) !== -1;
    },

    addSavedAuthor: function (authorId) {
      var id = String(authorId || '').trim();
      if (!id) return this.getSavedAuthorIds();
      var list = this.getSavedAuthorIds();
      if (list.indexOf(id) === -1) {
        list.unshift(id);
        writeJson(KEYS.SAVED_AUTHORS, list);
      }
      return list;
    },

    removeSavedAuthor: function (authorId) {
      var id = String(authorId || '').trim();
      var list = this.getSavedAuthorIds().filter(function (item) { return item !== id; });
      writeJson(KEYS.SAVED_AUTHORS, list);
      return list;
    },

    toggleSavedAuthor: function (authorId) {
      var id = String(authorId || '').trim();
      if (!id) return false;
      if (this.isAuthorSaved(id)) {
        this.removeSavedAuthor(id);
        return false;
      }
      this.addSavedAuthor(id);
      return true;
    },

    clearSavedAuthors: function () {
      writeJson(KEYS.SAVED_AUTHORS, []);
    },

    getSavedCount: function () {
      return this.getSavedWorkIds().length + this.getSavedAuthorIds().length;
    },

    /* Personal Reading Notes */
    getPersonalNotes: function () {
      return sanitizeNotes(readJson(KEYS.NOTES, {}));
    },

    getNote: function (workId) {
      if (!workId) return '';
      var notes = this.getPersonalNotes();
      return notes[String(workId)] || '';
    },

    setNote: function (workId, text) {
      var id = String(workId || '').trim();
      if (!id) return false;
      var notes = this.getPersonalNotes();
      var val = typeof text === 'string' ? text : '';
      if (val.trim()) {
        notes[id] = val;
      } else {
        delete notes[id];
      }
      return writeJson(KEYS.NOTES, notes);
    },

    deleteNote: function (workId) {
      var id = String(workId || '').trim();
      if (!id) return false;
      var notes = this.getPersonalNotes();
      delete notes[id];
      return writeJson(KEYS.NOTES, notes);
    },

    /* Recent Searches (max 6) */
    getRecentSearches: function () {
      return sanitizeStringArray(readJson(KEYS.RECENT_SEARCHES, []), MAX_RECENT_SEARCHES);
    },

    addRecentSearch: function (query) {
      var q = typeof query === 'string' ? query.trim() : '';
      if (q.length < 2) return this.getRecentSearches();
      var normFn = window.LibrarySearch && window.LibrarySearch.normalizeArabic;
      var normQ = normFn ? normFn(q) : q.toLowerCase();
      var existing = this.getRecentSearches().filter(function (item) {
        var normItem = normFn ? normFn(item) : item.toLowerCase();
        return normItem !== normQ;
      });
      existing.unshift(q);
      var capped = existing.slice(0, MAX_RECENT_SEARCHES);
      writeJson(KEYS.RECENT_SEARCHES, capped);
      return capped;
    },

    removeRecentSearch: function (query) {
      var q = typeof query === 'string' ? query.trim() : '';
      var list = this.getRecentSearches().filter(function (item) { return item !== q; });
      writeJson(KEYS.RECENT_SEARCHES, list);
      return list;
    },

    clearRecentSearches: function () {
      writeJson(KEYS.RECENT_SEARCHES, []);
    },

    /* Backup Export / Import */
    exportData: function () {
      var payload = {
        app: 'literary-library',
        version: 1,
        exportedAt: new Date().toISOString(),
        theme: this.getTheme(),
        savedWorkIds: this.getSavedWorkIds(),
        savedAuthorIds: this.getSavedAuthorIds(),
        personalNotes: this.getPersonalNotes(),
        recentSearches: this.getRecentSearches()
      };
      return JSON.stringify(payload, null, 2);
    },

    importData: function (jsonString) {
      if (typeof jsonString !== 'string' || !jsonString.trim()) {
        return { ok: false, error: 'الملف فارغ أو غير صالح.' };
      }
      var parsed;
      try {
        parsed = JSON.parse(jsonString);
      } catch (e) {
        return { ok: false, error: 'تعذّر قراءة صيغة JSON. تأكد من سلامة ملف النسخة الاحتياطية.' };
      }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { ok: false, error: 'بنية البيانات غير متوافقة مع المكتبة الأدبية.' };
      }

      var hasKnownField =
        Array.isArray(parsed.savedWorkIds) ||
        Array.isArray(parsed.savedAuthorIds) ||
        (parsed.personalNotes && typeof parsed.personalNotes === 'object') ||
        Array.isArray(parsed.recentSearches) ||
        parsed.theme === 'light' ||
        parsed.theme === 'dark';

      if (!hasKnownField) {
        return { ok: false, error: 'لا يحتوي الملف على بيانات مكتبة صالحة للاستيراد.' };
      }

      var works = Array.isArray(parsed.savedWorkIds)
        ? sanitizeStringArray(parsed.savedWorkIds)
        : this.getSavedWorkIds();
      var authors = Array.isArray(parsed.savedAuthorIds)
        ? sanitizeStringArray(parsed.savedAuthorIds)
        : this.getSavedAuthorIds();
      var notes = parsed.personalNotes && typeof parsed.personalNotes === 'object'
        ? sanitizeNotes(parsed.personalNotes)
        : this.getPersonalNotes();
      var searches = Array.isArray(parsed.recentSearches)
        ? sanitizeStringArray(parsed.recentSearches, MAX_RECENT_SEARCHES)
        : this.getRecentSearches();

      writeJson(KEYS.SAVED_WORKS, works);
      writeJson(KEYS.SAVED_AUTHORS, authors);
      writeJson(KEYS.NOTES, notes);
      writeJson(KEYS.RECENT_SEARCHES, searches);

      if (parsed.theme === 'light' || parsed.theme === 'dark') {
        this.setTheme(parsed.theme);
      }

      return {
        ok: true,
        summary: {
          works: works.length,
          authors: authors.length,
          notes: Object.keys(notes).length
        }
      };
    },

    clearAllSaved: function () {
      writeJson(KEYS.SAVED_WORKS, []);
      writeJson(KEYS.SAVED_AUTHORS, []);
      writeJson(KEYS.NOTES, {});
      writeJson(KEYS.RECENT_SEARCHES, []);
    }
  };

  window.LibraryStorage = api;
})(window);
