/* FGA Corso Adriano — curated editorial guide. Local public data, no tracking. */
const LANGS=['it','en','fr','es','de'];
const tr=(it,en,fr,es,de)=>({it,en,fr,es,de});
const LOCAL={
 ui:{
  guest:tr("Guida ospiti","Guest guide","Guide des hôtes","Guía de huéspedes","Gäste-Guide"),
  brand:tr("F.G.A. House Solutions","F.G.A. House Solutions","F.G.A. House Solutions","F.G.A. House Solutions","F.G.A. House Solutions"),
  lang:tr("Lingua","Language","Langue","Idioma","Sprache"),
  back:tr("Torna alla guida dell'appartamento","Back to the apartment guide","Retour au guide de l'appartement","Volver a la guía del apartamento","Zurück zum Apartment-Guide"),
  territory:tr("Il territorio","Explore the area","Découvrir la région","Descubre la zona","Die Region entdecken"),
  title:tr("Modena, da vivere.","Experience Modena.","Modène, à vivre.","Módena, para vivirla.","Modena erleben."),
  subtitle:tr("Passeggiate nel centro storico, musei e sapori autentici. Una selezione dei nostri indirizzi e delle esperienze da non perdere.","Historic streets, museums and authentic local flavours. A selection of our favourite places and experiences.","Ruelles historiques, musées et saveurs authentiques. Une sélection de nos adresses et d’expériences à ne pas manquer.","Calles históricas, museos y sabores auténticos. Una selección de nuestros lugares y experiencias imprescindibles.","Historische Gassen, Museen und echte lokale Spezialitäten. Eine Auswahl unserer Lieblingsadressen und Erlebnisse."),
  see:tr("Cosa fare e vedere","Things to see & do","À voir et à faire","Qué ver y hacer","Sehen & erleben"),
  eat:tr("A tavola, a Modena","Dining in Modena","À table à Modène","Comer en Módena","In Modena genießen"),
  eatdesc:tr("Dalle trattorie della tradizione alla cucina contemporanea. Per cena è sempre consigliato prenotare.","From traditional trattorias to contemporary dining. Booking ahead for dinner is recommended.","Des trattorias traditionnelles à la cuisine contemporaine. Il est conseillé de réserver pour le dîner.","De las trattorias tradicionales a la cocina contemporánea. Se recomienda reservar para cenar.","Von traditionellen Trattorien bis zur modernen Küche. Eine Reservierung zum Abendessen ist empfehlenswert."),
  drinks:tr("Una pausa in centro","A break in the city","Une pause en ville","Una pausa en el centro","Eine Pause in der Altstadt"),
  route:tr("Indicazioni","Directions","Itinéraire","Cómo llegar","Wegbeschreibung"),
  info:tr("Scopri di più","Learn more","En savoir plus","Más información","Mehr erfahren"),
  website:tr("Sito","Website","Site","Web","Website"),
  map:tr("Mappa","Map","Carte","Mapa","Karte"),
  city:tr("Centro storico","Historic centre","Centre historique","Centro histórico","Altstadt"),
  culture:tr("Arte e cultura","Art & culture","Art et culture","Arte y cultura","Kunst & Kultur"),
  motor:tr("Motor Valley","Motor Valley","Motor Valley","Motor Valley","Motor Valley"),
  outside:tr("Fuori città","Outside the city","Hors de la ville","Fuera de la ciudad","Außerhalb der Stadt"),
  taste:tr("Sapori locali","Local flavours","Saveurs locales","Sabores locales","Lokale Spezialitäten"),
  check:tr("Verifica sempre orari, disponibilità e biglietti sui siti ufficiali prima della visita.","Always check opening hours, availability and tickets on official websites before visiting.","Vérifiez les horaires, disponibilités et billets sur les sites officiels avant la visite.","Consulta los horarios, la disponibilidad y las entradas en las webs oficiales antes de visitar.","Bitte prüfe Öffnungszeiten, Verfügbarkeit und Tickets vor dem Besuch auf den offiziellen Websites."),
  moretitle:tr("C'è ancora molto da scoprire.","There’s more to discover.","Il reste tant à découvrir.","Queda mucho por descubrir.","Es gibt noch viel zu entdecken."),
  more:tr("Per eventi, itinerari aggiornati e altre idee, consulta il portale turistico ufficiale Visit Modena.","For events, up-to-date itineraries and more ideas, visit Modena’s official tourism portal.","Pour les événements, les itinéraires et d’autres idées, consultez le portail touristique officiel Visit Modena.","Para eventos, itinerarios actualizados y más ideas, consulta el portal turístico oficial Visit Modena.","Aktuelle Veranstaltungen, Routen und weitere Ideen findest du im offiziellen Tourismusportal Visit Modena."),
  visit:tr("Visita Visit Modena","Visit Modena tourism portal","Portail Visit Modena","Portal Visit Modena","Zum Portal Visit Modena"),
  pdf:tr("Guida PDF completa","Full PDF guide","Guide PDF complet","Guía PDF completa","Vollständiger PDF-Guide"),
  motorTitle:tr("La terra dei motori.","The land of motors.","La terre des moteurs.","La tierra del motor.","Das Land der Motoren."),
  motorText:tr("Cinque musei, un itinerario su misura e la possibilità di organizzare il trasporto privato.","Five museums, a tailored itinerary and the option of arranging private transport.","Cinq musées, un itinéraire sur mesure et la possibilité d’organiser un transport privé.","Cinco museos, un itinerario a medida y la posibilidad de organizar transporte privado.","Fünf Museen, eine individuelle Route und die Möglichkeit, einen privaten Transfer zu organisieren."),
  motorCta:tr("Organizza il tuo tour","Plan your tour","Organisez votre circuit","Organiza tu recorrido","Plane deine Tour"),
  illustrative:tr("Immagine evocativa","Illustrative image","Image d’illustration","Imagen ilustrativa","Symbolbild"),
  traditions:tr("Tradizione emiliana","Emilian tradition","Tradition émilienne","Tradición emiliana","Emilianische Tradition"),
  contemporary:tr("Cucina contemporanea","Contemporary cuisine","Cuisine contemporaine","Cocina contemporánea","Zeitgenössische Küche"),
  fine:tr("Alta cucina","Fine dining","Haute cuisine","Alta cocina","Gehobene Küche"),
  refined:tr("Tradizione e raffinatezza","Tradition and refinement","Tradition et raffinement","Tradición y refinamiento","Tradition und Raffinesse"),
  pizza:tr("Trattoria e pizzeria","Trattoria and pizzeria","Trattoria et pizzeria","Trattoria y pizzería","Trattoria und Pizzeria"),
  tea:tr("Sala da tè","Tea room","Salon de thé","Salón de té","Teestube"),
  aperitivo:tr("Caffè e aperitivo","Café and aperitivo","Café et apéritif","Café y aperitivo","Café und Aperitivo")
 },
 things:[
 {name:tr("Duomo, Ghirlandina e Piazza Grande","Cathedral, Ghirlandina & Piazza Grande","Cathédrale, Ghirlandina et Piazza Grande","Catedral, Ghirlandina y Piazza Grande","Dom, Ghirlandina und Piazza Grande"), cat:"city",address:"Piazza Grande, Modena",url:"https://www.visitmodena.it/it/scopri-modena/itinerari-e-percorsi/modena-in-un-giorno/1deg-tappa-il-sito-unesco/il-sito-unesco",desc:tr("Il complesso romanico Patrimonio UNESCO: la cattedrale, la torre simbolo di Modena e la piazza storica. La prima tappa per conoscere la città.","The UNESCO-listed Romanesque ensemble: the cathedral, the iconic tower and historic square. The perfect first stop.","L’ensemble roman classé à l’UNESCO : la cathédrale, la tour emblématique et la place historique. Une première visite incontournable.","El conjunto románico Patrimonio de la UNESCO: catedral, torre emblemática y plaza histórica. Una primera parada imprescindible.","Das romanische UNESCO-Welterbe mit Dom, Wahrzeichen-Turm und historischem Platz. Ein idealer erster Halt.")},
 {name:"Mercato Albinelli",cat:"taste",address:"Via Luigi Albinelli 13, Modena",url:"https://mercatoalbinelli.it/",desc:tr("Lo storico mercato coperto: banchi di prodotti freschi, specialità modenesi e un’atmosfera autentica.","A historic covered market with fresh produce, Modenese specialities and a lively local atmosphere.","Le marché couvert historique : produits frais, spécialités de Modène et ambiance authentique.","El mercado cubierto histórico: productos frescos, especialidades modenenses y ambiente local.","Die historische Markthalle mit frischen Produkten, Spezialitäten aus Modena und authentischer Atmosphäre.")},
 {name:"Galleria Estense",cat:"culture",address:"Largo Porta Sant’Agostino 337, Modena",url:"https://gallerie-estensi.beniculturali.it/musei/galleria-estense/",desc:tr("La grande collezione d’arte legata alla dinastia degli Este, tra dipinti, sculture e opere preziose.","A remarkable art collection connected to the Este dynasty, with paintings, sculptures and precious works.","La grande collection d’art liée à la dynastie d’Este : peintures, sculptures et œuvres précieuses.","La gran colección de arte vinculada a la dinastía de Este, con pinturas, esculturas y obras valiosas.","Die bedeutende Kunstsammlung der Este-Dynastie mit Gemälden, Skulpturen und kostbaren Werken.")},
 {name:"Museo della Figurina",cat:"culture",address:"Corso Canalgrande 103, Modena",url:"https://www.agomodena.it/museo-della-figurina",desc:tr("Un museo originale dedicato alla storia delle figurine e della grafica, interessante anche per le famiglie.","An unusual museum exploring collectible cards and graphic design, also great for families.","Un musée original consacré aux images à collectionner et au graphisme, idéal aussi en famille.","Un museo original dedicado a los cromos y al diseño gráfico, interesante también para familias.","Ein ungewöhnliches Museum zur Geschichte von Sammelbildern und Grafik, auch für Familien interessant.")},
 {name:"Museo Enzo Ferrari",cat:"motor",address:"Via Paolo Ferrari 85, Modena",url:"https://www.ferrari.com/it-IT/museums/enzo-ferrari-modena",desc:tr("La casa natale di Enzo Ferrari e uno spazio espositivo dedicato alle automobili e alla storia del marchio.","Enzo Ferrari’s birthplace and an exhibition space devoted to cars and the history of the marque.","La maison natale d’Enzo Ferrari et un espace d’exposition consacré aux voitures et à l’histoire de la marque.","La casa natal de Enzo Ferrari y un espacio de exposición dedicado a los automóviles y la historia de la marca.","Enzo Ferraris Geburtshaus und eine Ausstellung rund um Autos und die Geschichte der Marke.")},
 {name:"Acetaia Villa San Donnino",cat:"taste",address:"Via Medicine 25/1, San Donnino (Modena)",url:"https://www.villasandonnino.it/",desc:tr("Una visita in acetaia per scoprire botti, tradizione e lavorazione dell’Aceto Balsamico Tradizionale di Modena.","Visit a vinegar house to discover the barrels, traditions and production of Modena’s traditional balsamic vinegar.","Visitez une vinaigrerie pour découvrir les fûts et la fabrication du vinaigre balsamique traditionnel de Modène.","Visita una acetaia para conocer las barricas, la tradición y la elaboración del vinagre balsámico tradicional de Módena.","Besuche eine Acetaia und entdecke Fässer, Tradition und Herstellung des traditionellen Balsamessigs aus Modena.")},
 {name:"Museo Ferrari · Maranello",cat:"motor",address:"Via Alfredo Dino Ferrari 43, Maranello (MO)",url:"https://www.ferrari.com/it-IT/museums/ferrari-maranello",desc:tr("Una tappa nel mito Ferrari, tra auto da strada, Formula 1 e storia delle competizioni.","Discover the Ferrari legend through road cars, Formula 1 and racing history.","Une étape dans la légende Ferrari : voitures de route, Formule 1 et histoire des compétitions.","Descubre el mito Ferrari a través de coches de carretera, Fórmula 1 e historia de la competición.","Ein Besuch in der Ferrari-Legende: Straßenwagen, Formel 1 und Motorsportgeschichte.")},
 {name:"Castelvetro di Modena",cat:"outside",address:"Piazza Roma, Castelvetro di Modena (MO)",url:"https://www.visitmodena.it/it/scopri-modena/scopri-il-territorio/castelvetro",desc:tr("Un borgo tra vigneti e colline, perfetto per una passeggiata e una vista sulla campagna modenese.","A hilltop village amid vineyards, perfect for a stroll and views over the Modena countryside.","Un village au milieu des vignes et des collines, parfait pour une promenade avec vue sur la campagne.","Un pueblo entre viñedos y colinas, ideal para pasear y disfrutar del paisaje modenense.","Ein Dorf zwischen Weinbergen und Hügeln, ideal für einen Spaziergang mit Blick auf die Landschaft.")}
 ],
 dining:[
 {name:"Zelmira",cat:"refined",address:"Piazzetta San Giacomo 17, Modena",url:"https://www.ristorantezelmira.com/index.htm"},
 {name:"Stallo del Pomodoro",cat:"traditions",address:"Largo Hannover 63, Modena",url:"https://stallodelpomodoro.it/"},
 {name:"Il Fantino",cat:"traditions",address:"Via Donzi 7, Modena",url:"https://sites.google.com/view/trattoriailfantino/contatti"},
 {name:"Vecchia Pirri",cat:"pizza",address:"Via Francesco Prampolini 8, Modena",url:"https://vecchiapirri.it/"},
 {name:"Osteria Cucina Estense",cat:"traditions",address:"Via Sant’Agostino 7, Modena",url:"https://www.osteriacucinaestense.it/"},
 {name:"Osteria Francescana",cat:"fine",address:"Via Stella 22, Modena",url:"https://osteriafrancescana.it/"},
 {name:"Franceschetta58",cat:"contemporary",address:"Via Vignolese 58, Modena",url:"https://franceschetta.it/"}
 ],
 pauses:[
 {name:"Il Piacere del Tè",cat:"tea",address:"Corso Adriano 11/B, Modena",url:"https://www.ilpiaceredelte.it/"},
 {name:"La Bicicletta",cat:"aperitivo",address:"Via Sant’Eufemia 26, Modena",url:"https://santeufemia30.com/la-bicicletta/"}
 ]
};
