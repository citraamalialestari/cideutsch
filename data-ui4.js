/* tambahan teks menu untuk A2–B1 (bahasa lain memakai English bila belum ada) */
(function () { const U = window.UI || (window.UI = {}); const A = (l, o) => Object.assign(U[l] || (U[l] = {}), o);
A('id', { hilfeon: 'Tampilkan bantuan', gs_aux: '60 detik · hat atau ist?', gs_faelle: 'den, dem, atau der?', gs_prep: 'Pilih preposisi', gs_neben: 'Susun kalimat panjang', gs_raten: 'Tebak kata per huruf', gs_sprint: '60 detik · arti ke Jerman', chkwords: '{0} kata', wfrom: 'Panjang teks: {0} kata (target {1})' });
A('en', { hilfeon: 'Show help', gs_aux: '60 seconds · hat or ist?', gs_faelle: 'den, dem or der?', gs_prep: 'Choose the preposition', gs_neben: 'Build long sentences', gs_raten: 'Guess the word letter by letter', gs_sprint: '60 seconds · meaning to German', chkwords: '{0} words', wfrom: 'Length: {0} words (target {1})' });
})();
