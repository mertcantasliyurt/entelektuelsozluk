/* Oyun içeriği — eski siteden taşındı, yapısı korundu. */
/* ============================================================
   GAMES DATA — Entelektüel Sözlük Keşfet Sayfası
   14 oyun + zengin içerik
   ============================================================ */
export const GAMES_DATA = {

  /* ═══════ 1. FİLOZOF RUHU ═══════ */
  filozofTest: {
    questions: [
      {
        scenario: 'Bir kavşaktasın. Bir yol güvenli ama sıradan; diğeri belirsiz ama büyüleyici.',
        bg: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L4 14h5v3H7l5 5 5-5h-2v-3h5L12 3z"/><line x1="12" y1="22" x2="12" y2="17"/></svg></span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L12 5l8 14"/><line x1="6" y1="16" x2="18" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg></span>',
        options: [
          { text: 'Güvenli yolu seçerim, bilgelik sabırda gizlidir.', scores: { sokrates: 2, konfucyus: 2 } },
          { text: 'Belirsiz yola atılırım, yaşam risk almaktır.', scores: { nietzsche: 2, camus: 1 } },
          { text: 'Kavşakta dururum, her iki yolu da düşünürüm.', scores: { descartes: 2, kant: 1 } },
          { text: 'Yeni bir üçüncü yol açarım.', scores: { marx: 2, simone: 1 } }
        ]
      },
      {
        scenario: 'Bir arkadaşın sana acı bir gerçeği mi yoksa tatlı bir yalanı mı söylemeli?',
        bg: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8c0-3 3-6 7-6s7 3 7 6-3 5-7 5-7-2-7-5z"/><path d="M5.5 8a1 1 0 1 0 0-1"/><path d="M12.5 8a1 1 0 1 0 0-1"/><path d="M7 11s1 1 2 1 2-1 2-1"/><path d="M10 8c0-3 3-6 7-6s7 3 7 6-3 5-7 5"/><path d="M17.5 8a1 1 0 1 0 0-1"/><path d="M15 11s1-1 2-1 2 1 2 1"/></svg></span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></span>',
        options: [
          { text: 'Her zaman gerçek, acı da olsa.', scores: { sokrates: 2, kant: 2 } },
          { text: 'Bağlama göre değişir, bazen yalan gereklidir.', scores: { konfucyus: 1, nietzsche: 1 } },
          { text: 'Gerçeği söylesin ama nazikçe.', scores: { simone: 2, konfucyus: 1 } },
          { text: 'Gerçek zaten görecelidir, önemli olan niyet.', scores: { camus: 2, descartes: 1 } }
        ]
      },
      {
        scenario: 'Toplumun kurallarıyla kendi ahlak anlayışın çeliştiğinde ne yaparsın?',
        bg: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7l7-4 7 4"/><path d="M3 13l2-6 2 6a3 3 0 0 1-4 0z"/><path d="M17 13l2-6 2 6a3 3 0 0 1-4 0z"/></svg></span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21h18"/><path d="M5 21V10l7-7 7 7v11"/><line x1="9" y1="21" x2="9" y2="14"/><line x1="15" y1="21" x2="15" y2="14"/></svg></span>',
        options: [
          { text: 'Kendi ahlak pusulamı izlerim, toplum yanılabilir.', scores: { nietzsche: 2, simone: 2 } },
          { text: 'Toplumun kurallarına uyarım, düzen önemlidir.', scores: { konfucyus: 2, kant: 1 } },
          { text: 'Kuralları değiştirmek için mücadele ederim.', scores: { marx: 2, sokrates: 1 } },
          { text: 'Bu çelişkiyi kabul eder, onunla yaşarım.', scores: { camus: 2, descartes: 1 } }
        ]
      },
      {
        scenario: 'Sonsuz bilgi mi yoksa sonsuz mutluluk mu?',
        bg: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg></span>',
        options: [
          { text: 'Sonsuz bilgi — bilmek var olmanın özüdür.', scores: { sokrates: 2, descartes: 2 } },
          { text: 'Sonsuz mutluluk — bilgi acı getirir.', scores: { camus: 1, konfucyus: 1 } },
          { text: 'Ne bilgi ne mutluluk; anlam ararım.', scores: { nietzsche: 2, simone: 1 } },
          { text: 'Bilgiyi başkalarının mutluluğu için kullanırım.', scores: { marx: 2, kant: 1 } }
        ]
      },
      {
        scenario: 'Bir ressamsın. Eserini kimse anlamıyor. Ne yaparsın?',
        bg: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.53-.21-1.01-.55-1.36-.34-.36-.55-.84-.55-1.37 0-1.1.9-2 2-2h2.36C19.86 15.27 22 13 22 10c0-4.42-4.48-8-10-8z"/><circle cx="7.5" cy="11.5" r="1.5" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1.5" fill="currentColor"/><circle cx="15" cy="7.5" r="1.5" fill="currentColor"/></svg></span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><rect x="6" y="6" width="12" height="12" rx="1" ry="1"/></svg></span>',
        options: [
          { text: 'Anlaşılmak önemli değil, kendim için yaratırım.', scores: { nietzsche: 2, camus: 2 } },
          { text: 'İnsanların anlayabileceği bir dil ararım.', scores: { konfucyus: 2, sokrates: 1 } },
          { text: 'Neden anlaşılmadığımı sorgularım.', scores: { descartes: 2, kant: 1 } },
          { text: 'Sanatımı toplumsal bir mesaj için kullanırım.', scores: { marx: 2, simone: 1 } }
        ]
      },
      {
        scenario: 'Ölüm hakkında ne düşünüyorsun?',
        bg: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/><polyline points="8 6 12 2 16 6"/></svg></span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2h12"/><path d="M6 22h12"/><path d="M7 2v4l5 6-5 6v4"/><path d="M17 2v4l-5 6 5 6v4"/></svg></span>',
        options: [
          { text: 'Ölüm yaşamı anlamlı kılan şeydir.', scores: { camus: 2, nietzsche: 2 } },
          { text: 'Ölüm sadece bir geçiştir, korkulacak bir şey yok.', scores: { sokrates: 2, konfucyus: 1 } },
          { text: 'Ölümü düşünmek yerine yaşamaya odaklanırım.', scores: { simone: 2, marx: 1 } },
          { text: 'Ölüm hakkında kesin bilgimiz yok, bu bir gizem.', scores: { descartes: 2, kant: 1 } }
        ]
      },
      {
        scenario: 'Yapay zeka insanüstü zekaya ulaştığında ne olur?',
        bg: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="8" width="16" height="12" rx="3"/><circle cx="9" cy="14" r="1.5" fill="currentColor"/><circle cx="15" cy="14" r="1.5" fill="currentColor"/><line x1="12" y1="4" x2="12" y2="8"/><circle cx="12" cy="3" r="1"/><path d="M1 14h3"/><path d="M20 14h3"/></svg></span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C9.8 2 8 3.8 8 6c0 .5.1 1 .3 1.4C6.4 8 5 9.8 5 12c0 1.5.7 2.8 1.7 3.7C5.7 16.5 5 17.9 5 19.5 5 21.4 6.6 23 8.5 23H12V2z"/><path d="M12 2c2.2 0 4 1.8 4 4 0 .5-.1 1-.3 1.4 1.9.6 3.3 2.4 3.3 4.6 0 1.5-.7 2.8-1.7 3.7 1 .8 1.7 2.2 1.7 3.8 0 1.9-1.6 3.5-3.5 3.5H12V2z"/><path d="M12 8v4"/><path d="M9 12h6"/></svg></span>',
        options: [
          { text: 'İnsanlık sonunda gerçek bilgiye ulaşır.', scores: { sokrates: 2, descartes: 1 } },
          { text: 'Teknoloji insanı köleleştirir, direnmek gerek.', scores: { marx: 2, nietzsche: 1 } },
          { text: 'Absürt bir ironi — kendi yaratığımıza yeniliriz.', scores: { camus: 2, simone: 1 } },
          { text: 'Her teknoloji gibi ahlaki sorumluluk ister.', scores: { kant: 2, konfucyus: 1 } }
        ]
      },
      {
        scenario: 'Tüm anılarını silseler, aynı sen olur muydun?',
        bg: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="12" cy="10" rx="6" ry="8"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg></span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>',
        options: [
          { text: 'Hayır, anılarım beni ben yapan şeydir.', scores: { descartes: 2, camus: 1 } },
          { text: 'Evet, özüm değişmez, anılar yüzeydir.', scores: { kant: 2, konfucyus: 1 } },
          { text: 'Yeni bir ben olurdum, bu da güzel olabilir.', scores: { nietzsche: 2, simone: 1 } },
          { text: 'Bu soruya cevap vermek imkansız.', scores: { sokrates: 2, marx: 1 } }
        ]
      }
    ],
    results: {
      sokrates: { name: 'Sokrates', title: 'Bilge Sorgulayıcı', quote: '"Sorgulanmamış yaşam, yaşanmaya değmez."', desc: 'Sen bir bilge sorgulayıcısın. Gerçeği aramak senin tutkun; cevaplardan çok soruları seversin. İnsanları düşünmeye sevk etmek senin doğal yeteneğin.', color: '#3B82F6', gradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="10" r="3"/><circle cx="15" cy="10" r="3"/><path d="M12 2C7 2 4 6 4 10c0 6 3 12 8 12s8-6 8-12c0-4-3-8-8-8z"/><path d="M12 18v-2"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></svg></span>' },
      nietzsche: { name: 'Nietzsche', title: 'Cesur Yıkıcı', quote: '"Beni öldürmeyen şey güçlendirir."', desc: 'Gelenekleri yıkmaktan korkmuyorsun. Kendi değerlerini yaratma cesaretine sahipsin. Sıradan olanı reddediyor, olağanüstüyü arıyorsun.', color: '#EF4444', gradient: 'linear-gradient(135deg, #EF4444, #991B1B)', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span>' },
      camus: { name: 'Albert Camus', title: 'Absürt Kahraman', quote: '"Sisifos\'u mutlu tasavvur etmeliyiz."', desc: 'Anlamsızlığın ortasında anlam yaratıyorsun. Hayatın absürtlüğünü kucaklıyor, buna rağmen gülümsüyorsun.', color: '#F59E0B', gradient: 'linear-gradient(135deg, #F59E0B, #B45309)', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/><polyline points="8 6 12 2 16 6"/></svg></span>' },
      konfucyus: { name: 'Konfüçyüs', title: 'Uyumlu Bilge', quote: '"Bilmediğini bilmek, bilginin başlangıcıdır."', desc: 'Denge ve uyum senin rehberin. İnsanlar arası ilişkilere değer veriyor, geleneklerden öğrenmeyi biliyorsun.', color: '#10B981', gradient: 'linear-gradient(135deg, #10B981, #047857)', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2v20"/><path d="M16 4v18"/><path d="M6 6h4"/><path d="M6 12h4"/><path d="M6 18h4"/><path d="M14 8h4"/><path d="M14 14h4"/><path d="M2 8c2-2 4-2 6 0"/><path d="M16 6c2-2 4-2 6 0"/></svg></span>' },
      descartes: { name: 'Descartes', title: 'Şüpheci Düşünür', quote: '"Düşünüyorum, öyleyse varım."', desc: 'Her şeyi mantıkla çözümlüyorsun. Şüphe senin en güçlü aracın — çünkü şüphe bilgiye giden kapıdır.', color: '#6366F1', gradient: 'linear-gradient(135deg, #6366F1, #4338CA)', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' },
      kant: { name: 'Immanuel Kant', title: 'Ahlak Mimarı', quote: '"Yıldızlı gökyüzü ve içimdeki ahlak yasası."', desc: 'Evrensel ilkeler peşindesin. Ahlakı bir pusula gibi kullanıyorsun. Adalete olan inancın sarsılmaz.', color: '#8B5CF6', gradient: 'linear-gradient(135deg, #8B5CF6, #6D28D9)', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7l7-4 7 4"/><path d="M3 13l2-6 2 6a3 3 0 0 1-4 0z"/><path d="M17 13l2-6 2 6a3 3 0 0 1-4 0z"/></svg></span>' },
      marx: { name: 'Karl Marx', title: 'Devrimci Düşünür', quote: '"Önemli olan dünyayı değiştirmektir."', desc: 'Eşitsizliklere karşı savaşıyor, toplumu dönüştürmek istiyorsun. Düşünce sende eyleme dönüşür.', color: '#DC2626', gradient: 'linear-gradient(135deg, #DC2626, #991B1B)', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 20h10a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2z"/><path d="M9 7V4a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v3"/><path d="M13 7V3a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v4"/><path d="M9 11h6"/></svg></span>' },
      simone: { name: 'Simone de Beauvoir', title: 'Özgürlük Savaşçısı', quote: '"İnsan kadın doğmaz, kadın olur."', desc: 'Özgürlük senin için en temel değer. Kalıplara sığmıyorsun, kendi yolunu çiziyorsun.', color: '#EC4899', gradient: 'linear-gradient(135deg, #EC4899, #BE185D)', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 5c-2-3-6-3-7 0s1 6 7 11c6-5 8-8 7-11s-5-3-7 0z"/><line x1="12" y1="16" x2="12" y2="22"/><path d="M8 19c1-1 2.5-1.5 4-1.5s3 .5 4 1.5"/></svg></span>' }
    }
  },

  /* ═══════ 2. GÜNÜN SORUSU ═══════ */
  dailyThoughts: [
    'Mutluluk bir hedef mi yoksa bir yan ürün mü?',
    'Özgür irade gerçekten var mı?',
    'Teknoloji insanı özgürleştiriyor mu yoksa köleleştiriyor mu?',
    'Acı çekmeden bilge olunabilir mi?',
    'Adalet evrensel bir kavram mıdır?',
    'Para mutluluk getirir mi?',
    'İnsan doğası iyi midir kötü mü?',
    'Aşk bir seçim midir yoksa bir kader mi?',
    'Yalnızlık güçlendirir mi zayıflatır mı?',
    'Sanat toplumu değiştirebilir mi?',
    'Eğitim özgürleştirir mi boyun eğdirir mi?',
    'Geçmişi bilmeden gelecek inşa edilebilir mi?',
    'Başarı toplumun tanımıyla mı ölçülmeli?',
    'İnsan ölümlü olmasaydı hayat anlamlı olur muydu?',
    'Empati öğrenilebilir mi?',
    'Korkularımız bizi tanımlar mı?',
    'Bir yalan herkesin yararınaysa söylenmeli mi?',
    'Yapay zeka bilinç kazanabilir mi?',
    'İnsan doğasında şiddet var mı?',
    'Gerçek dostluk çıkarsız olabilir mi?',
    'Hayatın anlamı keşfedilir mi yoksa yaratılır mı?',
    'Toplum bireyi mi birey toplumu mu şekillendirir?',
    'Bilgi güç müdür?',
    'Her şey göreceli midir?',
    'Vicdan evrensel midir kültürel mi?',
    'Dijital çağda mahremiyet mümkün mü?',
    'İnsan tek başına mutlu olabilir mi?',
    'Kusursuzluk peşinde koşmak erdem mi zaaf mı?',
    'Zaman gerçek mi yoksa bir illüzyon mu?',
    'Zenginlik topluma borçlu mudur?',
    'Savaş bazen haklı olabilir mi?',
    'Güzellik nesnel midir öznel mi?',
    'İnsan kendini gerçekten tanıyabilir mi?',
    'Gelenekler korunmalı mıdır?',
    'Hayvanların hakları insanlarınki kadar kutsal mıdır?',
    'Ütopya mümkün müdür?',
    'Affetmek güçlülük müdür yoksa zayıflık mı?',
    'Merak en önemli erdem midir?',
    'İnsanlar eşit midir?',
    'Kaos mu düzen mi daha doğaldır?',
    'İrade eğitilebilir mi?',
    'Nostalji zararlı mıdır?',
    'Sessizlik iletişim midir?',
    'İyimserlik naiflik midir?',
    'Her insanın bir amacı var mıdır?',
    'Demokrasi en iyi yönetim biçimi midir?',
    'Doğa insandan intikam alır mı?',
    'Acı sanatın yakıtı mıdır?',
    'İnsan değişebilir mi?',
    'Rüyalar bir anlam taşır mı?',
    'Başkalarını yargılamak kaçınılmaz mıdır?',
    'Bilinç nedir?',
    'Sevgi mi saygı mı önce gelir?',
    'Hatalar öğrenmenin tek yolu mudur?',
    'Cesaret korkunun yokluğu mudur?',
    'İnsan neden savaşır?',
    'Fedakarlık bencillik midir?',
    'Dünya adil bir yer midir?',
    'Simülasyonda yaşıyor olabilir miyiz?',
    'Sonsuz yaşam bir lanet mi olurdu?',
    'Ahlak dinden bağımsız var olabilir mi?',
    'Toplumsal cinsiyet bir inşa mıdır?',
    'Başarısızlık başarının parçası mıdır?',
    'Sessizlik onay mıdır?',
    'Zenginler daha mutlu mudur?',
    'İnsan robot ile arkadaş olabilir mi?',
    'Günümüzde filozof olmak mümkün mü?',
    'Hayal kırıklığı büyümenin işareti midir?',
    'Gerçekten özgür düşünebiliyor muyuz?',
    'Çoğunluk her zaman haklı mıdır?',
    'Kültür mü insan mı önce gelir?',
    'Kendini kandırmak bazen gerekli midir?',
    'Yolculuk mu varış noktası mı daha önemli?',
    'İnsan kendi kaderini yazabilir mi?',
    'Aşırı bilgi zararlı olabilir mi?',
    'İntihar felsefi bir soru mudur?',
    'Unutmak bir yetenek midir?',
    'Doğru ve iyi aynı şey midir?',
    'Sevmek acı çekmeye razı olmak mıdır?',
    'Dürüstlük her durumda erdem midir?',
    'İnsan makineden ne zaman ayrılır?',
    'Toplum olmadan birey var olabilir mi?',
    'Geleceği tahmin etmek mümkün müdür?',
    'İnsanlık ilerliyor mu geriliyor mu?',
    'Korku yararlı bir duygu mudur?',
    'Ölümden sonra hayat var mıdır?',
    'Sanat taklit midir yaratım mı?',
    'Bilim her soruyu cevaplayabilir mi?',
    'Özgürlük ve güvenlik arasında seçim yapılmalı mı?',
    'Düşünce suç olabilir mi?'
  ],

  /* ═══════ 3. KAVRAM BULMACASI ═══════ */
  conceptWords: [
    { word: 'LOGOS', hint: 'Akıl, söz, evrensel düzen ilkesi' },
    { word: 'DOĞMA', hint: 'Sorgulanmadan kabul edilen inanç' },
    { word: 'MİTOS', hint: 'Efsane, söylence' },
    { word: 'DEĞER', hint: 'Neyin önemli olduğu hakkında inanç' },
    { word: 'NİHİL', hint: 'Hiçlik, yokluk kavramı' },
    { word: 'ERDEM', hint: 'Ahlaki mükemmellik, fazilet' },
    { word: 'BİLGİ', hint: 'Doğrulanmış haklı inanç' },
    { word: 'EYLEM', hint: 'Bilinçli yapma, etkinlik' },
    { word: 'ÖZGÜR', hint: 'Bağımsız olma durumu' },
    { word: 'KADİM', hint: 'Çok eski, antik çağlardan kalma' },
    { word: 'ZAMAN', hint: 'Değişimin ve sürenin ölçüsü' },
    { word: 'İDEAL', hint: 'Mükemmel olan, ülkü' },
    { word: 'SANAT', hint: 'Güzel yaratma etkinliği' },
    { word: 'GÜZEL', hint: 'Estetik: hoşa giden, uyumlu' },
    { word: 'DÜŞÜN', hint: 'Zihinsel etkinlik, tefekkür' },
    { word: 'KAÇIŞ', hint: 'Psikoloji: savunma mekanizması' },
    { word: 'DURUM', hint: 'Varoluşçuluk: insanın atılmışlığı' },
    { word: 'AHLAK', hint: 'İyi-kötü ayrımının bilimi' },
    { word: 'KAYGI', hint: 'Varoluşsal endişe, Angst' },
    { word: 'TUTKU', hint: 'Güçlü istek, aşırı arzu' },
    { word: 'UMUDA', hint: 'Geleceğe güven duygusuyla' },
    { word: 'İNANÇ', hint: 'Doğru kabul edilen önerme' },
    { word: 'ÖLÇÜT', hint: 'Değerlendirme standardı' },
    { word: 'KAVGA', hint: 'Çatışma, mücadele' },
    { word: 'YANKI', hint: 'Ses veya düşüncenin geri dönüşü' },
    { word: 'IŞLIK', hint: 'Işığın varlığı' },
    { word: 'KARAR', hint: 'Seçim yapma eylemi' },
    { word: 'SEBEP', hint: 'Neden, illet' },
    { word: 'HAKLI', hint: 'Hakkaniyet ve doğruluğa sahip' },
    { word: 'VÜCUT', hint: 'Bedensel varoluş biçimi' }
  ],

  /* ═══════ 4. ALINTI KİMİN? ═══════ */
  quotes: [
    { text: 'Bildiğim tek şey, hiçbir şey bilmediğimdir.', answer: 'Sokrates', options: ['Sokrates', 'Platon', 'Aristoteles', 'Epikuros'], era: 'MÖ 470-399' },
    { text: 'Düşünüyorum, öyleyse varım.', answer: 'Descartes', options: ['Kant', 'Descartes', 'Spinoza', 'Leibniz'], era: '1596-1650' },
    { text: 'İnsan insanın kurdudur.', answer: 'Hobbes', options: ['Machiavelli', 'Hobbes', 'Locke', 'Rousseau'], era: '1588-1679' },
    { text: 'Tanrı öldü.', answer: 'Nietzsche', options: ['Marx', 'Nietzsche', 'Sartre', 'Heidegger'], era: '1844-1900' },
    { text: 'Varoluş özden önce gelir.', answer: 'Sartre', options: ['Sartre', 'Camus', 'Heidegger', 'Kierkegaard'], era: '1905-1980' },
    { text: 'Başkası cehennemdir.', answer: 'Sartre', options: ['Camus', 'Nietzsche', 'Sartre', 'Kafka'], era: '1905-1980' },
    { text: 'İnsan özgür olmaya mahkumdur.', answer: 'Sartre', options: ['Sartre', 'Camus', 'Beauvoir', 'Heidegger'], era: '1905-1980' },
    { text: 'Sisifos\'u mutlu tasavvur etmeliyiz.', answer: 'Camus', options: ['Nietzsche', 'Sartre', 'Camus', 'Beckett'], era: '1913-1960' },
    { text: 'Bilgi güçtür.', answer: 'Francis Bacon', options: ['Descartes', 'Francis Bacon', 'Locke', 'Hume'], era: '1561-1626' },
    { text: 'Devlet bir canavar, tüm canavarların en soğuğu.', answer: 'Nietzsche', options: ['Marx', 'Hobbes', 'Nietzsche', 'Bakunin'], era: '1844-1900' },
    { text: 'İnsan kadın doğmaz, kadın olur.', answer: 'Simone de Beauvoir', options: ['Virginia Woolf', 'Simone de Beauvoir', 'Hannah Arendt', 'Judith Butler'], era: '1908-1986' },
    { text: 'Filozoflar dünyayı yalnızca yorumladılar; önemli olan onu değiştirmektir.', answer: 'Marx', options: ['Hegel', 'Marx', 'Engels', 'Lenin'], era: '1818-1883' },
    { text: 'Yıldızlı gökyüzü ve içimdeki ahlak yasası.', answer: 'Kant', options: ['Kant', 'Hegel', 'Schopenhauer', 'Fichte'], era: '1724-1804' },
    { text: 'Savaşmadan kazanmak, en büyük zaferdir.', answer: 'Sun Tzu', options: ['Konfüçyüs', 'Lao Tzu', 'Sun Tzu', 'Mencius'], era: 'MÖ 544-496' },
    { text: 'İncelenmemiş hayat yaşanmaya değmez.', answer: 'Sokrates', options: ['Sokrates', 'Platon', 'Epiktetos', 'Marcus Aurelius'], era: 'MÖ 470-399' },
    { text: 'Mutluluk erdemli etkinliktir.', answer: 'Aristoteles', options: ['Sokrates', 'Platon', 'Aristoteles', 'Epikuros'], era: 'MÖ 384-322' },
    { text: 'Mağara dışına çıkmak acı verir ama aydınlanma getirir.', answer: 'Platon', options: ['Platon', 'Sokrates', 'Aristoteles', 'Zenon'], era: 'MÖ 428-348' },
    { text: 'Haz en yüce iyidir.', answer: 'Epikuros', options: ['Epikuros', 'Aristippos', 'Lucretius', 'Demokritos'], era: 'MÖ 341-270' },
    { text: 'Kontrol edemediğin şeyler seni rahatsız edemez.', answer: 'Epiktetos', options: ['Marcus Aurelius', 'Seneca', 'Epiktetos', 'Zenon'], era: '50-135' },
    { text: 'Bin mil yolculuk tek bir adımla başlar.', answer: 'Lao Tzu', options: ['Konfüçyüs', 'Lao Tzu', 'Buddha', 'Sun Tzu'], era: 'MÖ ~600' },
    { text: 'Dil varlığın evidir.', answer: 'Heidegger', options: ['Wittgenstein', 'Heidegger', 'Derrida', 'Gadamer'], era: '1889-1976' },
    { text: 'Güç istenci hayatın temel itici gücüdür.', answer: 'Nietzsche', options: ['Schopenhauer', 'Nietzsche', 'Freud', 'Adler'], era: '1844-1900' },
    { text: 'İnsan toplumsal bir hayvandır.', answer: 'Aristoteles', options: ['Aristoteles', 'Hobbes', 'Rousseau', 'Locke'], era: 'MÖ 384-322' },
    { text: 'İnsan doğası itibariyle iyidir.', answer: 'Rousseau', options: ['Rousseau', 'Hobbes', 'Locke', 'Voltaire'], era: '1712-1778' },
    { text: 'Tarih, sınıf mücadelelerinin tarihidir.', answer: 'Marx', options: ['Marx', 'Hegel', 'Weber', 'Gramsci'], era: '1818-1883' },
    { text: 'Korku ve titreme olmadan iman olmaz.', answer: 'Kierkegaard', options: ['Kierkegaard', 'Pascal', 'Dostoyevski', 'Tillich'], era: '1813-1855' },
    { text: 'Dilimin sınırları dünyamın sınırlarıdır.', answer: 'Wittgenstein', options: ['Wittgenstein', 'Heidegger', 'Derrida', 'Chomsky'], era: '1889-1951' },
    { text: 'Yaşam, ölüme doğru bir varlıktır.', answer: 'Heidegger', options: ['Heidegger', 'Sartre', 'Kierkegaard', 'Jaspers'], era: '1889-1976' },
    { text: 'Her şey akar, hiçbir şey sabit kalmaz.', answer: 'Herakleitos', options: ['Herakleitos', 'Parmenides', 'Tales', 'Anaksimandros'], era: 'MÖ 535-475' },
    { text: 'Tüm yaşam acı çekmektir.', answer: 'Buddha', options: ['Buddha', 'Schopenhauer', 'Epiktetos', 'Lao Tzu'], era: 'MÖ ~563-483' }
  ],

  /* ═══════ 5. KELİME AVI ═══════ */
  wordSearchSets: [
    { theme: 'Antik Yunan', words: ['LOGOS', 'POLIS', 'ARKE', 'ETHOS', 'DOXA', 'AGORA'] },
    { theme: 'Varoluşçuluk', words: ['KAYGI', 'SAÇMA', 'ÖZGÜR', 'YOKLUK', 'İSYAN', 'SEÇIM'] },
    { theme: 'Psikoloji', words: ['BENLİK', 'DÜRTÜ', 'DUYGU', 'KAYGI', 'TUTKU', 'BİLİNÇ'] },
    { theme: 'Ahlak Felsefesi', words: ['ERDEM', 'GÖREV', 'AHLAK', 'İYİLİK', 'ÖDEV', 'HAKKI'] },
    { theme: 'Doğu Felsefesi', words: ['KARMA', 'YOGA', 'SUTRA', 'DHAMMA', 'TANRI', 'RUHSAL'] },
    { theme: 'Epistemoloji', words: ['BİLGİ', 'DOĞRU', 'İNANÇ', 'ŞÜPHE', 'KANIT', 'AKIL'] },
    { theme: 'Estetik', words: ['GÜZEL', 'SANAT', 'FORM', 'DUYUM', 'RENKLİ', 'UYUM'] },
    { theme: 'Modern Düşünce', words: ['AKIL', 'ÖZNE', 'NESNE', 'UZAY', 'ZAMAN', 'NEDEN'] },
    { theme: 'Mantık', words: ['ÖNCÜL', 'SONUÇ', 'DOĞRU', 'YANLIŞ', 'ÇIKAR', 'KURAL'] },
    { theme: 'Siyaset', words: ['DEVLET', 'HUKUK', 'SINIF', 'GÜÇLÜ', 'HAKLAR', 'YÖNTEM'] }
  ],

  /* ═══════ 6. DÜŞÜNCE ZİNCİRİ ═══════ */
  conceptChains: [
    { start: 'Özgürlük', related: ['seçim','irade','bağımsızlık','hak','sorumluluk','demokrasi','birey','karar','isyan','devrim','özerklik','tutku','cesaret','yalnızlık','güç','adalet','eşitlik','hürriyet','baskı','köle'] },
    { start: 'Adalet', related: ['hak','eşitlik','hukuk','vicdan','ceza','ödül','denge','yargı','ahlak','etik','toplum','düzen','kanun','mahkeme','adil','merhamet','özgürlük','terazi','haksızlık','suç'] },
    { start: 'Bilgi', related: ['öğrenme','akıl','gerçek','doğru','eğitim','felsefe','kitap','bilim','mantık','düşünce','araştırma','keşif','anlam','kavram','teori','deney','okuma','üniversite','öğretmen','merak'] },
    { start: 'Mutluluk', related: ['haz','sevinç','sevgi','huzur','tatmin','başarı','sağlık','aile','arkadaş','umut','anlam','denge','şükür','keyif','neşe','aşk','gülümseme','para','barış','özgürlük'] },
    { start: 'Zaman', related: ['saat','geçmiş','gelecek','an','süre','değişim','ölüm','yaşam','hatıra','tarih','sonsuz','saniye','dakika','çağ','dönem','döngü','fani','takvim','gece','gündüz'] },
    { start: 'Aşk', related: ['sevgi','tutku','bağlılık','özlem','acı','güven','sadakat','romantik','kalp','duygu','ilişki','evlilik','fedakarlık','özveri','yakınlık','arzu','hasret','kıskançlık','ayrılık','vuslat'] },
    { start: 'Ölüm', related: ['yaşam','korku','son','sonsuzluk','fani','kayıp','yas','hatıra','ruh','cennet','cehennem','veda','hüzün','anı','ölümsüz','doğum','mezar','ağlama','matem','yok'] },
    { start: 'Güç', related: ['iktidar','otorite','kontrol','enerji','kuvvet','lider','siyaset','para','bilgi','yönetim','ordu','devlet','etki','baskı','hiyerarşi','irade','cesaret','zayıflık','mücadele','kral'] },
    { start: 'Sanat', related: ['güzellik','yaratıcılık','estetik','müzik','resim','edebiyat','sinema','tiyatro','heykel','dans','şiir','ifade','duygu','ilham','hayal','tasarım','kültür','renk','tuval','nota'] },
    { start: 'Bilinç', related: ['farkındalık','zihin','düşünce','algı','rüya','uyanık','dikkat','benlik','kimlik','ruh','beyin','hafıza','irade','duyum','anlam','sezgi','idrak','ego','bilinçaltı','uyanma'] },
    { start: 'Doğa', related: ['ağaç','deniz','dağ','çiçek','hayvan','toprak','su','hava','güneş','ay','yıldız','orman','nehir','gökyüzü','bulut','yağmur','rüzgar','mevsim','ekosistem','çevre'] },
    { start: 'Korku', related: ['kaygı','panik','cesaret','karanlık','yalnızlık','ölüm','tehlike','endişe','fobi','gerginlik','stres','kaçış','savunma','yüzleşme','tedirginlik','gerilim','titreme','kalp','nefes','alarm'] }
  ],

  /* ═══════ 7. SUDOKU ═══════ */
  sudokuPuzzles: {
    easy: [
      [[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],[8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],[0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]],
      [[0,0,0,2,6,0,7,0,1],[6,8,0,0,7,0,0,9,0],[1,9,0,0,0,4,5,0,0],[8,2,0,1,0,0,0,4,0],[0,0,4,6,0,2,9,0,0],[0,5,0,0,0,3,0,2,8],[0,0,9,3,0,0,0,7,4],[0,4,0,0,5,0,0,3,6],[7,0,3,0,1,8,0,0,0]]
    ],
    medium: [
      [[0,0,0,6,0,0,4,0,0],[7,0,0,0,0,3,6,0,0],[0,0,0,0,9,1,0,8,0],[0,0,0,0,0,0,0,0,0],[0,5,0,1,8,0,0,0,3],[0,0,0,3,0,6,0,4,5],[0,4,0,2,0,0,0,6,0],[9,0,3,0,0,0,0,0,0],[0,2,0,0,0,0,1,0,0]]
    ],
    hard: [
      [[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,8,5],[0,0,1,0,2,0,0,0,0],[0,0,0,5,0,7,0,0,0],[0,0,4,0,0,0,1,0,0],[0,9,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,7,3],[0,0,2,0,1,0,0,0,0],[0,0,0,0,4,0,0,0,9]]
    ],
    solutions: {
      easy: [
        [[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]],
        [[4,3,5,2,6,9,7,8,1],[6,8,2,5,7,1,4,9,3],[1,9,7,8,3,4,5,6,2],[8,2,6,1,9,5,3,4,7],[3,7,4,6,8,2,9,1,5],[9,5,1,7,4,3,6,2,8],[5,1,9,3,2,6,8,7,4],[2,4,8,9,5,7,1,3,6],[7,6,3,4,1,8,2,5,9]]
      ],
      medium: [[[5,8,1,6,7,2,4,3,9],[7,9,2,8,4,3,6,5,1],[3,6,4,5,9,1,7,8,2],[4,3,8,9,5,7,2,1,6],[2,5,6,1,8,4,9,7,3],[1,7,9,3,2,6,8,4,5],[8,4,5,2,1,9,3,6,7],[9,1,3,7,6,8,5,2,4],[6,2,7,4,3,5,1,9,8]]],
      hard: [[[9,8,7,6,5,4,3,2,1],[2,4,6,1,7,3,9,8,5],[3,5,1,9,2,8,7,4,6],[1,2,8,5,3,7,6,9,4],[6,3,4,8,9,2,1,5,7],[7,9,5,4,6,1,8,3,2],[5,1,9,2,8,6,4,7,3],[4,7,2,3,1,9,5,6,8],[8,6,3,7,4,5,2,1,9]]]
    }
  },

  /* ═══════ 8. SAYI TAHMİNİ ═══════ */
  sayiTahminiHints: { bull: '<span class="ic" style="color:#22c55e"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor"/></svg></span>', cow: '<span class="ic" style="color:#eab308"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor"/></svg></span>', miss: '<span class="ic" style="color:#666"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor"/></svg></span>' },

  /* ═══════ 9. HAFIZA KARTLARI ═══════ */
  memoryPairs: [
    { philosopher: 'Sokrates', concept: 'Sorgulama', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="10" r="3"/><circle cx="15" cy="10" r="3"/><path d="M12 2C7 2 4 6 4 10c0 6 3 12 8 12s8-6 8-12c0-4-3-8-8-8z"/><path d="M12 18v-2"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></svg></span>' },
    { philosopher: 'Platon', concept: 'İdealar', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21h18"/><path d="M5 21V10l7-7 7 7v11"/><line x1="9" y1="21" x2="9" y2="14"/><line x1="15" y1="21" x2="15" y2="14"/></svg></span>' },
    { philosopher: 'Aristoteles', concept: 'Mantık', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20L20 4l-4-1L4 20z"/><line x1="4" y1="20" x2="20" y2="20"/><line x1="4" y1="20" x2="4" y2="4"/></svg></span>' },
    { philosopher: 'Descartes', concept: 'Şüphe', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' },
    { philosopher: 'Kant', concept: 'Ahlak', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7l7-4 7 4"/><path d="M3 13l2-6 2 6a3 3 0 0 1-4 0z"/><path d="M17 13l2-6 2 6a3 3 0 0 1-4 0z"/></svg></span>' },
    { philosopher: 'Nietzsche', concept: 'Güç İstenci', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span>' },
    { philosopher: 'Sartre', concept: 'Varoluş', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="15" cy="12" r="1" fill="currentColor"/><path d="M9 22V2"/></svg></span>' },
    { philosopher: 'Camus', concept: 'Absürt', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 18l3-8 5-4 5 2 3 6-2 4z"/><path d="M7 10l5 2 5-2"/></svg></span>' },
    { philosopher: 'Marx', concept: 'Devrim', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 20h10a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2z"/><path d="M9 7V4a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v3"/><path d="M13 7V3a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v4"/><path d="M9 11h6"/></svg></span>' },
    { philosopher: 'Hegel', concept: 'Diyalektik', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg></span>' },
    { philosopher: 'Spinoza', concept: 'Panteizm', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22V8"/><path d="M5 12c0-4 3-7 7-7"/><path d="M19 12c0-4-3-7-7-7"/><path d="M3 16c0-3 2.5-6 6-7"/><path d="M21 16c0-3-2.5-6-6-7"/></svg></span>' },
    { philosopher: 'Epikuros', concept: 'Hedonizm', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2h8l-1 9a5 5 0 0 1-6 0L8 2z"/><line x1="12" y1="13" x2="12" y2="21"/><line x1="7" y1="21" x2="17" y2="21"/><path d="M8 6h8"/></svg></span>' },
    { philosopher: 'Konfüçyüs', concept: 'Uyum', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a5 5 0 0 1 0 10 5 5 0 0 0 0 10"/><circle cx="12" cy="7" r="1" fill="currentColor"/><circle cx="12" cy="17" r="1"/></svg></span>' },
    { philosopher: 'Lao Tzu', concept: 'Tao', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 6c3-3 5-3 8 0s5 3 8 0"/><path d="M2 12c3-3 5-3 8 0s5 3 8 0"/><path d="M2 18c3-3 5-3 8 0s5 3 8 0"/></svg></span>' },
    { philosopher: 'Beauvoir', concept: 'Feminizm', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 5c-2-3-6-3-7 0s1 6 7 11c6-5 8-8 7-11s-5-3-7 0z"/><line x1="12" y1="16" x2="12" y2="22"/><path d="M8 19c1-1 2.5-1.5 4-1.5s3 .5 4 1.5"/></svg></span>' },
    { philosopher: 'Wittgenstein', concept: 'Dil Oyunları', emoji: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></span>' }
  ],

  /* ═══════ 10. 2048 FELSEFE ═══════ */
  felsefe2048Levels: ['Merak','Soru','Şüphe','Araştırma','Analiz','Sentez','Teori','Bilgi','Bilgelik','Aydınlanma','Felsefe'],

  /* ═══════ 11. ZAMAN ÇİZELGESİ (YENİ) ═══════ */
  timelineEvents: [
    { year: -624, text: 'Tales — İlk filozof doğuyor', category: 'antik' },
    { year: -570, text: 'Pythagoras — Matematik ve felsefe birleşiyor', category: 'antik' },
    { year: -535, text: 'Herakleitos — "Her şey akar" felsefesi', category: 'antik' },
    { year: -470, text: 'Sokrates doğuyor', category: 'antik' },
    { year: -428, text: 'Platon doğuyor — İdealar kuramı', category: 'antik' },
    { year: -384, text: 'Aristoteles doğuyor — Mantığın babası', category: 'antik' },
    { year: -341, text: 'Epikuros — Hedonizm okulu', category: 'antik' },
    { year: -334, text: 'Zenon — Stoa felsefesi kuruluyor', category: 'antik' },
    { year: 354, text: 'Augustinus doğuyor — Hristiyan felsefesi', category: 'ortacag' },
    { year: 1225, text: 'Thomas Aquinas doğuyor — Skolastik zirve', category: 'ortacag' },
    { year: 1469, text: 'Machiavelli doğuyor — Siyaset felsefesi', category: 'ronesans' },
    { year: 1561, text: 'Francis Bacon — Deneycilik', category: 'ronesans' },
    { year: 1588, text: 'Hobbes doğuyor — Toplum sözleşmesi', category: 'modern' },
    { year: 1596, text: 'Descartes doğuyor — "Düşünüyorum öyleyse varım"', category: 'modern' },
    { year: 1632, text: 'Spinoza doğuyor — Panteizm', category: 'modern' },
    { year: 1632, text: 'Locke doğuyor — Liberalizm temelleri', category: 'modern' },
    { year: 1685, text: 'Berkeley doğuyor — İdealizm', category: 'modern' },
    { year: 1711, text: 'Hume doğuyor — Şüphecilik', category: 'modern' },
    { year: 1712, text: 'Rousseau doğuyor — Doğaya dönüş', category: 'modern' },
    { year: 1724, text: 'Kant doğuyor — Eleştiriler üçlemesi', category: 'modern' },
    { year: 1770, text: 'Hegel doğuyor — Diyalektik', category: 'modern' },
    { year: 1788, text: 'Schopenhauer doğuyor — İrade felsefesi', category: 'modern' },
    { year: 1813, text: 'Kierkegaard doğuyor — Varoluşçuluk öncüsü', category: 'modern' },
    { year: 1818, text: 'Marx doğuyor — Tarihsel materyalizm', category: 'modern' },
    { year: 1844, text: 'Nietzsche doğuyor — Üstinsan', category: 'modern' },
    { year: 1856, text: 'Freud doğuyor — Psikanaliz', category: 'cagdas' },
    { year: 1872, text: 'Russell doğuyor — Analitik felsefe', category: 'cagdas' },
    { year: 1889, text: 'Heidegger doğuyor — Dasein', category: 'cagdas' },
    { year: 1889, text: 'Wittgenstein doğuyor — Dil felsefesi', category: 'cagdas' },
    { year: 1905, text: 'Sartre doğuyor — Varoluşçuluk', category: 'cagdas' },
    { year: 1906, text: 'Arendt doğuyor — Siyaset felsefesi', category: 'cagdas' },
    { year: 1908, text: 'Beauvoir doğuyor — Feminist felsefe', category: 'cagdas' },
    { year: 1913, text: 'Camus doğuyor — Absürt felsefe', category: 'cagdas' },
    { year: 1926, text: 'Foucault doğuyor — İktidar analizi', category: 'cagdas' },
    { year: 1930, text: 'Derrida doğuyor — Yapısöküm', category: 'cagdas' }
  ],

  /* ═══════ 12. DÜŞÜNÜR PORTRESİ (YENİ) ═══════ */
  philosopherPortraits: [
    { name: 'Sokrates', clues: ['Hiç kitap yazmadım.','Atina sokaklarında yürüyerek felsefe yaptım.','Ölüm cezasına çarptırıldım.','Öğrencim Platon beni ölümsüz kıldı.','Sorgulama yöntemim hâlâ kullanılıyor.'], era: 'Antik Yunan' },
    { name: 'Platon', clues: ['Bir mağara alegorisi anlattım.','Akademia adında bir okul kurdum.','İdeal devleti filozoflar yönetmeli dedim.','Ruhun ölümsüzlüğüne inandım.','Hocam ölüm cezasına çarptırıldı.'], era: 'Antik Yunan' },
    { name: 'Aristoteles', clues: ['Büyük İskender\'in hocasıydım.','Mantık bilimini sistematize ettim.','Lykeion\'da ders verdim.','Mutluluğu erdemli yaşamda buldum.','İnsanı "toplumsal bir hayvan" olarak tanımladım.'], era: 'Antik Yunan' },
    { name: 'Descartes', clues: ['Analitik geometriyi kurdum.','Her şeyden şüphe ettim.','Fransa\'da doğdum ama Hollanda\'da yaşadım.','Ruh-beden ikiliğini savundum.','En ünlü sözüm "Cogito ergo sum"dur.'], era: 'Modern' },
    { name: 'Kant', clues: ['Königsberg\'den hiç çıkmadım.','Üç büyük eleştiri yazdım.','Ahlak yasasını evrenselleştirdim.','Yıldızlı gökyüzünden ilham aldım.','Aydınlanma\'yı tanımladım.'], era: 'Modern' },
    { name: 'Nietzsche', clues: ['Müzik tutkusuyla büyüdüm.','Wagner ile dost olup sonra ayrıştım.','Üstinsan kavramını yarattım.','Son yıllarımı akıl sağlığımı yitirmiş geçirdim.','Çok bilinen sözüm "Tanrı öldü"dür.'], era: 'Modern' },
    { name: 'Marx', clues: ['Londra\'da sürgün yaşadım.','Kapital adlı dev bir eser yazdım.','Tarihi sınıf mücadelesi olarak okudum.','Engels ile birlikte bir manifesto yazdık.','Filozofların dünyayı değiştirmesi gerektiğini söyledim.'], era: 'Modern' },
    { name: 'Sartre', clues: ['Paris kafelerinde felsefe yaptım.','Nobel Edebiyat Ödülü\'nü reddettim.','Beauvoir ile açık bir ilişki yaşadım.','Varoluşçuluğun babası sayılırım.','En ünlü sözüm "Başkası cehennemdir"dir.'], era: 'Çağdaş' },
    { name: 'Camus', clues: ['Cezayir\'de doğdum.','Futbol oynamayı çok severdim.','Bir trafik kazasında hayatımı kaybettim.','Sisifos mitini yeniden yorumladım.','Absürt felsefenin simgesiyim.'], era: 'Çağdaş' },
    { name: 'Simone de Beauvoir', clues: ['Feminist felsefenin öncüsüyüm.','Paris\'te öğretmenlik yaptım.','Sartre ile hayat boyu entelektüel bir ilişki sürdürdüm.','Kadınlığın toplumsal inşa olduğunu söyledim.','En ünlü eserim İkinci Cinsiyet\'tir.'], era: 'Çağdaş' }
  ],

  /* ═══════ 13. FELSEFİ İKİLEM (YENİ) ═══════ */
  dilemmas: [
    {
      title: 'Tramvay Problemi',
      scenario: 'Kontrolden çıkmış bir tramvay 5 kişiye doğru gidiyor. Bir kolu çekersen tramvay başka bir raya sapacak ama orada 1 kişi var. Kolu çeker misin?',
      optionA: 'Evet, çekerim',
      optionB: 'Hayır, çekmem',
      explainA: 'Faydacı bakış: 5 kişiyi kurtarmak 1 kişiyi feda etmeyi haklı kılar. Bentham ve Mill bu görüştedir.',
      explainB: 'Deontolojik bakış: Bir insanı araç olarak kullanmak ahlaka aykırıdır. Kant bu görüştedir.'
    },
    {
      title: 'Deneyim Makinesi',
      scenario: 'Bir makine sana istediğin her deneyimi yaşatabilir — ama hiçbiri gerçek olmayacak. Bağlanır mısın?',
      optionA: 'Evet, bağlanırım',
      optionB: 'Hayır, bağlanmam',
      explainA: 'Hedonist bakış: Önemli olan deneyimin kendisidir, kaynağı değil. Epikuros mutluluğu haz ile tanımlar.',
      explainB: 'Otantiklik bakış: Gerçek olmayan deneyim anlamsızdır. Nozick bu deneyi tam da bunu göstermek için tasarladı.'
    },
    {
      title: 'Cehalete Dönüş',
      scenario: 'Kırmızı hap mı mavi hap mı? Acı gerçeği bilmek mi, mutlu cehalette yaşamak mı?',
      optionA: 'Kırmızı hap — Gerçeği isterim',
      optionB: 'Mavi hap — Mutluluğu isterim',
      explainA: 'Sokratik bakış: Sorgulanmamış yaşam yaşanmaya değmez. Bilgi acı verse de tercih edilmelidir.',
      explainB: 'Pragmatik bakış: Eğer bilgi mutluluğu ortadan kaldırıyorsa, bilginin değeri sorgulanmalıdır.'
    },
    {
      title: 'Son İnsan',
      scenario: 'Dünyadaki son insansın. Sanatın, bilimin, ahlakın artık bir anlamı var mı?',
      optionA: 'Evet, anlam benden gelir',
      optionB: 'Hayır, anlam toplumla var olur',
      explainA: 'Varoluşçu bakış: İnsan kendi anlamını yaratır. Sartre\'a göre varoluş özden önce gelir.',
      explainB: 'Toplumcu bakış: Anlam paylaşımla doğar. Wittgenstein\'a göre özel dil imkansızdır.'
    },
    {
      title: 'Sonsuz Yaşam',
      scenario: 'Ölümsüzlük hapı bulundu. Alır mısın?',
      optionA: 'Evet, alırım',
      optionB: 'Hayır, almam',
      explainA: 'Transhumanist bakış: İnsanlık sınırlarını aşmalıdır. Ölüm bir hastalıktır, tedavi edilebilir.',
      explainB: 'Varoluşçu bakış: Ölüm yaşama anlam katan şeydir. Heidegger\'e göre sonluluk bizi otantik kılar.'
    },
    {
      title: 'Adil Toplum',
      scenario: 'Toplumu sıfırdan kuruyorsun ama hangi konumda olacağını bilmiyorsun. Nasıl kurarsın?',
      optionA: 'Herkese eşit pay',
      optionB: 'En dezavantajlıya odaklan',
      explainA: 'Eşitlikçi bakış: Tam eşitlik en adil sistemdir.',
      explainB: 'Rawls\'un bakışı: "Bilgisizlik peçesi" ardında en kötü duruma düşebileceğini bil ve ona göre kur.'
    },
    {
      title: 'Yalan Söylemek',
      scenario: 'Bir katil kapına gelip arkadaşını arıyor. Arkadaşın evinde saklanıyor. Ne yaparsın?',
      optionA: 'Yalan söylerim — burada değil',
      optionB: 'Doğruyu söylerim',
      explainA: 'Sonuçcu bakış: Yalanın sonucu hayat kurtarmaktır, bu onu haklı kılar.',
      explainB: 'Kant\'ın bakışı: Yalan her koşulda yanlıştır çünkü evrensel bir kural olamaz.'
    },
    {
      title: 'Gözetim Toplumu',
      scenario: 'Her yere kamera konulursa suç oranı %90 düşecek ama gizlilik ortadan kalkacak. Kabul eder misin?',
      optionA: 'Evet, güvenlik önce gelir',
      optionB: 'Hayır, gizlilik haktır',
      explainA: 'Faydacı bakış: En çok kişinin iyiliği en önemli ilkedir.',
      explainB: 'Özgürlükçü bakış: Gizlilik temel bir insan hakkıdır, güvenlik için feda edilemez.'
    }
  ],

  /* ═══════ 14. HIZ TESTİ (YENİ) ═══════ */
  speedQuestions: [
    { q: 'Sokrates hiç kitap yazdı.', a: false },
    { q: 'Descartes "Düşünüyorum öyleyse varım" demiştir.', a: true },
    { q: 'Nietzsche "Tanrı öldü" demiştir.', a: true },
    { q: 'Platon Aristoteles\'in öğrencisiydi.', a: false },
    { q: 'Kant Königsberg\'den hiç çıkmamıştır.', a: true },
    { q: 'Marx İngiltere\'de doğmuştur.', a: false },
    { q: 'Sartre Nobel Ödülü\'nü kabul etmiştir.', a: false },
    { q: 'Stoa felsefesi mutluluğu erdemde bulur.', a: true },
    { q: 'Epikuros hedonist bir filozoftur.', a: true },
    { q: 'Heidegger varoluşçu bir filozoftur.', a: true },
    { q: 'Wittgenstein "Dil varlığın evidir" demiştir.', a: false },
    { q: 'Rousseau "İnsan doğası itibariyle kötüdür" demiştir.', a: false },
    { q: 'Camus Cezayir\'de doğmuştur.', a: true },
    { q: 'Aristoteles mantık biliminin kurucusudur.', a: true },
    { q: 'Konfüçyüs Çin\'de yaşamıştır.', a: true },
    { q: 'Hobbes "İnsan doğası itibariyle iyidir" demiştir.', a: false },
    { q: 'Spinoza panteisttir.', a: true },
    { q: 'Kierkegaard varoluşçuluğun öncüsüdür.', a: true },
    { q: 'Schopenhauer iyimser bir filozoftur.', a: false },
    { q: 'Simone de Beauvoir "İkinci Cinsiyet" kitabını yazmıştır.', a: true },
    { q: 'Herakleitos "Her şey akar" demiştir.', a: true },
    { q: 'Parmenides değişimi gerçek kabul etmiştir.', a: false },
    { q: 'Locke "Boş levha" (tabula rasa) kavramını kullanmıştır.', a: true },
    { q: 'Hegel diyalektik yöntemi geliştirmiştir.', a: true },
    { q: 'Foucault iktidar ve bilgi ilişkisini incelemiştir.', a: true },
    { q: 'Derrida yapısalcı bir filozoftur.', a: false },
    { q: 'Buddha acıyı yaşamın temeli olarak görmüştür.', a: true },
    { q: 'Lao Tzu Taoizm\'in kurucusudur.', a: true },
    { q: 'Marcus Aurelius bir Roma imparatoruydu.', a: true },
    { q: 'Freud bir filozoftur.', a: false }
  ],

  /* ═══════ KAVRAM EŞLEŞTİRME ═══════ */
  conceptMatching: [
    {
      round: 1, theme: 'Antik Yunan',
      pairs: [
        { philosopher: 'Sokrates', concept: 'Sorgulama' },
        { philosopher: 'Platon', concept: 'İdealar' },
        { philosopher: 'Aristoteles', concept: 'Mantık' },
        { philosopher: 'Herakleitos', concept: 'Akış' },
        { philosopher: 'Epikuros', concept: 'Haz' }
      ]
    },
    {
      round: 2, theme: 'Modern Felsefe',
      pairs: [
        { philosopher: 'Descartes', concept: 'Şüphe' },
        { philosopher: 'Kant', concept: 'Ödev' },
        { philosopher: 'Hegel', concept: 'Diyalektik' },
        { philosopher: 'Spinoza', concept: 'Panteizm' },
        { philosopher: 'Locke', concept: 'Deneyim' }
      ]
    },
    {
      round: 3, theme: 'Çağdaş Düşünce',
      pairs: [
        { philosopher: 'Nietzsche', concept: 'Üstinsan' },
        { philosopher: 'Sartre', concept: 'Varoluş' },
        { philosopher: 'Camus', concept: 'Absürd' },
        { philosopher: 'Marx', concept: 'Sınıf' },
        { philosopher: 'Foucault', concept: 'İktidar' }
      ]
    }
  ],

  /* ═══════ 3D KÜP BULMACASI ═══════ */
  cubePuzzle: [
    { faces: ['ETİK','AHLAK','ERDEM','ADALET','ÖZGÜR','VARLIK'], category: 'Değerler' },
    { faces: ['LOGOS','MİTOS','PATHOS','ETHOS','KAOS','KOSMOS'], category: 'Antik Kavramlar' },
    { faces: ['AKIL','BİLGİ','ŞÜPHE','İNANÇ','MANTIK','SEZGİ'], category: 'Bilgi Felsefesi' }
  ],

  /* ═══════ REFLEKS TESTİ ═══════ */
  reflexCategories: [
    {
      name: 'Antik Yunan Filozofları', correct: ['Sokrates','Platon','Aristoteles','Herakleitos','Demokritos','Zenon','Epikuros','Diogenes'],
      wrong: ['Descartes','Kant','Hegel','Nietzsche','Marx','Sartre','Camus','Heidegger','Locke','Spinoza']
    },
    {
      name: 'Varoluşçu Filozoflar', correct: ['Sartre','Camus','Kierkegaard','Heidegger','Beauvoir','Jaspers','Marcel','Dostoyevski'],
      wrong: ['Platon','Aristoteles','Kant','Hegel','Marx','Locke','Descartes','Spinoza','Konfüçyüs','Epikuros']
    },
    {
      name: 'Aydınlanma Düşünürleri', correct: ['Voltaire','Rousseau','Kant','Locke','Hume','Diderot','Montesquieu','Adam Smith'],
      wrong: ['Platon','Aristoteles','Sokrates','Nietzsche','Marx','Sartre','Heidegger','Foucault','Camus','Herakleitos']
    }
  ],

  /* ═══════ LABİRENT SORULARI ═══════ */
  mazeQuestions: [
    { q: '"Düşünüyorum, öyleyse varım" kime aittir?', a: 'Descartes', wrong: ['Kant','Hegel','Sokrates'] },
    { q: 'Mağara Alegorisi hangi eserde geçer?', a: 'Devlet', wrong: ['Nikomakhos','Şölen','Sofist'] },
    { q: '"İnsan insanın kurdudur" sözü kime aittir?', a: 'Hobbes', wrong: ['Locke','Rousseau','Machiavelli'] },
    { q: 'Kategorik Imperatif kavramı kimin?', a: 'Kant', wrong: ['Hegel','Hume','Descartes'] },
    { q: '"Tanrı öldü" sözünü kim söylemiştir?', a: 'Nietzsche', wrong: ['Marx','Sartre','Camus'] },
    { q: 'Tabula Rasa kavramı kime aittir?', a: 'Locke', wrong: ['Descartes','Hume','Leibniz'] },
    { q: '"Varoluş özden önce gelir" kime aittir?', a: 'Sartre', wrong: ['Camus','Kierkegaard','Heidegger'] },
    { q: 'Sisifos Söyleni kimin eseridir?', a: 'Camus', wrong: ['Sartre','Nietzsche','Kafka'] },
    { q: '"Biliyorum ki hiçbir şey bilmiyorum" kime ait?', a: 'Sokrates', wrong: ['Platon','Aristoteles','Diogenes'] },
    { q: 'Toplum Sözleşmesi fikri kime aittir?', a: 'Rousseau', wrong: ['Voltaire','Montesquieu','Diderot'] }
  ]
};
