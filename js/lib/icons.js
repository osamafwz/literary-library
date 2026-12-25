/* ==========================================================================
   المكتبة الأدبية — Crisp Inline SVG Icon Library
   Classic browser global: window.LibraryIcons
   ========================================================================== */
(function (window) {
  'use strict';

  function parseOpts(opts, defaultSize) {
    var size = defaultSize || 20;
    var className = '';
    var strokeWidth = 1.75;
    if (typeof opts === 'string') {
      className = opts;
    } else if (typeof opts === 'number') {
      size = opts;
    } else if (opts && typeof opts === 'object') {
      if (opts.size) size = opts.size;
      if (opts.className) className = opts.className;
      if (opts.strokeWidth) strokeWidth = opts.strokeWidth;
    }
    return { size: size, className: className, strokeWidth: strokeWidth };
  }

  function icon(body, opts, defaultSize) {
    var o = parseOpts(opts, defaultSize);
    var cls = o.className ? 'icon ' + o.className : 'icon';
    return (
      '<svg class="' + cls + '" width="' + o.size + '" height="' + o.size +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
      o.strokeWidth + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body +
      '</svg>'
    );
  }

  function filledIcon(body, opts, defaultSize) {
    var o = parseOpts(opts, defaultSize);
    var cls = o.className ? 'icon ' + o.className : 'icon';
    return (
      '<svg class="' + cls + '" width="' + o.size + '" height="' + o.size +
      '" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body +
      '</svg>'
    );
  }

  window.LibraryIcons = {
    logoMark: function (opts) {
      var o = parseOpts(opts, 36);
      var cls = o.className ? 'icon icon-logo-mark ' + o.className : 'icon icon-logo-mark';
      return (
        '<svg class="' + cls + '" width="' + o.size + '" height="' + o.size +
        '" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">' +
        '<rect x="2" y="2" width="36" height="36" rx="7" fill="var(--brand-primary)" />' +
        '<rect x="5.5" y="5.5" width="29" height="29" rx="4.5" stroke="var(--border-gilded)" stroke-width="1.2" opacity="0.9" />' +
        '<path d="M20 12.5c-3.4 0-7.2 1.2-9.5 3v12.8c2.3-1.8 6.1-3 9.5-3 3.4 0 7.2 1.2 9.5 3V15.5c-2.3-1.8-6.1-3-9.5-3Z" stroke="#F8F4EC" stroke-width="1.7" stroke-linejoin="round"/>' +
        '<line x1="20" y1="12.5" x2="20" y2="25.3" stroke="var(--border-gilded)" stroke-width="1.4" />' +
        '<circle cx="20" cy="30.2" r="1.2" fill="var(--border-gilded)" />' +
        '</svg>'
      );
    },

    search: function (opts) {
      return icon('<circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.8-3.8"/>', opts);
    },

    bookOpen: function (opts) {
      return icon(
        '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a3 3 0 0 1 2 1 3 3 0 0 1 2-1h5.5A2.5 2.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 0 0-2 1 2 2 0 0 0-2-1H3.5A1.5 1.5 0 0 1 2 18.5Z"/>' +
        '<path d="M12 4v17"/>',
        opts
      );
    },

    book: function (opts) {
      return icon(
        '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
        opts
      );
    },

    feather: function (opts) {
      return icon(
        '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>' +
        '<line x1="16" y1="8" x2="2" y2="22"/>' +
        '<line x1="17.5" y1="15" x2="9" y2="15"/>',
        opts
      );
    },

    drama: function (opts) {
      return icon(
        '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5V12a8 8 0 0 1-16 0Z"/>' +
        '<circle cx="9.2" cy="10" r="0.9" fill="currentColor" stroke="none"/>' +
        '<circle cx="14.8" cy="10" r="0.9" fill="currentColor" stroke="none"/>' +
        '<path d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"/>',
        opts
      );
    },

    brain: function (opts) {
      return icon(
        '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>' +
        '<path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>' +
        '<path d="M12 5v14"/>' +
        '<path d="M8.5 9.5a2 2 0 0 0 3.5 1.3"/>' +
        '<path d="M15.5 9.5a2 2 0 0 1-3.5 1.3"/>',
        opts
      );
    },

    scroll: function (opts) {
      return icon(
        '<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/>' +
        '<path d="M19 17V5a2 2 0 0 0-2-2H4"/>' +
        '<path d="M11 8h4"/>' +
        '<path d="M11 12h4"/>',
        opts
      );
    },

    download: function (opts) {
      return icon(
        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>' +
        '<polyline points="7 10 12 15 17 10"/>' +
        '<line x1="12" y1="15" x2="12" y2="3"/>',
        opts
      );
    },

    bookmark: function (opts) {
      return icon('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>', opts);
    },

    bookmarkFilled: function (opts) {
      return filledIcon('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>', opts);
    },

    sun: function (opts) {
      return icon(
        '<circle cx="12" cy="12" r="4"/>' +
        '<path d="M12 2v2"/><path d="M12 20v2"/>' +
        '<path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/>' +
        '<path d="M2 12h2"/><path d="M20 12h2"/>' +
        '<path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
        opts
      );
    },

    moon: function (opts) {
      return icon('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>', opts);
    },

    menu: function (opts) {
      return icon(
        '<line x1="4" y1="7" x2="20" y2="7"/>' +
        '<line x1="4" y1="12" x2="20" y2="12"/>' +
        '<line x1="4" y1="17" x2="20" y2="17"/>',
        opts
      );
    },

    close: function (opts) {
      return icon(
        '<line x1="18" y1="6" x2="6" y2="18"/>' +
        '<line x1="6" y1="6" x2="18" y2="18"/>',
        opts
      );
    },

    arrowLeft: function (opts) {
      return icon('<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>', opts);
    },

    arrowRight: function (opts) {
      return icon('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', opts);
    },

    chevronLeft: function (opts) {
      return icon('<path d="m15 18-6-6 6-6"/>', opts);
    },

    chevronRight: function (opts) {
      return icon('<path d="m9 18 6-6-6-6"/>', opts);
    },

    chevronDown: function (opts) {
      return icon('<path d="m6 9 6 6 6-6"/>', opts);
    },

    info: function (opts) {
      return icon(
        '<circle cx="12" cy="12" r="10"/>' +
        '<line x1="12" y1="16" x2="12" y2="12"/>' +
        '<line x1="12" y1="8" x2="12.01" y2="8"/>',
        opts
      );
    },

    globe: function (opts) {
      return icon(
        '<circle cx="12" cy="12" r="10"/>' +
        '<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>' +
        '<path d="M2 12h20"/>',
        opts
      );
    },

    fileText: function (opts) {
      return icon(
        '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>' +
        '<polyline points="14 2 14 8 20 8"/>' +
        '<line x1="16" y1="13" x2="8" y2="13"/>' +
        '<line x1="16" y1="17" x2="8" y2="17"/>' +
        '<line x1="10" y1="9" x2="8" y2="9"/>',
        opts
      );
    },

    upload: function (opts) {
      return icon(
        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>' +
        '<polyline points="17 8 12 3 7 8"/>' +
        '<line x1="12" y1="3" x2="12" y2="15"/>',
        opts
      );
    },

    copy: function (opts) {
      return icon(
        '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>' +
        '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
        opts
      );
    },

    check: function (opts) {
      return icon('<polyline points="20 6 9 17 4 12"/>', opts);
    },

    checkCircle: function (opts) {
      return icon(
        '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>' +
        '<polyline points="22 4 12 14.01 9 11.01"/>',
        opts
      );
    },

    printer: function (opts) {
      return icon(
        '<polyline points="6 9 6 2 18 2 18 9"/>' +
        '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>' +
        '<rect x="6" y="14" width="12" height="8"/>',
        opts
      );
    },

    trash: function (opts) {
      return icon(
        '<polyline points="3 6 5 6 21 6"/>' +
        '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>' +
        '<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>' +
        '<line x1="10" y1="11" x2="10" y2="17"/>' +
        '<line x1="14" y1="11" x2="14" y2="17"/>',
        opts
      );
    },

    sparkles: function (opts) {
      return icon(
        '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>' +
        '<path d="M5 3v4"/><path d="M3 5h4"/>',
        opts
      );
    },

    filter: function (opts) {
      return icon('<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>', opts);
    },

    externalLink: function (opts) {
      return icon(
        '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>' +
        '<polyline points="15 3 21 3 21 9"/>' +
        '<line x1="10" y1="14" x2="21" y2="3"/>',
        opts
      );
    },

    share: function (opts) {
      return icon(
        '<circle cx="18" cy="5" r="3"/>' +
        '<circle cx="6" cy="12" r="3"/>' +
        '<circle cx="18" cy="19" r="3"/>' +
        '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>' +
        '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
        opts
      );
    },

    clock: function (opts) {
      return icon(
        '<circle cx="12" cy="12" r="10"/>' +
        '<polyline points="12 6 12 12 16 14"/>',
        opts
      );
    },

    note: function (opts) {
      return icon(
        '<path d="M12 20h9"/>' +
        '<path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
        opts
      );
    },

    eye: function (opts) {
      return icon(
        '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>' +
        '<circle cx="12" cy="12" r="3"/>',
        opts
      );
    },

    folder: function (opts) {
      return icon(
        '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',
        opts
      );
    },

    library: function (opts) {
      return icon(
        '<path d="m16 6 4 14"/>' +
        '<path d="M12 6v14"/>' +
        '<path d="M8 8v12"/>' +
        '<path d="M4 4v16"/>',
        opts
      );
    },

    alertCircle: function (opts) {
      return icon(
        '<circle cx="12" cy="12" r="10"/>' +
        '<line x1="12" y1="8" x2="12" y2="12"/>' +
        '<line x1="12" y1="16" x2="12.01" y2="16"/>',
        opts
      );
    },

    quote: function (opts) {
      return icon(
        '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>' +
        '<path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
        opts
      );
    },

    refresh: function (opts) {
      return icon(
        '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>' +
        '<path d="M21 3v5h-5"/>' +
        '<path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>' +
        '<path d="M8 16H3v5"/>',
        opts
      );
    },

    branchIcon: function (branchId, opts) {
      switch (branchId) {
        case 'novel': return this.bookOpen(opts);
        case 'drama': return this.drama(opts);
        case 'thought': return this.brain(opts);
        case 'poetry': return this.feather(opts);
        case 'memoirs': return this.scroll(opts);
        default: return this.book(opts);
      }
    }
  };
})(window);
