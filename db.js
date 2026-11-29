window.GTA_TRIG_DB = {
  missions: [
    // =========================================================
    // 11. SINIF — TRİGONOMETRİ-1 (GÖREV 1 - 6)
    // =========================================================
    {
      id: "m1",
      number: 1,
      grade: 11,
      gradeLabel: "11. Sınıf • Trig-1",
      region: "Vice Beach İskelesi",
      mapPos: { x: 110, y: 210 },
      title: "Yönlü Açılar, Derece-Radyan ve Esas Ölçü",
      shortDesc: "Pozitif/negatif yön, derece-dakika-saniye, radyan dönüşümü ve esas ölçü şifreleri.",
      story: "Lucia: 'Radar çanağı saat yönünün tersine dönüyor Jason! Doğru esas ölçüyü girmezsek polis helikopteri yerimizi tespit eder.'",
      visualCaption: "Pozitif yön (saat yönünün tersi) ve 360° tam turda esas ölçüye dönüş",
      visualSvg: `
        <svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="210" rx="14" fill="#100a20"/>
          <line x1="30" y1="105" x2="210" y2="105" stroke="#5b4e80" stroke-width="1.5"/>
          <line x1="120" y1="20" x2="120" y2="190" stroke="#5b4e80" stroke-width="1.5"/>
          <circle cx="120" cy="105" r="70" fill="none" stroke="#00f0ff" stroke-width="2" stroke-dasharray="4 4"/>
          <line x1="120" y1="105" x2="190" y2="105" stroke="#ffd166" stroke-width="3"/>
          <line x1="120" y1="105" x2="165" y2="50" stroke="#ff2e93" stroke-width="3"/>
          <path d="M 155 105 A 35 35 0 0 0 142 78" fill="none" stroke="#00f5a0" stroke-width="3"/>
          <text x="160" y="92" fill="#00f5a0" font-size="13" font-weight="bold">+α (Pozitif)</text>
          <path d="M 150 105 A 30 30 0 0 1 140 128" fill="none" stroke="#ff4d6d" stroke-width="2.5"/>
          <text x="150" y="138" fill="#ff4d6d" font-size="12" font-weight="bold">-β (Negatif)</text>
          <rect x="230" y="26" width="172" height="158" rx="10" fill="#1a1133" stroke="#ff2e93" stroke-opacity="0.5"/>
          <text x="242" y="52" fill="#ffd166" font-size="13" font-weight="bold">HIZLI DÖNÜŞÜM</text>
          <text x="242" y="78" fill="#ffffff" font-size="13">D / 180 = R / π</text>
          <text x="242" y="104" fill="#00f0ff" font-size="12">1° = 60' = 3600''</text>
          <text x="242" y="128" fill="#00f5a0" font-size="12">Esas Ölçü ∈ [0°, 360°)</text>
          <text x="242" y="152" fill="#ff85c0" font-size="12">Kesirli Radyan:</text>
          <text x="242" y="170" fill="#e6dff7" font-size="11">Payı, paydanın 2 katına böl!</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Yönlü Açılar",
          formula: "Pozitif Yön (+) → Saat yönünün TERSİ\nNegatif Yön (−) → Saat yönü",
          desc: "Başlangıç kenarı genellikle x ekseninin pozitif tarafıdır. Saat yönünün tersine tarama pozitif, saat yönünde tarama negatif açı üretir.",
          example: "Başlangıç kenarı [OA, bitim kenarı [OB ise pozitif yönlü AOB açısı yazılır."
        },
        {
          title: "2. Derece - Dakika - Saniye",
          formula: "1° = 60' (dakika)   |   1' = 60'' (saniye)\n1° = 3600''",
          desc: "Toplama işleminde 60 ve üzeri elde bir üst birime aktarılır. Çıkarma işleminde komşudan 1° = 60' veya 1' = 60'' bozdurulur.",
          example: "90° = 89° 59' 60'' şeklinde yazılarak çıkarma kolayca yapılır."
        },
        {
          title: "3. Derece ↔ Radyan Dönüşümü",
          formula: "D / 180 = R / π   |   π radyan = 180°",
          desc: "Birim çemberin çevresi 2π olduğundan tam açı 360° = 2π radyandır. Radyandan dereceye geçerken π yerine 180° yazılır.",
          example: "5π/6 = 5·180°/6 = 150°   |   135° = 135·π/180 = 3π/4"
        },
        {
          title: "4. Derece Cinsinden Esas Ölçü",
          formula: "θ = α + k · 360°   (0° ≤ α < 360°, k ∈ ℤ)",
          desc: "Pozitif açıda 360°'ye bölüp kalanı al. Negatif açıda 360°'nin katlarını ekleyerek [0°, 360°) aralığına getir.",
          example: "750° → 750 = 2·360 + 30 ⇒ 30°  |  -400° → -400 + 720 = 320°"
        },
        {
          title: "5. Radyan Cinsinden Esas Ölçü",
          formula: "θ = α + 2kπ   (0 ≤ α < 2π, k ∈ ℤ)",
          desc: "aπ/b şeklindeki kesirde payı (a), paydanın 2 katına (2b) böl. Kalan r ise esas ölçü rπ/b olur. Negatifte kalana 2b ekle!",
          example: "25π/4 için 25 ÷ 8 → kalan 1 ⇒ π/4.  -13π/3 için -13 + 3·6 = 5 ⇒ 5π/3"
        }
      ],
      traps: [
        "Esas ölçü ASLA negatif olamaz ve 360° (2π) değerine eşit olamaz; 360°'nin esas ölçüsü 0°'dır.",
        "Kesirli radyanda payı paydaya değil, mutlaka paydanın 2 KATINA (2b) bölmelisin!",
        "π sayısı radyan olarak 180°'ye denk gelir; ancak reel sayı olarak yaklaşık 3,14'tür. 1 radyan ≈ 57,3°'dir."
      ],
      questions: [
        {
          story: "Vice Beach radar anteni ters yönde −1120° döndü.",
          q: "−1120°'lik açının esas ölçüsü kaç derecedir?",
          options: ["40°", "200°", "320°", "340°", "160°"],
          correct: 2,
          hint: "−1120 sayısına 360'ın hangi katını eklersen 0 ile 360 arasına düşer? (360 × 4 = 1440)",
          solution: "−1120° + 4 · 360° = −1120° + 1440° = 320°. 0° ≤ 320° < 360° olduğundan esas ölçü 320°'dir."
        },
        {
          story: "Jason tekne pervanesinin açısını radyan ekranında 47π/6 olarak okudu.",
          q: "47π/6 radyanlık açının esas ölçüsü kaç radyandır?",
          options: ["π/6", "5π/6", "7π/6", "11π/6", "π/3"],
          correct: 3,
          hint: "Paydanın 2 katı 2·6 = 12'dir. 47'yi 12'ye bölüp kalanı bul.",
          solution: "Paydanın 2 katı 12'dir. 47 = 3 · 12 + 11 olduğundan kalan 11'dir. Esas ölçü 11π/6 bulunur."
        },
        {
          story: "Güvenlik kamerası ters yönde −29π/4 radyan tarama yaptı.",
          q: "−29π/4 radyanlık açının esas ölçüsü aşağıdakilerden hangisidir?",
          options: ["π/4", "3π/4", "5π/4", "7π/4", "3π/2"],
          correct: 1,
          hint: "Paydanın 2 katı 8'dir. −29'a 8'in katlarını ekleyerek ilk pozitif sayıyı bul.",
          solution: "2b = 8. −29 + 4 · 8 = −29 + 32 = 3. Dolayısıyla esas ölçü 3π/4 radyandır."
        },
        {
          story: "Lucia iki ayrı sokak kamerasının görüş açılarını topluyor.",
          q: "A = 24° 42' 35'' ve B = 18° 35' 40'' olduğuna göre A + B toplamı kaçtır?",
          options: ["42° 17' 15''", "43° 18' 15''", "43° 17' 15''", "42° 18' 25''", "43° 19' 15''"],
          correct: 1,
          hint: "Önce saniyeleri topla (75'' = 1' 15''), eldeyi dakikalara ekle.",
          solution: "Saniye: 35'' + 40'' = 75'' = 1' 15''. Dakika: 42' + 35' + 1' = 78' = 1° 18'. Derece: 24° + 18° + 1° = 43°. Sonuç: 43° 18' 15''."
        }
      ]
    },

    {
      id: "m2",
      number: 2,
      grade: 11,
      gradeLabel: "11. Sınıf • Trig-1",
      region: "Ocean View Bulvarı",
      mapPos: { x: 240, y: 150 },
      title: "Birim Çember, Fonksiyonlar, İşaretler ve Sıralama",
      shortDesc: "x²+y²=1, sin/cos/tan/cot/sec/csc, 4 bölge işareti, değer aralıkları ve sıralama taktikleri.",
      story: "Jason: 'Ocean View otellerindeki 4 kamera bölgesinin işaretlerini karıştırırsak alarm öter. Birim çember haritasını aç!'",
      visualCaption: "Birim Çemberde P(cos α, sin α), x=1 tanjant ekseni ve 4 Bölge İşaretleri",
      visualSvg: `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" rx="14" fill="#100a20"/>
          <line x1="25" y1="115" x2="225" y2="115" stroke="#6d5c94" stroke-width="1.5"/>
          <line x1="125" y1="20" x2="125" y2="205" stroke="#6d5c94" stroke-width="1.5"/>
          <circle cx="125" cy="115" r="72" fill="none" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2"/>
          <line x1="197" y1="25" x2="197" y2="200" stroke="#ffd166" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="202" y="38" fill="#ffd166" font-size="11" font-weight="bold">x=1 (tan)</text>
          <line x1="125" y1="115" x2="176" y2="64" stroke="#ffffff" stroke-width="2"/>
          <line x1="125" y1="115" x2="197" y2="43" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="3 3"/>
          <line x1="125" y1="115" x2="176" y2="115" stroke="#00f0ff" stroke-width="3"/>
          <line x1="176" y1="115" x2="176" y2="64" stroke="#ff2e93" stroke-width="3"/>
          <circle cx="176" cy="64" r="4.5" fill="#00f5a0"/>
          <text x="142" y="130" fill="#00f0ff" font-size="11" font-weight="bold">cos α</text>
          <text x="179" y="94" fill="#ff2e93" font-size="11" font-weight="bold">sin α</text>
          <text x="150" y="54" fill="#00f5a0" font-size="11" font-weight="bold">P(cosα,sinα)</text>
          <rect x="242" y="24" width="162" height="172" rx="10" fill="#1a1133" stroke="#00f0ff" stroke-opacity="0.45"/>
          <text x="254" y="48" fill="#ffd166" font-size="12" font-weight="bold">DEĞER ARALIKLARI</text>
          <text x="254" y="72" fill="#ff85c0" font-size="12">−1 ≤ sin x ≤ 1</text>
          <text x="254" y="94" fill="#00f0ff" font-size="12">−1 ≤ cos x ≤ 1</text>
          <text x="254" y="116" fill="#ffd166" font-size="12">tan x, cot x ∈ ℝ</text>
          <text x="254" y="138" fill="#b7aed0" font-size="12">|sec x| ≥ 1, |csc x| ≥ 1</text>
          <text x="254" y="164" fill="#00f5a0" font-size="11" font-weight="bold">I. Bölgede 0°&lt;α&lt;90°:</text>
          <text x="254" y="182" fill="#ffffff" font-size="11">sin ve tan ARTAN!</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Birim Çember ve Koordinatlar",
          formula: "x² + y² = 1   |   P(x, y) = (cos α, sin α)",
          desc: "Merkezi orijin, yarıçapı 1 olan çemberdir. Üzerindeki her noktanın x koordinatı cos α, y koordinatı sin α değerini verir.",
          example: "P(−3/5, 4/5) noktası birim çember üzerindedir çünkü (−3/5)² + (4/5)² = 1."
        },
        {
          title: "2. Eksenler: Tanjant, Kotanjant, Sekant, Kosekant",
          formula: "tan α = sin α / cos α (x=1 doğrusu)\ncot α = cos α / sin α (y=1 doğrusu)\nsec α = 1 / cos α   |   csc α = 1 / sin α",
          desc: "x = 1 doğrusu tanjant ekseni, y = 1 doğrusu kotanjant eksenidir. P noktasından çizilen teğetin x eksenini kestiği yer sec α, y eksenini kestiği yer csc α'dır.",
          example: "cos α = 0 olduğunda (90°, 270°) tan α ve sec α tanımsızdır. sin α = 0 olduğunda (0°, 180°) cot α ve csc α tanımsızdır."
        },
        {
          title: "3. Dört Bölge İşaret Kuralı",
          formula: "I: (+,+,+,+)  |  II: (+,−,−,−)\nIII: (−,−,+,+) |  IV: (−,+,−,−)  [sin, cos, tan, cot]",
          desc: "Şifre: 'Bütün Sınıf Kara Tahtada Coşar' → I: Bütün(+), II: Sin(+), III: Kot-Tan(+), IV: Cos(+).",
          example: "215° III. bölgededir: sin (−), cos (−), tan (+), cot (+)."
        },
        {
          title: "4. Değer Aralıkları (En Büyük / En Küçük Değer)",
          formula: "−1 ≤ sin x ≤ 1   |   −1 ≤ cos x ≤ 1\nFarklı açılar: a·sin x + b·cos y → Max = |a|+|b|, Min = −(|a|+|b|)\nAynı açı: a·sin x + b·cos x → Max/Min = ±√(a² + b²)",
          desc: "AYT'nin en sık sorduğu tuzaktır! Açılar farklıysa (x ve y) her birine bağımsız olarak +1 veya −1 ver. Açılar aynıysa (ikisi de x) ±√(a²+b²) formülünü kullan!",
          example: "3sin x − 4cos y max = 3+4 = 7;  3sin x − 4cos x max = √(3²+4²) = 5."
        },
        {
          title: "5. Trigonometrik Sıralama Taktikleri",
          formula: "1. Bölgede (0° < α < 90°):\n• sin ve tan ARTAN, cos ve cot AZALAN\n• Her dar açıda tan α > sin α\n• α > 45° ise tan α > 1 > sin β (her β için)",
          desc: "Sıralama yaparken: (1) Önce işaretlere bak (+ olanlar daima büyüktür). (2) Tüm açıları I. bölgeye indirge. (3) cos'ları sin'e, cot'ları tan'a çevir (hepsi artan olsun!).",
          example: "cos 20° = sin 70°, tan 50° > 1 > sin 70° > sin 40°."
        }
      ],
      traps: [
        "a·sin x + b·cos y (FARKLI açılar) ile a·sin x + b·cos x (AYNI açı) max-min sorularını asla karıştırma!",
        "45°'den büyük her dar açının tanjantı 1'den büyüktür; sinüs ve kosinüs ise en fazla 1 olabilir.",
        "Negatif sayılarda mutlak değeri büyük olan sayı DAHA KÜÇÜKTÜR (sıralamada işaret kontrolünü ilk adım yap)."
      ],
      questions: [
        {
          story: "Ocean View güvenlik voltajı iki bağımsız sensörle ölçülüyor.",
          q: "x ve y bağımsız reel sayılar olmak üzere A = 3sin x − 4cos y + 5 ifadesinin alabileceği en büyük ve en küçük tam sayı değerlerinin toplamı kaçtır?",
          options: ["6", "8", "10", "12", "14"],
          correct: 2,
          hint: "x ve y farklı açılar! sin x ve cos y değerlerini bağımsız olarak +1 veya −1 seçebilirsin.",
          solution: "En büyük değer için sin x = 1, cos y = −1 ⇒ 3(1) − 4(−1) + 5 = 12. En küçük değer için sin x = −1, cos y = 1 ⇒ 3(−1) − 4(1) + 5 = −2. Toplam: 12 + (−2) = 10."
        },
        {
          story: "4 farklı kamera noktasının sinyal işaretleri kontrol ediliyor.",
          q: "a = sin 210°, b = cos 300°, c = tan 135°, d = cot 225° sayılarının işaretleri sırasıyla aşağıdakilerden hangisidir?",
          options: ["−, +, −, +", "+, +, −, −", "−, −, +, +", "−, +, +, −", "+, −, −, +"],
          correct: 0,
          hint: "Her açının hangi bölgede olduğunu bul: 210° (III), 300° (IV), 135° (II), 225° (III).",
          solution: "sin 210° (III. bölge) → −; cos 300° (IV. bölge) → +; tan 135° (II. bölge) → −; cot 225° (III. bölge) → +. Sıra: −, +, −, +."
        },
        {
          story: "Lucia üç kaçış aracının hız sinyallerini küçükten büyüğe sıralıyor.",
          q: "x = sin 70°, y = cos 40°, z = tan 50° sayılarının doğru sıralanışı hangisidir?",
          options: ["x < y < z", "y < x < z", "z < y < x", "y < z < x", "x < z < y"],
          correct: 1,
          hint: "cos 40°'yi tümler açıdan sinüs cinsine çevir ve tan 50°'nin 1'den büyük olduğunu hatırla!",
          solution: "y = cos 40° = sin 50°. I. bölgede sinüs artan olduğu için sin 50° < sin 70° < 1 ⇒ y < x < 1. Ayrıca tan 50° > tan 45° = 1 olduğundan z en büyüktür. Sonuç: y < x < z."
        },
        {
          story: "Birim çember üzerindeki gizli buluşma noktası II. bölgede.",
          q: "Birim çemberin II. bölgesinde bulunan P(−3/5, k) noktası için cos α + sin α değeri kaçtır?",
          options: ["−7/5", "−1/5", "1/5", "7/5", "4/5"],
          correct: 2,
          hint: "x² + y² = 1 eşitliğini kullan ve II. bölgede y koordinatının (sin α) pozitif olduğuna dikkat et.",
          solution: "(−3/5)² + k² = 1 ⇒ 9/25 + k² = 1 ⇒ k² = 16/25. II. bölgede y > 0 olduğundan k = sin α = 4/5 olur. cos α + sin α = −3/5 + 4/5 = 1/5."
        }
      ]
    },

    {
      id: "m3",
      number: 3,
      grade: 11,
      gradeLabel: "11. Sınıf • Trig-1",
      region: "Leonida Keys Köprüsü",
      mapPos: { x: 165, y: 295 },
      title: "Temel Trigonometrik Özdeşlikler ve Dik Üçgen",
      shortDesc: "sin²x+cos²x=1, 1+tan²x=sec²x, 1+cot²x=csc²x ve sadeleştirme ustalığı.",
      story: "Lucia: 'Köprü gişesindeki şifre uzun bir ifade ama sadeleştirince tek bir sayıya iniyor. Özdeşlik alet çantasını çıkar!'",
      visualCaption: "Dik Üçgen Oranları ve Pisagor Temelli Özdeşlikler",
      visualSvg: `
        <svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="200" rx="14" fill="#100a20"/>
          <polygon points="45,165 185,165 185,45" fill="rgba(255,46,147,0.14)" stroke="#00f0ff" stroke-width="2.5"/>
          <rect x="171" y="151" width="14" height="14" fill="none" stroke="#ffd166" stroke-width="2"/>
          <text x="72" y="155" fill="#ffd166" font-size="14" font-weight="bold">α</text>
          <text x="193" y="112" fill="#ff2e93" font-size="12" font-weight="bold">Karşı (a)</text>
          <text x="90" y="185" fill="#00f0ff" font-size="12" font-weight="bold">Komşu (b)</text>
          <text x="75" y="95" fill="#00f5a0" font-size="12" font-weight="bold" transform="rotate(-40 75 95)">Hipotenüs (c)</text>
          <rect x="242" y="22" width="164" height="156" rx="10" fill="#1a1133" stroke="#ff2e93" stroke-opacity="0.5"/>
          <text x="252" y="45" fill="#ffd166" font-size="12" font-weight="bold">ALTIN ÖZDEŞLİKLER</text>
          <text x="252" y="70" fill="#ffffff" font-size="12">sin²x + cos²x = 1</text>
          <text x="252" y="94" fill="#00f0ff" font-size="12">tan x · cot x = 1</text>
          <text x="252" y="118" fill="#ff85c0" font-size="12">1 + tan²x = sec²x</text>
          <text x="252" y="142" fill="#00f5a0" font-size="12">1 + cot²x = csc²x</text>
          <text x="252" y="164" fill="#b7aed0" font-size="11">(sin±cos)² = 1 ± 2sin·cos</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Dik Üçgende Trigonometrik Oranlar",
          formula: "sin α = Karşı / Hipo   |   cos α = Komşu / Hipo\ntan α = Karşı / Komşu  |   cot α = Komşu / Karşı",
          desc: "Tek bir trigonometrik oran verildiğinde hemen bir dik üçgen çizip Pisagor ile 3. kenarı bul; istenen diğer tüm oranları bölgenin işaretine göre oku.",
          example: "3-4-5, 5-12-13, 8-15-17, 7-24-25 özel üçgenleri hız kazandırır."
        },
        {
          title: "2. Pisagor Özdeşliği ve Türevleri",
          formula: "sin²x + cos²x = 1\nsin²x = 1 − cos²x = (1 − cos x)(1 + cos x)\ncos²x = 1 − sin²x = (1 − sin x)(1 + sin x)",
          desc: "İki kare farkı ile açılım yapmak kesirli sadeleştirmelerin %80'ini tek hamlede çözer.",
          example: "(1 − cos²x) / (1 + cos x) = (1 − cos x)(1 + cos x) / (1 + cos x) = 1 − cos x."
        },
        {
          title: "3. Tanjant, Kotanjant, Sekant, Kosekant İlişkileri",
          formula: "tan x = sin x / cos x   |   cot x = cos x / sin x\ntan x · cot x = 1\n1 + tan²x = sec²x   |   1 + cot²x = csc²x",
          desc: "Sadeleştirme sorularında tıkandığında tüm ifadeleri sin x ve cos x cinsinden yazıp payda eşitlemek her zaman sonuç verir.",
          example: "tan x + cot x = (sin²x + cos²x) / (sin x · cos x) = 1 / (sin x · cos x)."
        },
        {
          title: "4. Çarpanlara Ayırma Kombinasyonları",
          formula: "(sin x ± cos x)² = 1 ± 2·sin x·cos x\n(tan x ± cot x)² = tan²x + cot²x ± 2\nsin⁴x − cos⁴x = sin²x − cos²x\nsin³x ± cos³x = (sin x ± cos x)(1 ∓ sin x·cos x)",
          desc: "sin x + cos x verildiğinde çarpımı (sin x·cos x) bulmak için doğrudan her iki tarafın karesini al!",
          example: "sin x − cos x = 1/2 ⇒ 1 − 2sin x cos x = 1/4 ⇒ sin x cos x = 3/8."
        }
      ],
      traps: [
        "1 − sin²x ifadesini gördüğünde hemen cos²x yaz; ama kökten çıkarırken √(cos²x) = |cos x| olduğunu (bölge işaretini!) unutma.",
        "sec²x − tan²x = 1 ve csc²x − cot²x = 1 eşitlikleri AYT'de gizli sadeleştirme olarak sıkça gelir."
      ],
      questions: [
        {
          story: "Keys köprüsündeki lazer kilidi toplamdan çarpıma geçiş istiyor.",
          q: "sin x + cos x = 4/3 olduğuna göre sin x · cos x çarpımı kaçtır?",
          options: ["5/18", "7/18", "7/9", "1/3", "11/18"],
          correct: 1,
          hint: "Eşitliğin her iki tarafının karesini al ve sin²x + cos²x = 1 yaz.",
          solution: "(sin x + cos x)² = (4/3)² ⇒ sin²x + 2sin x cos x + cos²x = 16/9 ⇒ 1 + 2sin x cos x = 16/9 ⇒ 2sin x cos x = 7/9 ⇒ sin x cos x = 7/18."
        },
        {
          story: "Jason telsizdeki şifreli ifadeyi en sade hale getiriyor.",
          q: "(1 − cos²x) / sin x + ((1 − sin²x) / cos x) · tan x ifadesinin en sade hali hangisidir?",
          options: ["1", "sin x", "2sin x", "2cos x", "tan x"],
          correct: 2,
          hint: "1 − cos²x = sin²x, 1 − sin²x = cos²x ve tan x = sin x / cos x yaz.",
          solution: "İlk kesir: sin²x / sin x = sin x. İkinci ifade: (cos²x / cos x) · (sin x / cos x) = cos x · (sin x / cos x) = sin x. Toplam: sin x + sin x = 2sin x."
        },
        {
          story: "Köprü altındaki tekne yakıt dengesi tanjant ve kotanjantla bağlı.",
          q: "tan x + cot x = 5 olduğuna göre tan²x + cot²x kaçtır?",
          options: ["21", "23", "25", "27", "15"],
          correct: 1,
          hint: "(tan x + cot x)² açılımında ortadaki 2·tan x·cot x teriminin 2'ye eşit olduğunu kullan.",
          solution: "(tan x + cot x)² = tan²x + 2·tan x·cot x + cot²x = 25. tan x · cot x = 1 olduğundan tan²x + cot²x + 2 = 25 ⇒ tan²x + cot²x = 23."
        },
        {
          story: "Dar açılı bir rampa için özel dik üçgen hesabı yapılıyor.",
          q: "x ∈ (0, π/2) ve sec x = 13/5 olduğuna göre csc x − cot x değeri kaçtır?",
          options: ["1/3", "2/3", "3/4", "5/12", "4/3"],
          correct: 1,
          hint: "sec x = 1/cos x ⇒ cos x = 5/13. 5-12-13 dik üçgenini çiz!",
          solution: "cos x = 5/13 (komşu=5, hipo=13) ⇒ karşı = 12. Buradan sin x = 12/13 ⇒ csc x = 13/12 ve cot x = 5/12. Fark: 13/12 − 5/12 = 8/12 = 2/3."
        }
      ]
    },

    {
      id: "m4",
      number: 4,
      grade: 11,
      gradeLabel: "11. Sınıf • Trig-1",
      region: "Port Gellhorn Limanı",
      mapPos: { x: 215, y: 80 },
      title: "Özel Açılar ve İndirgeme Formülleri",
      shortDesc: "90°/270° isim değiştirme, 180°/360° isim koruma, negatif açılar, tümler ve bütünler.",
      story: "Jason: 'Port Gellhorn vinçleri geniş açılarla kilitli. Hepsini 1. bölge dar açısına indirge, ama işareti ESKİ fonksiyondan almayı unutma!'",
      visualCaption: "İndirgeme Pusulası: Yatay eksen ismi korur, Dikey eksen ismi değiştirir",
      visualSvg: `
        <svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="210" rx="14" fill="#100a20"/>
          <line x1="35" y1="105" x2="215" y2="105" stroke="#00f5a0" stroke-width="3"/>
          <line x1="125" y1="22" x2="125" y2="188" stroke="#ff2e93" stroke-width="3"/>
          <circle cx="125" cy="105" r="56" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>
          <text x="95" y="16" fill="#ff2e93" font-size="11" font-weight="bold">90° (π/2) DEĞİŞİR</text>
          <text x="86" y="203" fill="#ff2e93" font-size="11" font-weight="bold">270° (3π/2) DEĞİŞİR</text>
          <text x="8" y="100" fill="#00f5a0" font-size="10" font-weight="bold">180° (π)</text>
          <text x="8" y="118" fill="#00f5a0" font-size="10">KORUR</text>
          <text x="180" y="99" fill="#00f5a0" font-size="10" font-weight="bold">360°</text>
          <text x="180" y="118" fill="#00f5a0" font-size="10">KORUR</text>
          <rect x="235" y="20" width="172" height="170" rx="10" fill="#1a1133" stroke="#ffd166" stroke-opacity="0.5"/>
          <text x="245" y="42" fill="#ffd166" font-size="12" font-weight="bold">2 ADIMDA İNDİRGEME</text>
          <text x="245" y="65" fill="#ffffff" font-size="11">1) Yeni açının bölgesinde</text>
          <text x="245" y="81" fill="#00f0ff" font-size="11" font-weight="bold">   ESKİ fonksiyonun işareti!</text>
          <text x="245" y="105" fill="#ffffff" font-size="11">2) π, 2π → İsim AYNI</text>
          <text x="245" y="123" fill="#ff85c0" font-size="11">   π/2, 3π/2 → İsim DEĞİŞİR</text>
          <text x="245" y="148" fill="#00f5a0" font-size="11">sin ↔ cos  |  tan ↔ cot</text>
          <text x="245" y="170" fill="#ffd166" font-size="11">cos(−x)=cos x (Çift!)</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Yatay Eksen İndirgemesi (π ± α ve 2π − α)",
          formula: "sin(π−α)=sin α   |  cos(π−α)=−cos α  |  tan(π−α)=−tan α\nsin(π+α)=−sin α  |  cos(π+α)=−cos α  |  tan(π+α)=tan α\nsin(2π−α)=−sin α |  cos(2π−α)=cos α  |  tan(2π−α)=−tan α",
          desc: "180° (π) ve 360° (2π) kullanıldığında fonksiyon İSİM DEĞİŞTİRMEZ. α daima dar açı kabul edilerek bölge işareti yazılır.",
          example: "cos 150° = cos(180° − 30°) = −cos 30° = −√3/2."
        },
        {
          title: "2. Dikey Eksen İndirgemesi (π/2 ± α ve 3π/2 ± α)",
          formula: "sin(π/2+α)=cos α    |  cos(π/2+α)=−sin α\ntan(π/2+α)=−cot α   |  cot(π/2+α)=−tan α\nsin(3π/2−α)=−cos α  |  cos(3π/2+α)=sin α\ntan(3π/2−α)=cot α   |  cot(3π/2+α)=−tan α",
          desc: "90° (π/2) ve 270° (3π/2) kullanıldığında fonksiyon İSİM DEĞİŞTİRİR (sin↔cos, tan↔cot, sec↔csc). İşaret her zaman İLK (eski) fonksiyonun bölgesine göre konur!",
          example: "cos(90° + x): II. bölgede cos (−) ve 90° isim değiştirir ⇒ −sin x."
        },
        {
          title: "3. Negatif Açılar (Tek / Çift Fonksiyon)",
          formula: "ÇİFT (Eksiyi YUTAR): cos(−x) = cos x  |  sec(−x) = sec x\nTEK (Eksiyi KUSAR): sin(−x) = −sin x  |  tan(−x) = −tan x\n                    cot(−x) = −cot x  |  csc(−x) = −csc x",
          desc: "−x açısı IV. bölgede düşünülür. IV. bölgede sadece cos ve sec pozitif olduğu için eksiyi yalnızca onlar yutar.",
          example: "cos(−60°) = cos 60° = 1/2   |   sin(−30°) = −sin 30° = −1/2."
        },
        {
          title: "4. Tümler (90°) ve Bütünler (180°) Açılar",
          formula: "α + β = 90° ⇒ sin α = cos β,  tan α = cot β,  tan α · tan β = 1\nα + β = 180° ⇒ sin α = sin β,  cos α = −cos β,  tan α = −tan β",
          desc: "Birbirini 90°'ye tamamlayan açıların sinüsü kosinüsüne eşittir. Birbirini 180°'ye tamamlayanların sinüsleri eşit, diğerleri zıt işaretlidir.",
          example: "sin²10° + sin²80° = sin²10° + cos²10° = 1.  |  tan 20° · tan 70° = 1."
        }
      ],
      traps: [
        "En büyük hata: cos(90° + x) yazarken yeni oluşan sinüsün II. bölgedeki işaretine (+) bakmaktır! İşaret DAİMA dönüşümden ÖNCEKİ fonksiyonun (cos) işaretidir (−).",
        "cos(x − π/2) gibi ters yazımlarda cos çift olduğu için cos(π/2 − x) = sin x yazabilirsin. sin(x − π/2) = −sin(π/2 − x) = −cos x olur!"
      ],
      questions: [
        {
          story: "Liman kulesi üç farklı indirgeme şifresini tek kesirde gönderdi.",
          q: "(sin(π − x) − cos(π/2 + x)) / sin(−x) ifadesinin değeri kaçtır?",
          options: ["−2", "−1", "0", "1", "2"],
          correct: 0,
          hint: "sin(π−x) = sin x, cos(π/2+x) = −sin x ve sin(−x) = −sin x dönüşümlerini tek tek yerine koy.",
          solution: "Pay: sin x − (−sin x) = 2sin x. Payda: −sin x. Oran: 2sin x / (−sin x) = −2."
        },
        {
          story: "Kargo gemisi özel açıların çarpım kodunu istiyor.",
          q: "sin 150° · cos 240° + tan 135° · cot 315° işleminin sonucu kaçtır?",
          options: ["−5/4", "−1/4", "3/4", "5/4", "1/2"],
          correct: 2,
          hint: "150°→30° (II), 240°→60° (III), 135°→45° (II), 315°→45° (IV) indirgemelerini yap.",
          solution: "sin 150° = 1/2, cos 240° = −1/2, tan 135° = −1, cot 315° = −1. İşlem: (1/2)(−1/2) + (−1)(−1) = −1/4 + 1 = 3/4."
        },
        {
          story: "Lucia tümler iki açının toplamından yeni açılar türetti.",
          q: "x ve y dar açılar, x + y = π/2 ve tan x = 3/4 olduğuna göre sin(2x + y) − cos(x + 2y) kaçtır?",
          options: ["0", "4/5", "6/5", "8/5", "2"],
          correct: 3,
          hint: "2x + y = (x + y) + x = π/2 + x ve x + 2y = π/2 + y şeklinde parçala!",
          solution: "sin(π/2 + x) = cos x. cos(π/2 + y) = −sin y. Ayrıca x + y = π/2 olduğundan sin y = cos x olur. İfade: cos x − (−cos x) = 2cos x. tan x = 3/4 (3-4-5 üçgeni) ⇒ cos x = 4/5 ⇒ 2cos x = 8/5."
        },
        {
          story: "Konteyner kilidi m türünden indirgeme istiyor.",
          q: "tan 25° = m olduğuna göre (tan 205° − cot 295°) / (1 + tan 155° · cot 65°) ifadesinin m türünden eşiti nedir?",
          options: ["2m / (1 + m²)", "2m / (1 − m²)", "0", "−2m / (1 − m²)", "m / (1 − m²)"],
          correct: 1,
          hint: "205° = 180°+25°, 295° = 270°+25°, 155° = 180°−25° ve cot 65° = tan 25° yaz.",
          solution: "tan 205° = m, cot 295° = −tan 25° = −m (Pay = m − (−m) = 2m). tan 155° = −m, cot 65° = m (Payda = 1 − m²). Sonuç: 2m / (1 − m²)."
        }
      ]
    },

    {
      id: "m5",
      number: 5,
      grade: 11,
      gradeLabel: "11. Sınıf • Trig-1",
      region: "Grassrivers Bataklığı",
      mapPos: { x: 350, y: 230 },
      title: "Kosinüs Teoremi, Sinüs Teoremi ve Alan Bağıntısı",
      shortDesc: "Üçgende kenar-açı bağıntıları, çevrel çember 2R ve sinüslü alan formülü.",
      story: "Lucia: 'Bataklıktaki üç gözetleme kulesi bir üçgen oluşturuyor. Mesafeyi ölçmeden doğrudan geçemeyiz — Kosinüs ve Sinüs Teoremi devrede!'",
      visualCaption: "ABC Üçgeninde Kosinüs Teoremi, Sinüs Teoremi (2R) ve Alan Bağıntısı",
      visualSvg: `
        <svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="210" rx="14" fill="#100a20"/>
          <circle cx="115" cy="108" r="76" fill="none" stroke="#00f0ff" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="5 4"/>
          <polygon points="115,34 50,148 188,136" fill="rgba(0,240,255,0.12)" stroke="#ff2e93" stroke-width="2.5"/>
          <circle cx="115" cy="108" r="3" fill="#ffd166"/>
          <line x1="115" y1="108" x2="115" y2="34" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="3 3"/>
          <text x="120" y="76" fill="#ffd166" font-size="11" font-weight="bold">R</text>
          <text x="110" y="27" fill="#fff" font-size="12" font-weight="bold">A</text>
          <text x="36" y="158" fill="#fff" font-size="12" font-weight="bold">B</text>
          <text x="192" y="144" fill="#fff" font-size="12" font-weight="bold">C</text>
          <text x="118" y="157" fill="#00f5a0" font-size="12" font-weight="bold">a</text>
          <text x="157" y="88" fill="#00f5a0" font-size="12" font-weight="bold">b</text>
          <text x="70" y="92" fill="#00f5a0" font-size="12" font-weight="bold">c</text>
          <rect x="218" y="20" width="188" height="170" rx="10" fill="#1a1133" stroke="#00f0ff" stroke-opacity="0.45"/>
          <text x="228" y="44" fill="#ffd166" font-size="12" font-weight="bold">TEOREM CEPHANELİĞİ</text>
          <text x="228" y="70" fill="#ff85c0" font-size="11.5" font-weight="bold">Kosinüs Teoremi:</text>
          <text x="228" y="88" fill="#ffffff" font-size="11.5">a² = b² + c² − 2bc·cos A</text>
          <text x="228" y="114" fill="#00f0ff" font-size="11.5" font-weight="bold">Sinüs Teoremi:</text>
          <text x="228" y="132" fill="#ffffff" font-size="11.5">a/sinA = b/sinB = c/sinC = 2R</text>
          <text x="228" y="158" fill="#00f5a0" font-size="11.5" font-weight="bold">Alan Formülü:</text>
          <text x="228" y="176" fill="#ffffff" font-size="11.5">Alan = (1/2) · b · c · sin A</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Kosinüs Teoremi",
          formula: "a² = b² + c² − 2bc · cos A\nb² = a² + c² − 2ac · cos B\nc² = a² + b² − 2ab · cos C\ncos A = (b² + c² − a²) / (2bc)",
          desc: "İki kenar ve aradaki açı biliniyorsa 3. kenarı bulmak için VEYA üç kenar biliniyorsa herhangi bir açının kosinüsünü bulmak için kullanılır.",
          example: "b=5, c=8, A=60° ⇒ a² = 25 + 64 − 2·5·8·(1/2) = 49 ⇒ a = 7."
        },
        {
          title: "2. Sinüs Teoremi ve Çevrel Çember",
          formula: "a / sin A = b / sin B = c / sin C = 2R",
          desc: "R, üçgenin çevrel çemberinin yarıçapıdır. İki açı ile bir kenar verildiğinde veya iki kenar ile karşılarındaki açılar arasında ilişki istendiğinde kullanılır.",
          example: "a = 6, A = 30° ⇒ 2R = 6 / (1/2) = 12 ⇒ R = 6."
        },
        {
          title: "3. Sinüslü Alan Formülü",
          formula: "Alan(ABC) = (1/2) · b · c · sin A\n          = (1/2) · a · c · sin B = (1/2) · a · b · sin C",
          desc: "İki kenar ve aralarındaki açının sinüsü bilindiğinde üçgenin alanını verir. Ortak açılı iki üçgenin alan oranı = kenar çarpımları oranıdır!",
          example: "Alan(ADE) / Alan(ABC) = (|AD|·|AE|) / (|AB|·|AC|) (A açısı ortaksa)."
        },
        {
          title: "4. Kirişler Dörtgeni ve Ortak Açı Taktiği",
          formula: "Kirişler dörtgeninde A + C = 180° ⇒\ncos C = −cos A   ve   sin C = sin A",
          desc: "Köşeleri çember üzerinde olan dörtgende karşılıklı açılar bütünlerdir. Ortak köşegene iki taraftan Kosinüs Teoremi uygulanır.",
          example: "Kelebek / kum saati üçgenlerde ters açılar eşit olduğundan her iki üçgende aynı cos α yazılır."
        }
      ],
      traps: [
        "Geniş açıda (örneğin 120°) cos 120° = −1/2 negatiftir; formüldeki −2bc·cos A eksi ile eksi çarpılıp (+) olur!",
        "Sinüs teoreminde a/sin A sonucu yarıçap R'ye değil, ÇAP olan 2R'ye eşittir."
      ],
      questions: [
        {
          story: "Bataklıkta iki kulenin uzaklığı 5 km ve 8 km, aradaki açı 60°.",
          q: "ABC üçgeninde b = 5 br, c = 8 br ve m(A) = 60° olduğuna göre a kenarı kaç birimdir?",
          options: ["6", "7", "√57", "√61", "9"],
          correct: 1,
          hint: "Kosinüs teoreminde cos 60° = 1/2 yaz.",
          solution: "a² = 5² + 8² − 2·5·8·cos 60° = 25 + 64 − 80·(1/2) = 89 − 40 = 49 ⇒ a = 7."
        },
        {
          story: "Üç gözetleme noktası 3, 5 ve 7 km kenarlı bir üçgen oluşturuyor.",
          q: "Kenar uzunlukları 3, 5 ve 7 birim olan bir üçgenin en büyük iç açısı kaç derecedir?",
          options: ["90°", "105°", "120°", "135°", "150°"],
          correct: 2,
          hint: "En büyük açı, en uzun kenar olan 7'nin karşısındaki açıdır.",
          solution: "7² = 3² + 5² − 2·3·5·cos A ⇒ 49 = 9 + 25 − 30·cos A ⇒ 15 = −30·cos A ⇒ cos A = −1/2 ⇒ A = 120°."
        },
        {
          story: "Helikopter iniş alanı ABC üçgeninin çevrel çemberi olarak belirlendi.",
          q: "ABC üçgeninde m(A) = 30° ve a = 9 birim olduğuna göre çevrel çemberin yarıçapı R kaç birimdir?",
          options: ["4,5", "6", "9", "12", "18"],
          correct: 2,
          hint: "a / sin A = 2R formülünü kullan. 2'ye bölmeyi unutma!",
          solution: "a / sin A = 2R ⇒ 9 / (1/2) = 2R ⇒ 18 = 2R ⇒ R = 9 birim."
        },
        {
          story: "Bataklıktaki üçgen güvenli bölgenin alanı hesaplanıyor.",
          q: "ABC üçgeninde |AB| = 8 br, |AC| = 6√2 br ve m(A) = 135° ise Alan(ABC) kaç birimkaredir?",
          options: ["12", "18", "24", "24√2", "36"],
          correct: 2,
          hint: "sin 135° = sin 45° = √2/2 değerini alan formülüne yerleştir.",
          solution: "Alan = (1/2) · 8 · 6√2 · sin 135° = 24√2 · (√2/2) = 24 birimkare."
        }
      ]
    },

    {
      id: "m6",
      number: 6,
      grade: 11,
      gradeLabel: "11. Sınıf • Trig-1",
      region: "Mount Kalaga Gözlemevi",
      mapPos: { x: 460, y: 110 },
      title: "Periyot, Grafikler ve Ters Trigonometrik Fonksiyonlar",
      shortDesc: "Esas periyot formülleri, dalga grafikleri ve arcsin, arccos, arctan, arccot bölgeleri.",
      story: "Jason: 'Mount Kalaga uydu istasyonu sinüs dalgalarıyla sinyal yayıyor. Periyodu ve ters fonksiyon açı aralığını çözmeden kapıyı açamayız!'",
      visualCaption: "Ters Trigonometrik Fonksiyonların Değer Bölgeleri (arcsin/arctan: Sağ Yarım, arccos/arccot: Üst Yarım)",
      visualSvg: `
        <svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="210" rx="14" fill="#100a20"/>
          <g transform="translate(0,5)">
            <circle cx="95" cy="95" r="55" fill="none" stroke="#5b4e80" stroke-width="1.5"/>
            <path d="M 95 40 A 55 55 0 0 1 95 150" fill="none" stroke="#ff2e93" stroke-width="5"/>
            <line x1="30" y1="95" x2="160" y2="95" stroke="#5b4e80"/>
            <line x1="95" y1="30" x2="95" y2="160" stroke="#5b4e80"/>
            <text x="48" y="178" fill="#ff85c0" font-size="11.5" font-weight="bold">arcsin, arctan</text>
            <text x="56" y="194" fill="#e6dff7" font-size="11">[−π/2, π/2] (I ve IV)</text>
          </g>
          <g transform="translate(155,5)">
            <circle cx="95" cy="95" r="55" fill="none" stroke="#5b4e80" stroke-width="1.5"/>
            <path d="M 40 95 A 55 55 0 0 1 150 95" fill="none" stroke="#00f0ff" stroke-width="5"/>
            <line x1="30" y1="95" x2="160" y2="95" stroke="#5b4e80"/>
            <line x1="95" y1="30" x2="95" y2="160" stroke="#5b4e80"/>
            <text x="46" y="178" fill="#00f0ff" font-size="11.5" font-weight="bold">arccos, arccot</text>
            <text x="64" y="194" fill="#e6dff7" font-size="11">[0, π] (I ve II)</text>
          </g>
          <rect x="315" y="25" width="95" height="150" rx="10" fill="#1a1133" stroke="#ffd166" stroke-opacity="0.45"/>
          <text x="324" y="48" fill="#ffd166" font-size="11" font-weight="bold">PERİYOT</text>
          <text x="324" y="72" fill="#fff" font-size="10.5">sinⁿ, cosⁿ:</text>
          <text x="324" y="88" fill="#ff85c0" font-size="10.5">n tek → 2π/|a|</text>
          <text x="324" y="104" fill="#00f0ff" font-size="10.5">n çift → π/|a|</text>
          <text x="324" y="130" fill="#fff" font-size="10.5">tanⁿ, cotⁿ:</text>
          <text x="324" y="148" fill="#00f5a0" font-size="10.5">daima → π/|a|</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Trigonometrik Fonksiyonların Esas Periyodu",
          formula: "f(x) = k + m·sinⁿ(ax + b) veya cosⁿ(ax + b):\n  n TEK ise T = 2π / |a|   |   n ÇİFT ise T = π / |a|\ng(x) = k + m·tanⁿ(ax + b) veya cotⁿ(ax + b):\n  n ne olursa olsun T = π / |a|",
          desc: "Toplama/çıkarma halindeki iki periyodik fonksiyonun ortak periyodu EKOK(T₁, T₂) ile bulunur. Dışarıdaki +k ve m katsayısı periyodu ETKİLEMEZ!",
          example: "f(x) = 7 − 2cos²(4x − 1) için n=2 (çift), a=4 ⇒ T = π/4."
        },
        {
          title: "2. Grafik Okuma ve Denklem Bulma",
          formula: "y = a + b·sin(cx + d) veya a + b·cos(cx + d)\nMax = a + |b|   |   Min = a − |b|\nOrta Eksen = a = (Max + Min)/2  |  Periyot T = 2π / |c|",
          desc: "Grafikten denklem bulurken önce x = 0 ve x = π/2 gibi kolay noktaları şıklarda yerine koymak en hızlı yoldur.",
          example: "Grafik [−1, 5] aralığında dalgalanıyorsa a = 2, |b| = 3 olur."
        },
        {
          title: "3. Ters Trigonometrik Fonksiyonların Tanım & Görüntü Kümeleri",
          formula: "arcsin : [−1, 1] → [−π/2, π/2]   (I. ve IV. bölge)\narccos : [−1, 1] → [0, π]         (I. ve II. bölge)\narctan : ℝ → (−π/2, π/2)          (I. ve IV. bölge)\narccot : ℝ → (0, π)               (I. ve II. bölge)",
          desc: "Her ters fonksiyon bir AÇI verir! Negatif girişlerde arcsin ve arctan negatif dar açı (−α), arccos ve arccot ise geniş açı (π − α) döndürür.",
          example: "arcsin(−1/2) = −π/6  |  arccos(−1/2) = 2π/3  |  arctan(−1) = −π/4."
        },
        {
          title: "4. Bileşke (arc) Soru Çözüm Taktiği",
          formula: "y = arcsin(u) ⇔ sin y = u  (y ∈ [−π/2, π/2])\nsin(arcsin u) = u   |   cos(arccos u) = u",
          desc: "İçerideki 'arc...' ifadesine α adını ver, normal trigonometrik eşitliğe çevir, dik üçgen çiz ve α'nın bölgesine göre işareti koy!",
          example: "sin(arccos(3/5)) → α = arccos(3/5) ⇒ cos α = 3/5 ⇒ sin α = 4/5."
        }
      ],
      traps: [
        "arccos(−1/2) değerini sakın −60° yazma! arccos sadece [0°, 180°] aralığında değer alır, cevap 120° (2π/3)'dir.",
        "f(x) = a + b·sin(cx+d) periyot hesabında mutlak değer |c| alınır; periyot asla negatif olamaz.",
        "arcsin(2x − 3) fonksiyonunun tanım kümesi sorulduğunda mutlaka −1 ≤ 2x − 3 ≤ 1 eşitsizliğini çöz!"
      ],
      questions: [
        {
          story: "Mount Kalaga radarı periyodik sinyal tarıyor.",
          q: "f(x) = 4 − 3sin²(5x − π/3) fonksiyonunun esas periyodu kaçtır?",
          options: ["2π/5", "π/5", "2π/3", "π/10", "5π"],
          correct: 1,
          hint: "sin² ifadesinde kuvvet n = 2 (ÇİFT). Formül: T = π / |a|.",
          solution: "Kuvvet n = 2 çift ve x'in katsayısı a = 5 olduğundan T = π / |5| = π/5."
        },
        {
          story: "İki farklı uydu dalgası aynı anda birleşiyor.",
          q: "f(x) = 3cos³(2x + 1) + 2tan(3x − 4) fonksiyonunun esas periyodu kaçtır?",
          options: ["π/6", "π/3", "π/2", "π", "2π"],
          correct: 3,
          hint: "Ayrı ayrı T₁ ve T₂ periyotlarını bulup EKOK'larını al.",
          solution: "cos³(2x+1) için n=3 (tek) ⇒ T₁ = 2π/2 = π. tan(3x−4) için T₂ = π/3. EKOK(π, π/3) = π."
        },
        {
          story: "Lucia negatif girişli bir ters kosinüs kilidiyle karşılaştı.",
          q: "tan(arccos(−3/5)) ifadesinin değeri kaçtır?",
          options: ["−4/3", "−3/4", "3/4", "4/3", "−4/5"],
          correct: 0,
          hint: "α = arccos(−3/5) de. arccos [0, π] aralığında olduğu için α II. bölgededir!",
          solution: "α = arccos(−3/5) ⇒ cos α = −3/5 ve α ∈ [0, π] (II. bölge). 3-4-5 üçgeninden |tan α| = 4/3, II. bölgede tanjant negatif olduğundan cevap −4/3."
        },
        {
          story: "Gözlemevi ana şifresi üç ters fonksiyonun toplamından oluşuyor.",
          q: "arcsin(1/2) + arccos(−√2/2) + arctan(−1) toplamı kaç radyandır?",
          options: ["π/3", "π/2", "2π/3", "5π/6", "π"],
          correct: 2,
          hint: "Her terimi kendi değer aralığında bul: arcsin(1/2)=π/6, arccos(−√2/2)=3π/4, arctan(−1)=−π/4.",
          solution: "π/6 + 3π/4 + (−π/4) = π/6 + 2π/4 = π/6 + π/2 = 4π/6 = 2π/3."
        }
      ]
    },

    // =========================================================
    // 12. SINIF — TRİGONOMETRİ-2 (GÖREV 7 - 9)
    // =========================================================
    {
      id: "m7",
      number: 7,
      grade: 12,
      gradeLabel: "12. Sınıf • Trig-2",
      region: "Vice City Downtown",
      mapPos: { x: 560, y: 185 },
      title: "Toplam ve Fark Formülleri",
      shortDesc: "sin(a±b), cos(a±b), tan(a±b), cot(a±b), 15°/75° açıları ve karede açı soruları.",
      story: "Lucia: '12. Sınıf seviyesine, yani büyük lige geçtik! Downtown gökdelenlerinin açıları tek başına bulunmuyor — iki özel açının toplamı ve farkını kullanacağız.'",
      visualCaption: "Geometride Toplam-Fark Taktiği: Dik üçgenlerdeki α ve β açılarından tan(α − β) veya tan(α + β)",
      visualSvg: `
        <svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="210" rx="14" fill="#100a20"/>
          <rect x="28" y="34" width="136" height="136" fill="rgba(0,240,255,0.08)" stroke="#00f0ff" stroke-width="2"/>
          <line x1="28" y1="170" x2="164" y2="34" stroke="#ffd166" stroke-width="2"/>
          <line x1="28" y1="170" x2="164" y2="102" stroke="#ff2e93" stroke-width="2.5"/>
          <text x="68" y="142" fill="#ff2e93" font-size="12" font-weight="bold">θ</text>
          <text x="85" y="162" fill="#00f5a0" font-size="11" font-weight="bold">β</text>
          <text x="170" y="72" fill="#fff" font-size="11">1</text>
          <text x="170" y="140" fill="#fff" font-size="11">1</text>
          <text x="90" y="186" fill="#fff" font-size="11">2  (α = θ+β = 45°)</text>
          <rect x="200" y="18" width="206" height="174" rx="10" fill="#1a1133" stroke="#ff2e93" stroke-opacity="0.5"/>
          <text x="210" y="40" fill="#ffd166" font-size="12" font-weight="bold">TOPLAM - FARK ŞİFRESİ</text>
          <text x="210" y="64" fill="#ff85c0" font-size="11">sin(a±b) = sin a cos b ± cos a sin b</text>
          <text x="210" y="88" fill="#00f0ff" font-size="11">cos(a±b) = cos a cos b ∓ sin a sin b</text>
          <text x="210" y="114" fill="#00f5a0" font-size="11">tan(a+b) = (tan a + tan b)/(1−tan a tan b)</text>
          <text x="210" y="138" fill="#ffd166" font-size="11">tan(a−b) = (tan a − tan b)/(1+tan a tan b)</text>
          <text x="210" y="166" fill="#e6dff7" font-size="10.5">Özel: 75°=45°+30° | 15°=45°−30°</text>
          <text x="210" y="182" fill="#e6dff7" font-size="10.5">a·sin x + b·cos x ∈ [−√(a²+b²), √(a²+b²)]</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Sinüs Toplam ve Fark Formülleri",
          formula: "sin(a + b) = sin a · cos b + cos a · sin b\nsin(a − b) = sin a · cos b − cos a · sin b",
          desc: "Hafıza kodu: Sinüs PAYLAŞIMCI (sin-cos karışır) ve İŞARETE SADIKTIR (+ ise +, − ise −).",
          example: "sin 75° = sin(45°+30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4."
        },
        {
          title: "2. Kosinüs Toplam ve Fark Formülleri",
          formula: "cos(a + b) = cos a · cos b − sin a · sin b\ncos(a − b) = cos a · cos b + sin a · sin b",
          desc: "Hafıza kodu: Kosinüs BENCİL (önce cos·cos sonra sin·sin) ve İŞARETTE TERSÇİDİR (+ ise −, − ise +).",
          example: "cos 15° = cos(45°−30°) = (√6 + √2)/4   |   sin 15° = (√6 − √2)/4."
        },
        {
          title: "3. Tanjant ve Kotanjant Toplam-Fark Formülleri",
          formula: "tan(a + b) = (tan a + tan b) / (1 − tan a · tan b)\ntan(a − b) = (tan a − tan b) / (1 + tan a · tan b)\ncot(a ± b) = 1 / tan(a ± b) = (cot a · cot b ∓ 1) / (cot b ± cot a)",
          desc: "Kotanjant formülünü ayrıca ezberlemek yerine tan(a±b) bulup ters çevirmek işlem hatasını sıfırlar! Ayrıca A+B = 45° ⇒ (1+tan A)(1+tan B) = 2.",
          example: "tan 75° = 2 + √3   |   tan 15° = 2 − √3."
        },
        {
          title: "4. Geometri Şekillerinde & a·sin x + b·cos x Taktiği",
          formula: "Şekildeki θ açısını dik üçgenlerdeki α, β açılarıyla θ = α ± β yaz.\nMax/Min(a·sin x + b·cos x) = ±√(a² + b²)",
          desc: "Birim kare veya dikdörtgen içindeki açıyı doğrudan dik üçgene düşüremiyorsan, iki dik üçgen açısının toplamı veya farkı olarak ifade edip tan(α ± β) uygula.",
          example: "a = 5, b = −12 için 5sin x − 12cos x en çok √(25+144) = 13 olur."
        }
      ],
      traps: [
        "cos(a + b) açılımında aradaki işaret EKSİ, cos(a − b) açılımında ARTI olur — en çok yapılan işaret hatası budur!",
        "İfadede '1' yerine tan 45° ve '√3' yerine tan 60° yazmak gizli toplam-fark sorularını saniyede çözer: (1 + tan x)/(1 − tan x) = tan(45° + x)."
      ],
      questions: [
        {
          story: "Downtown gökdeleninin asansör kodu kapalı bir sinüs farkı içeriyor.",
          q: "sin 52° · cos 22° − cos 52° · sin 22° ifadesinin değeri kaçtır?",
          options: ["1/2", "√2/2", "√3/2", "1", "−1/2"],
          correct: 0,
          hint: "sin a cos b − cos a sin b = sin(a − b) formülünü tersten uygula!",
          solution: "sin 52° cos 22° − cos 52° sin 22° = sin(52° − 22°) = sin 30° = 1/2."
        },
        {
          story: "Borsa kulesindeki lazer açısı tanjant toplamıyla açılıyor.",
          q: "(tan 40° + tan 20°) / (1 − tan 40° · tan 20°) ifadesinin değeri kaçtır?",
          options: ["√3/3", "1", "√3", "2", "1/2"],
          correct: 2,
          hint: "Bu ifade doğrudan tan(a + b) formülünün açılmış halidir.",
          solution: "İfade tan(40° + 20°) = tan 60° = √3 değerine eşittir."
        },
        {
          story: "Jason iki ayrı dik üçgenden gelen dar açıları topluyor.",
          q: "x ve y dar açılar, sin x = 3/5 ve cos y = 5/13 olduğuna göre cos(x + y) değeri kaçtır?",
          options: ["−16/65", "16/65", "56/65", "−33/65", "33/65"],
          correct: 0,
          hint: "3-4-5 ve 5-12-13 üçgenlerinden cos x = 4/5, sin y = 12/13 bul ve cos(x+y) = cos x cos y − sin x sin y yaz.",
          solution: "cos x = 4/5 ve sin y = 12/13. cos(x+y) = (4/5)(5/13) − (3/5)(12/13) = 20/65 − 36/65 = −16/65."
        },
        {
          story: "Kule jeneratörünün maksimum gücü aynı x açısına bağlı.",
          q: "f(x) = 5sin x − 12cos x + 4 fonksiyonunun alabileceği en büyük değer kaçtır?",
          options: ["13", "15", "17", "21", "9"],
          correct: 2,
          hint: "Açılar AYNI (ikisi de x)! a·sin x + b·cos x için max = √(a² + b²).",
          solution: "5sin x − 12cos x ifadesinin en büyük değeri √(5² + (−12)²) = √169 = 13'tür. +4 eklenince en büyük değer 13 + 4 = 17 olur."
        }
      ]
    },

    {
      id: "m8",
      number: 8,
      grade: 12,
      gradeLabel: "12. Sınıf • Trig-2",
      region: "Ambrosia Otobanı",
      mapPos: { x: 675, y: 115 },
      title: "Yarım Açı (İki Kat Açı) Formülleri",
      shortDesc: "sin 2x, cos 2x'in 3 hali, 1'i yok etme taktiği, tan 2x ve derece indirgeme.",
      story: "Jason: 'Ambrosia otobanında nitro basınca hız 2 katına çıkıyor! Açıyı ikiye katlamayı ve 1 ± cos 2x tuzaklarını yok etmeyi öğren!'",
      visualCaption: "cos 2x'in Üç Yüzü ve İkizkenar Üçgenle Yarım Açı (x → 2x) Kurma Tekniği",
      visualSvg: `
        <svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="210" rx="14" fill="#100a20"/>
          <polygon points="30,165 190,165 190,75" fill="rgba(255,209,102,0.12)" stroke="#00f0ff" stroke-width="2"/>
          <line x1="115" y1="165" x2="190" y2="75" stroke="#ff2e93" stroke-width="2.5"/>
          <rect x="178" y="153" width="12" height="12" fill="none" stroke="#ffd166" stroke-width="1.8"/>
          <text x="58" y="158" fill="#ffd166" font-size="12" font-weight="bold">x</text>
          <text x="128" y="158" fill="#ff2e93" font-size="12" font-weight="bold">2x</text>
          <text x="148" y="114" fill="#ff85c0" font-size="11">c</text>
          <text x="72" y="179" fill="#ff85c0" font-size="11">c (ikizkenar)</text>
          <rect x="210" y="18" width="196" height="174" rx="10" fill="#1a1133" stroke="#00f0ff" stroke-opacity="0.5"/>
          <text x="220" y="40" fill="#ffd166" font-size="12" font-weight="bold">YARIM AÇI FORMÜLLERİ</text>
          <text x="220" y="64" fill="#ff85c0" font-size="11.5">sin 2x = 2·sin x·cos x</text>
          <text x="220" y="88" fill="#00f0ff" font-size="11.5">cos 2x = cos²x − sin²x</text>
          <text x="220" y="106" fill="#00f0ff" font-size="11.5">       = 2cos²x − 1</text>
          <text x="220" y="124" fill="#00f0ff" font-size="11.5">       = 1 − 2sin²x</text>
          <text x="220" y="148" fill="#00f5a0" font-size="11.5">tan 2x = 2tan x / (1 − tan²x)</text>
          <text x="220" y="172" fill="#ffd166" font-size="11">1 ± sin 2x = (sin x ± cos x)²</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Sinüs İki Kat (Yarım) Açı Formülü",
          formula: "sin 2x = 2 · sin x · cos x\nsin x = 2 · sin(x/2) · cos(x/2)\nsin x · cos x = (1/2) · sin 2x",
          desc: "Aynı açının sinüsü ile kosinüsü çarpım halindeyse hemen 2 ile çarpıp bölerek sin 2x'e dönüştür!",
          example: "sin 15° · cos 15° = (1/2)·sin 30° = 1/4.  |  8·sin x·cos x·cos 2x = 2·sin 4x."
        },
        {
          title: "2. Kosinüs İki Kat Açısının 3 Altın Hali",
          formula: "cos 2x = cos²x − sin²x\ncos 2x = 2cos²x − 1   ⇒   1 + cos 2x = 2cos²x\ncos 2x = 1 − 2sin²x   ⇒   1 − cos 2x = 2sin²x",
          desc: "Süper Taktik ('1'i Yok Etme'): Kesirde cos 2x'in yanında +1 varsa 2cos²x − 1, yanında −1 (veya 1 − cos 2x) varsa 1 − 2sin²x seçerek 1 sayısını yok et!",
          example: "(1 + cos 2x) / (1 − cos 2x) = 2cos²x / 2sin²x = cot²x."
        },
        {
          title: "3. Tanjant ve Kotanjant Yarım Açı",
          formula: "tan 2x = (2 · tan x) / (1 − tan²x)\ncot 2x = (cot²x − 1) / (2 · cot x) = 1 / tan 2x",
          desc: "tan(x + x) formülünden doğrudan çıkar. Paydadaki işaretin EKSİ (−) olduğuna dikkat et.",
          example: "tan 22,5° = √2 − 1   (çünkü tan 45° = 1 = 2t/(1−t²) çözülür)."
        },
        {
          title: "4. Karekök ve Derece İndirgeme Özel Kalıpları",
          formula: "1 + sin 2x = (sin x + cos x)²\n1 − sin 2x = (sin x − cos x)²\nsin²x = (1 − cos 2x)/2   |   cos²x = (1 + cos 2x)/2",
          desc: "√(1 ± sin 2x) ifadelerinde 1 yerine sin²x + cos²x, sin 2x yerine 2sin x cos x yazarak tam kare elde et; kökten mutlak değerle çıkar!",
          example: "x ∈ (0, π/4) iken cos x > sin x olduğundan √(1 − sin 2x) = cos x − sin x."
        }
      ],
      traps: [
        "sin 2x'i sakın 2·sin x sanma! Katsayı 2'yi dışarı atarken mutlaka cos x çarpanı da gelir: 2·sin x·cos x.",
        "cos x = cos²(x/2) − sin²(x/2) şeklinde herhangi bir açıyı yarıya düşürebilirsin (sadece 2x için değil, 6x → 3x veya x → x/2 için de geçerlidir!)."
      ],
      questions: [
        {
          story: "Otoban hız göstergesi 15°'lik çift sinyal veriyor.",
          q: "sin 15° · cos 15° çarpımının değeri kaçtır?",
          options: ["1/8", "1/4", "√2/4", "1/2", "√3/4"],
          correct: 1,
          hint: "İfadeyi 2 ile çarpıp 2'ye bölerek sin 30° oluştur.",
          solution: "sin 15° · cos 15° = (1/2) · (2 sin 15° cos 15°) = (1/2) · sin 30° = (1/2) · (1/2) = 1/4."
        },
        {
          story: "Nitro basınç sensörü sin x değerini verdi, cos 2x istiyor.",
          q: "sin x = 1/3 olduğuna göre cos 2x değeri kaçtır?",
          options: ["5/9", "7/9", "8/9", "2/3", "1/9"],
          correct: 1,
          hint: "Sadece sin x bilindiği için cos 2x = 1 − 2sin²x formülünü seç!",
          solution: "cos 2x = 1 − 2sin²x = 1 − 2·(1/3)² = 1 − 2/9 = 7/9."
        },
        {
          story: "Polis barikatındaki kesirde '1'i yok etme taktiği gerekiyor.",
          q: "(1 − cos 2x) / sin 2x ifadesinin en sade hali aşağıdakilerden hangisidir?",
          options: ["cot x", "tan x", "2tan x", "sin x", "cos x"],
          correct: 1,
          hint: "Payda 1'i yok etmek için cos 2x = 1 − 2sin²x yaz; paydaya 2sin x cos x yaz.",
          solution: "Pay: 1 − (1 − 2sin²x) = 2sin²x. Payda: 2sin x cos x. Oran: 2sin²x / (2sin x cos x) = sin x / cos x = tan x."
        },
        {
          story: "Viraj açısı iki katına çıkıyor.",
          q: "tan x = 1/2 olduğuna göre tan 2x değeri kaçtır?",
          options: ["1", "4/3", "3/4", "4/5", "2/3"],
          correct: 1,
          hint: "tan 2x = 2tan x / (1 − tan²x) formülünde tan x = 1/2 yaz.",
          solution: "tan 2x = (2 · 1/2) / (1 − (1/2)²) = 1 / (1 − 1/4) = 1 / (3/4) = 4/3."
        }
      ]
    },

    {
      id: "m9",
      number: 9,
      grade: 12,
      gradeLabel: "12. Sınıf • Trig-2",
      region: "Leonida Merkez Bankası",
      mapPos: { x: 780, y: 215 },
      title: "Trigonometrik Denklemler (Büyük Final)",
      shortDesc: "sin/cos/tan/cot genel çözüm kümeleri, homojen ve lineer denklemler, kök sayısı.",
      story: "Lucia & Jason: 'Büyük final! Merkez Bankası kasası 4 ayrı denklem kilidiyle korunuyor. Eksik veya fazla kök bırakırsan kasa kilitlenir!'",
      visualCaption: "Birim Çemberde sin x = sin α (α ve π−α) ve cos x = cos α (α ve −α) Simetrik Kök Çiftleri",
      visualSvg: `
        <svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="210" rx="14" fill="#100a20"/>
          <circle cx="95" cy="105" r="64" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
          <line x1="20" y1="105" x2="170" y2="105" stroke="#5b4e80"/>
          <line x1="95" y1="30" x2="95" y2="180" stroke="#5b4e80"/>
          <line x1="95" y1="105" x2="148" y2="68" stroke="#ff2e93" stroke-width="2.5"/>
          <line x1="95" y1="105" x2="42" y2="68" stroke="#ff2e93" stroke-width="2.5"/>
          <line x1="95" y1="105" x2="148" y2="142" stroke="#00f0ff" stroke-width="2.5" stroke-dasharray="4 3"/>
          <circle cx="148" cy="68" r="4" fill="#ffd166"/>
          <circle cx="42" cy="68" r="4" fill="#ff2e93"/>
          <circle cx="148" cy="142" r="4" fill="#00f0ff"/>
          <text x="152" y="65" fill="#ffd166" font-size="11" font-weight="bold">α</text>
          <text x="15" y="65" fill="#ff85c0" font-size="11" font-weight="bold">π−α</text>
          <text x="152" y="150" fill="#00f0ff" font-size="11" font-weight="bold">−α</text>
          <rect x="194" y="16" width="214" height="178" rx="10" fill="#1a1133" stroke="#ffd166" stroke-opacity="0.5"/>
          <text x="204" y="38" fill="#ffd166" font-size="12" font-weight="bold">GENEL ÇÖZÜM KÜMELERİ (k∈ℤ)</text>
          <text x="204" y="62" fill="#ff85c0" font-size="11">sin x = sin α ⇒ x=α+2kπ | x=π−α+2kπ</text>
          <text x="204" y="86" fill="#00f0ff" font-size="11">cos x = cos α ⇒ x=α+2kπ | x=−α+2kπ</text>
          <text x="204" y="110" fill="#00f5a0" font-size="11">tan x = tan α ⇒ x = α + kπ</text>
          <text x="204" y="132" fill="#00f5a0" font-size="11">cot x = cot α ⇒ x = α + kπ</text>
          <text x="204" y="158" fill="#ffffff" font-size="10.5">Homojen: a·sin x + b·cos x = 0 ⇒ tan x = −b/a</text>
          <text x="204" y="178" fill="#ffd166" font-size="10.5">Lineer: a·sin x + b·cos x = c (c² ≤ a²+b²)</text>
        </svg>
      `,
      rules: [
        {
          title: "1. Sinüs ve Kosinüs Denklemleri",
          formula: "sin f(x) = sin α ⇒ f(x) = α + 2kπ  VEYA  f(x) = (π − α) + 2kπ\ncos f(x) = cos α ⇒ f(x) = α + 2kπ  VEYA  f(x) = −α + 2kπ  (k ∈ ℤ)",
          desc: "Çözüm şartı: Sağ taraftaki sayı mutlaka [−1, 1] aralığında olmalıdır! f(x) = 2x gibi katsayılı ise 2kπ'yi de 2'ye bölmeyi (kπ yapmayı) unutma!",
          example: "sin 2x = sin 30° ⇒ 2x = 30°+360°k ⇒ x = 15°+180°k veya 2x = 150°+360°k ⇒ x = 75°+180°k."
        },
        {
          title: "2. Tanjant ve Kotanjant Denklemleri",
          formula: "tan f(x) = tan α ⇒ f(x) = α + kπ   (k ∈ ℤ)\ncot f(x) = cot α ⇒ f(x) = α + kπ   (k ∈ ℤ)",
          desc: "Periyotları π (180°) olduğu için tek bir genel çözüm ailesi yeterlidir (+kπ eklenir).",
          example: "tan x = −1 = tan(−45°) ⇒ x = −45° + 180°k ⇒ [0, 2π)'de 135° ve 315°."
        },
        {
          title: "3. Özel Değerlerin Hızlı Çözümleri",
          formula: "sin x = 0 ⇒ x = kπ       |  cos x = 0 ⇒ x = π/2 + kπ\nsin x = 1 ⇒ x = π/2+2kπ  |  sin x = −1 ⇒ x = −π/2+2kπ\ncos x = 1 ⇒ x = 2kπ      |  cos x = −1 ⇒ x = π + 2kπ",
          desc: "Eksen üzerindeki özel değerlerde (0, 1, −1) çift aile yazmaya gerek kalmadan birim çemberden doğrudan kök okunur.",
          example: "sin x = cos x ⇒ tan x = 1 ⇒ x = π/4 + kπ."
        },
        {
          title: "4. Homojen, Lineer ve İkinci Dereceden Denklemler",
          formula: "Homojen: a·sin x + b·cos x = 0 ⇒ tan x = −b/a\nLineer: a·sin x + b·cos x = c  (Çözüm şartı: c² ≤ a² + b²)\n  Çözüm: Her iki tarafı a'ya böl, b/a = tan θ yazıp sin(x+θ) kur!\n2. Derece: cos 2x veya sin²x+cos²x=1 ile tek fonksiyona indirge.",
          desc: "Çarpanlara ayırma yaparken sadeleştirdiğin terimi (örn: sin x = 0) KÖK KAYBI yaşamamak için mutlaka sıfıra eşitle! Paydayı sıfır yapan kökleri ise ele.",
          example: "sin x − √3·cos x = 1 ⇒ (1/2)sin x − (√3/2)cos x = 1/2 ⇒ sin(x − 60°) = 1/2."
        }
      ],
      traps: [
        "Denklemde her iki tarafı sin x veya cos x'e sadeleştirirsen kök kaybedersin! Her zaman tüm terimleri bir tarafa toplayıp ORTAK PARANTEZE al.",
        "Aralık sınırlarına dikkat et: [0, 2π] kapalı aralığında 0 ve 2π ikisi de dahildir; [0, 2π) yarı açık aralığında 2π HARİÇTİR!",
        "Denklemde tan x varsa cos x = 0 yapan kökleri; cot x varsa sin x = 0 yapan kökleri çözüm kümesinden çıkar!"
      ],
      questions: [
        {
          story: "Merkez Bankası ilk kasa kilidi sinüs köklerinin toplamını istiyor.",
          q: "2sin x − √3 = 0 denkleminin [0, 2π] aralığındaki kökler toplamı kaç radyandır?",
          options: ["π/2", "2π/3", "π", "4π/3", "2π"],
          correct: 2,
          hint: "sin x = √3/2 eşitliğini sağlayan I. ve II. bölge açılarını bul.",
          solution: "sin x = √3/2 ⇒ x₁ = π/3 ve x₂ = π − π/3 = 2π/3. Kökler toplamı: π/3 + 2π/3 = π."
        },
        {
          story: "İkinci kasa kilidi [0, π] aralığındaki kök sayısını soruyor.",
          q: "cos 2x = 1/2 denkleminin [0, π] aralığında kaç farklı kökü vardır?",
          options: ["1", "2", "3", "4", "0"],
          correct: 1,
          hint: "2x = 60° + 360°k ve 2x = −60° + 360°k yazıp her iki tarafı 2'ye böl!",
          solution: "1. aile: x = 30° + 180°k (k=0 ⇒ 30°). 2. aile: x = −30° + 180°k (k=1 ⇒ 150°). [0°, 180°] aralığında toplam 2 kök vardır."
        },
        {
          story: "Üçüncü kasa kilidi homojen denklem şifresi içeriyor.",
          q: "sin x − √3 · cos x = 0 denkleminin [0, 2π) aralığındaki kökleri hangileridir?",
          options: ["π/6 ve 7π/6", "π/3 ve 4π/3", "π/3 ve 2π/3", "2π/3 ve 5π/3", "π/4 ve 5π/4"],
          correct: 1,
          hint: "sin x = √3·cos x ⇒ her iki tarafı cos x'e bölerek tan x = √3 elde et.",
          solution: "tan x = √3 = tan(π/3) ⇒ x = π/3 + kπ. k=0 için π/3 (60°), k=1 için 4π/3 (240°)."
        },
        {
          story: "SON KASA! Yarım açı + ikinci dereceden denklem bir arada.",
          q: "cos 2x − 3cos x + 2 = 0 denkleminin [0, 2π) aralığında kaç farklı kökü vardır?",
          options: ["1", "2", "3", "4", "5"],
          correct: 2,
          hint: "cos 2x yerine 2cos²x − 1 yazıp çarpanlara ayır. [0, 2π) aralığında 2π'nin dahil OLMADIĞINA dikkat et!",
          solution: "2cos²x − 1 − 3cos x + 2 = 0 ⇒ 2cos²x − 3cos x + 1 = 0 ⇒ (2cos x − 1)(cos x − 1) = 0. cos x = 1/2 ⇒ π/3 ve 5π/3. cos x = 1 ⇒ 0 (2π hariç!). Toplam 3 farklı kök."
        }
      ]
    }
  ]
};