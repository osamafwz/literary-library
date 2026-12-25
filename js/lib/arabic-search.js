/* ==========================================================================
   المكتبة الأدبية — Arabic & Multilingual Text Normalization and Safety
   Classic browser global: window.LibrarySearch
   ========================================================================== */
(function (window) {
  'use strict';

  var TASHKEEL_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/g;
  var TATWEEL_RE = /\u0640/g;
  var ALEF_RE = /[أإآٱ]/g;
  var LATIN_COMBINING_RE = /[\u0300-\u036f]/g;
  var WHITESPACE_RE = /\s+/g;

  function normalizeArabic(str) {
    if (str === null || str === undefined) {
      return '';
    }
    var value = String(str);
    if (!value) {
      return '';
    }

    // Strip Arabic diacritics (tashkeel) and elongation (tatweel)
    value = value.replace(TASHKEEL_RE, '').replace(TATWEEL_RE, '');

    // Normalize common Arabic orthographic variants for forgiving search
    value = value
      .replace(ALEF_RE, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي');

    // Strip Latin combining accents while leaving Arabic characters intact
    if (typeof value.normalize === 'function') {
      value = value.replace(/[A-Za-z\u00C0-\u024F]+/g, function (latinChunk) {
        return latinChunk.normalize('NFD').replace(LATIN_COMBINING_RE, '');
      });
    }

    return value.toLowerCase().replace(WHITESPACE_RE, ' ').trim();
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) {
      return '';
    }
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function matchesQuery(text, normalizedQuery) {
    var q = normalizedQuery ? normalizeArabic(normalizedQuery) : '';
    if (!q) {
      return true;
    }
    var hay = normalizeArabic(text);
    if (!hay) {
      return false;
    }
    if (hay.indexOf(q) !== -1) {
      return true;
    }
    var tokens = q.split(' ');
    if (tokens.length > 1) {
      for (var i = 0; i < tokens.length; i++) {
        if (tokens[i] && hay.indexOf(tokens[i]) === -1) {
          return false;
        }
      }
      return true;
    }
    return false;
  }

  function tokenize(str) {
    var normalized = normalizeArabic(str);
    return normalized ? normalized.split(' ').filter(Boolean) : [];
  }

  window.LibrarySearch = {
    normalizeArabic: normalizeArabic,
    escapeHtml: escapeHtml,
    matchesQuery: matchesQuery,
    tokenize: tokenize
  };
})(window);
