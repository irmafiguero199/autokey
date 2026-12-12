/* ============================================================
   AUTOKEY — data.js
   Vehicle database + customer reviews.
   ----------------------------------------------------------
   ⚠️ REVIEWS: intentionally EMPTY until you have real customer
   feedback. Add a real review only after a customer actually
   said it — publishing invented testimonials is misleading.
   Format: { name, location, text_en, text_ar }
   The reviews section hides itself automatically while empty.
   ============================================================ */
window.AK_DATA = {
  vehicles: {
    "Renault": ["Clio","Symbol","Logan","Duster","Megane","Kangoo","Fluence","Talisman"],
    "Dacia": ["Logan","Sandero","Duster","Lodgy","Dokker","Spring"],
    "Peugeot": ["208","301","308","2008","3008","5008","Partner","Expert"],
    "Citroën": ["C3","C4","C-Elysée","Berlingo","Jumper","C5 Aircross"],
    "Volkswagen": ["Golf","Polo","Passat","Tiguan","Touareg","Caddy","Transporter"],
    "Mercedes-Benz": ["Class A","Class C","Class E","Class S","GLA","GLC","GLE","Sprinter","Vito"],
    "BMW": ["Series 1","Series 3","Series 5","Series 7","X1","X3","X5"],
    "Audi": ["A1","A3","A4","A6","A8","Q2","Q3","Q5","Q7"],
    "Seat": ["Ibiza","Leon","Arona","Ateca","Alhambra"],
    "Skoda": ["Fabia","Octavia","Superb","Kodiaq","Karoq"],
    "Opel": ["Corsa","Astra","Insignia","Crossland","Grandland","Vivaro"],
    "Fiat": ["Punto","Tipo","500","Doblo","Ducato","Panda"],
    "Ford": ["Fiesta","Focus","Mondeo","EcoSport","Kuga","Ranger","Transit"],
    "Toyota": ["Corolla","Camry","Yaris","RAV4","Hilux","Land Cruiser","C-HR"],
    "Hyundai": ["i10","i20","Accent","Elantra","Tucson","Santa Fe","Creta"],
    "Kia": ["Picanto","Rio","Cerato","Sportage","Sorento","Seltos"],
    "Nissan": ["Micra","Sunny","Sentra","Qashqai","X-Trail","Patrol","Navara"],
    "Honda": ["Civic","Accord","CR-V","HR-V","Jazz"],
    "Mitsubishi": ["Lancer","Pajero","Outlander","ASX","L200"],
    "Mazda": ["2","3","6","CX-3","CX-5","CX-9"],
    "Suzuki": ["Swift","Dzire","Vitara","S-Cross","Jimny","Ertiga"],
    "Jeep": ["Renegade","Compass","Cherokee","Wrangler","Grand Cherokee"],
    "Land Rover": ["Defender","Discovery","Discovery Sport","Range Rover Evoque","Range Rover Sport"],
    "Volvo": ["S60","S90","XC40","XC60","XC90"],
    "Porsche": ["911","Cayman","Panamera","Macan","Cayenne"],
    "Alfa Romeo": ["Giulietta","Giulia","Stelvio"],
    "MG": ["MG3","MG ZS","MG HS","MG RX5"],
    "Chery": ["Tiggo 2","Tiggo 4","Tiggo 7","Tiggo 8","Arrizo 5"],
    "DFM": ["AX4","AX7","Fengon 580"],
    "Geely": ["GX3","Emgrand","Coolray","Atlas"],
    "Isuzu": ["D-Max","MU-X"],
    "SsangYong": ["Tivoli","Korando","Rexton"]
  },
  yearMin: 2000,
  yearMax: 2026,
  /* ---- Real reviews only. Empty = section hidden. ----
     Example of a real entry:
     {
       name: "Youssef B.", location: "Salé",
       text_en: "Came to my house and programmed a new key in 40 minutes.",
       text_ar: "جا للمنزل وبرمج لي مفتاح جديد في 40 دقيقة."
     }
  */
  reviews: []
};
