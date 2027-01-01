// Additional course terms, with original Dutch recall prompts. Parent specifies the
// bone for a surface landmark; a missing mesh or anchor uses the text prompt.
export const extraRows = `
@3
Extremitas acromialis|Afgeplat lateraal uiteinde van het sleutelbeen.|Clavicula
Extremitas sternalis|Dik mediaal uiteinde van het sleutelbeen.|Clavicula
Tuberculum conoideum|Uitsteeksel onder laterale clavicula voor de conoidband.|Clavicula
Angulus inferior (scapula)|Onderste hoek van het schouderblad.|Scapula
Angulus superior (scapula)|Bovenste mediale hoek van het schouderblad.|Scapula
Angulus lateralis (scapula)|Verdikte laterale hoek waar de gewrichtskom ligt.|Scapula
Margo medialis (scapula)|Rand van het schouderblad dicht bij de wervelkolom.|Scapula
Margo lateralis (scapula)|Rand van het schouderblad richting oksel.|Scapula
Margo superior (scapula)|Bovenrand van het schouderblad.|Scapula
Fossa subscapularis|Grote groeve aan de ribzijde van de scapula.|Scapula
Fossa infraspinata|Dorsale groeve onder de schouderbladspina.|Scapula
Fossa supraspinata|Dorsale groeve boven de schouderbladspina.|Scapula
Spina scapulae|Dorsale benige kam die doorloopt in het schouderdak.|Scapula
Acromion|Lateraal schouderdak boven het caput humeri.|Scapula
Processus coracoideus|Haakvormig uitsteeksel vóór de schouderkom.|Scapula
Cavitas glenoidalis|Ondiepe gewrichtskom voor de humeruskop.|Scapula
Facies articularis clavicularis|Gewrichtsvlak op het acromion voor de clavicula.|Scapula
Tuberculum supraglenoidale|Knobbeltje boven de schouderkom voor de lange bicepskop.|Scapula
Tuberculum infraglenoidale|Knobbeltje onder de schouderkom voor de lange tricepskop.|Scapula
Caput humeri|Proximale bol van het bovenarmbot.|Humerus
Collum anatomicum|Hals direct rondom het gewrichtsoppervlak van de humerus.|Humerus
Collum chirurgicum|Versmalde overgang onder beide humerustuberkels.|Humerus
Corpus humeri|Schacht van het bovenarmbeen.|Humerus
Condylus humeri|Distale articulerende verbreding van de humerus.|Humerus
Tuberculum minus|Kleine ventrale knobbel voor de subscapularis.|Humerus
Tuberculum majus|Grote laterale knobbel voor drie cuffspieren.|Humerus
Sulcus intertubercularis|Groeve voor de lange bicepspees.|Humerus
Tuberositas deltoidea|Ruwe aanhechting van de deltaspier op de humerusschacht.|Humerus
Capitulum humeri|Rond lateraal gewrichtsvlak voor radiuskop.|Humerus
Trochlea humeri|Katrolvormig gewrichtsvlak voor de ulna.|Humerus
Epicondylus medialis (humerus)|Mediale knobbel boven het ellebooggewricht, origo flexoren.|Humerus
Epicondylus lateralis (humerus)|Laterale knobbel boven ellebooggewricht, origo extensoren.|Humerus
Fossa olecrani|Dorsale uitholling voor de ulna bij extensie.|Humerus
Caput radii|Proximale schijfvormige radiuskop.|Radius
Collum radii|Nauwe hals direct onder de radiuskop.|Radius
Tuberositas radii|Ruwe aanhechting van de bicepspees.|Radius
Margo interosseus (radius)|Scherpe radiusrand voor het tussenbeenvlies.|Radius
Processus styloideus radii|Spits distaal uitsteeksel aan de duimzijde.|Radius
Tuberculum dorsale radii|Dorsale radiusknobbel waar de lange duimstrekpees omheen loopt.|Radius
Facies articularis carpalis|Distaal radiusgewrichtsvlak voor de handwortel.|Radius
Olecranon|Proximale ulna-uitsteeksel dat de elleboogpunt vormt.|Ulna
Incisura trochlearis|Halvemaanvormige uitsparing voor de humeruskatrol.|Ulna
Incisura radialis|Laterale uitsparing van de ulna voor de radiuskop.|Ulna
Processus coronoideus (ulna)|Ventrale punt van de trochleaire uitsparing.|Ulna
Tuberositas ulnae|Ruwe zone onder de processus coronoideus voor brachialis.|Ulna
Margo interosseus (ulna)|Scherpe ulnarand voor het tussenbeenvlies.|Ulna
Caput ulnae|Distaal ronde uiteinde van de ulna.|Ulna
Processus styloideus ulnae|Spits distaal ulna-uitsteeksel.|Ulna
Os triquetrum|Driehoekig bot in de proximale ulnaire carpale rij.
Os capitatum|Grootste handwortelbot centraal in de distale rij.
Os trapezoideum|Distaal handwortelbot onder de wijsvinger.
Metacarpus|Vijf middenhandsbeenderen tussen handwortel en vingers.
Phalanx proximalis (manus)|Vingerkootje direct voorbij het MCP.
Phalanx media (manus)|Middelste vingerkootje, afwezig bij de duim.
Phalanx distalis (manus)|Eindkootje dat de nagel draagt.
Articulatio sternoclavicularis|Gewricht tussen manubrium sterni en clavicula.
Articulatio acromioclavicularis|Gewricht tussen het acromion en het laterale sleutelbeen.
Articulatio humeri|Kogelgewricht tussen humeruskop en cavitas glenoidalis.
Articulatio scapulothoracica|Functionele glijverbinding van scapula over thoraxwand.
Ligamentum costoclaviculare|Verbindt eerste rib met clavicula.
Ligamentum sternoclaviculare anterius|Versterkt het SC-gewricht ventraal.
Discus articularis (SC)|Kraakbeenschijf die het SC-gewricht verdeelt.
Ligamentum coracoacromiale|Band tussen coracoïd en acromion vormt schouderdak.
Ligamentum acromioclaviculare|Band die het AC-kapsel verstevigt.
Ligamentum trapezoideum|Laterale component van de coracoclaviculaire band.
Ligamentum conoideum|Mediale component van de coracoclaviculaire band.
Ligamentum coracoclaviculare|Verbinding coracoïd met clavicula, voorkomt verticale scheiding.
Labrum glenoidale|Vezelkraakbeenrand die de schouderkom verdiept.
Ligamentum glenohumerale superius|Bovenste ventrale kapselversterking van de schouder.
Ligamentum glenohumerale medium|Middelste ventrale kapselversterking van de schouder.
Ligamentum glenohumerale inferius|Onderste kapselband, belangrijk bij abductie.
Ligamentum coracohumerale|Band van coracoïd naar humerus die het bovenkapsel versterkt.
Articulatio cubiti|Samengesteld gewricht van humerus, radius en ulna.
Articulatio humeroulnaris|Scharnier tussen trochlea en incisura trochlearis.
Articulatio humeroradialis|Verbinding capitulum met radiuskop.
Articulatio radioulnaris proximalis|Draaigewricht bij radiuskop.
Articulatio radioulnaris distalis|Draaigewricht tussen distale radius en ulna.
Ligamentum collaterale ulnare|Mediale elleboogband tegen valgusstress.
Ligamentum collaterale radiale|Laterale elleboogband tegen varusstress.
Ligamentum anulare radii|Ringband houdt radiuskop tegen ulna.
Ligamentum radioulnare palmare|Ventrale band van het distale radioulnaire gewricht.
Ligamentum radioulnare dorsale|Dorsale band van het distale radioulnaire gewricht.
Membrana interossea antebrachii|Vezelig vlies tussen radius en ulna.
Articulatio radiocarpalis|Proximaal polsgewricht tussen radius en carpale rij.
Retinaculum flexorum (manus)|Vezelig dak van de carpale tunnel.
Canalis carpi|Tunnel voor medianus en negen buigpezen.
Articulatio carpometacarpalis pollicis|Zadelgewricht aan basis duim voor oppositie.
Articulatio metacarpophalangealis|Gewricht tussen middenhandsbeen en proximale falanx.
Articulatio interphalangealis proximalis|Gewricht tussen proximale en middelste vingerfalanx.
Articulatio interphalangealis distalis|Gewricht tussen middelste en distale vingerfalanx.
Ligamentum radiocarpale palmare|Ventrale versterking tussen radius en carpale botten.
Ligamentum radiocarpale dorsale|Dorsale versterking tussen radius en handwortel.
Ligamentum collaterale carpi radiale|Laterale polsband van radius richting scaphoideum.
Ligamentum collaterale carpi ulnare|Mediale polsband van ulna naar handwortel.
Ligamentum collaterale digiti|Laterale of mediale band van een vingergewricht.
Lamina palmaris|Ventrale vezelkraakbenige plaat die hyperextensie van vingergewricht remt.
Retinaculum extensorum (manus)|Peesband aan dorsale pols voor extensorpezen.
@4
Musculus trapezius|Trekt scapula op, terug of omlaag afhankelijk van het vezeldeel.
Musculus sternocleidomastoideus|Kantelt het hoofd ipsilateraal en draait contralateraal.
Musculus omohyoideus|Van scapula naar tongbeen, trekt tongbeen omlaag.
Musculus serratus anterior|Fixeert scapula tegen thorax en protraheert.
Musculus subclavius|Kleine spier van eerste rib naar clavicula.
Musculus pectoralis minor|Van ribben 3–5 naar processus coracoideus.
Musculus levator scapulae|Heft de mediale bovenhoek van scapula.
Musculus rhomboideus minor|Bovenste ruitvormige spier die scapula naar mediaal trekt.
Musculus rhomboideus major|Grote ruitvormige spier onder minor.
Musculus deltoideus|Omhult schouder en abduceert bovenarm.
Pars clavicularis musculi deltoidei|Voorste deltaspiervezels voor anteversie.
Pars spinalis scapularis musculi deltoidei|Achterste deltaspiervezels voor retroversie.
Musculus latissimus dorsi|Brede rugspier voor retroversie, adductie, endorotatie.
Musculus teres major|Loopt van onderste scapula naar humerus, endorotator.
Musculus pectoralis major|Grote borstspier voor adductie en endorotatie.
Musculus biceps brachii|Tweekoppige elleboogbuiger en krachtige supinator.
Caput longum musculi bicipitis brachii|Bicepskop met pees vanaf tuberculum supraglenoidale.
Caput breve musculi bicipitis brachii|Bicepskop vanaf processus coracoideus.
Musculus triceps brachii|Driekoppige bovenarmstrekker naar olecranon.
Caput longum musculi tricipitis brachii|Tricepskop die ook schouder overspant.
Caput mediale musculi tricipitis brachii|Diepe mediale kop van de elleboogstrekker.
Caput laterale musculi tricipitis brachii|Laterale oppervlakkige kop van de elleboogstrekker.
Musculus brachioradialis|Buigt elleboog vooral bij neutrale onderarmstand.
Musculus pronator teres|Oppervlakkige pronator vanaf mediale epicondyl.
Musculus flexor digitorum superficialis|Buigt PIP II–V via gespleten pezen.
Musculus flexor carpi radialis|Palmaire polsflexie en radiale deviatie.
Musculus flexor carpi ulnaris|Palmaire polsflexie en ulnaire deviatie via n. ulnaris.
Musculus palmaris longus|Spant palmaire aponeurose.
Musculus flexor digitorum profundus|Buigt distale vingerkootjes II–V.
Musculus flexor pollicis longus|Buigt eindkootje van de duim.
Musculus pronator quadratus|Vierkante diepe pronator tussen distale ulna en radius.
Musculus extensor carpi radialis longus|Radiale polsstrekker met insertie op metacarpaal II.
Musculus extensor carpi radialis brevis|Radiale polsstrekker met insertie op metacarpaal III.
Musculus extensor digitorum|Gemeenschappelijke strekker van vingers II–V.
Musculus extensor digiti minimi|Afzonderlijke strekker van de pink.
Musculus extensor carpi ulnaris|Strekt pols en trekt ulnair.
Musculus supinator|Diepe spier die radius rond ulna draait.
Musculus abductor pollicis longus|Abduceert duim vanuit onderarm, eerste peeskoker.
Musculus extensor pollicis brevis|Strekt MCP van duim, eerste peeskoker.
Musculus extensor pollicis longus|Strekt IP van duim.
Musculus extensor indicis|Afzonderlijke strekker van wijsvinger.
Musculus abductor pollicis brevis|Brengt duim uit de handpalm.
Musculus adductor pollicis|Trekt duim naar wijsvinger, n. ulnaris.
Musculus flexor pollicis brevis|Buigt duim bij MCP.
Musculus opponens pollicis|Draait eerste middenhandsbeen voor oppositie.
Musculus abductor digiti minimi (manus)|Brengt pink van de overige vingers af.
Musculus flexor digiti minimi brevis (manus)|Buigt pink bij MCP.
Musculus opponens digiti minimi (manus)|Draait vijfde middenhandsbeen naar duim.
Musculi lumbricales (manus)|Buigen MCP en strekken IP, afkomstig uit diepe flexorpezen.
Musculi interossei dorsales (manus)|Vier handspieren voor spreiden rond vinger III.
Musculi interossei palmares|Drie handspieren voor sluiten naar vinger III.
Aponeurosis palmaris|Vezelige plaat die de handpalm beschermt.
@5
Neuron|Cel die elektrische en chemische signalen doorgeeft.
Dendriet|Uitloper die signalen naar het soma ontvangt.
Axon|Uitloper die actiepotentialen van het cellichaam weg geleidt.
Soma|Cellichaam van het neuron.
Synaps|Plaats waar een neuron een signaal doorgeeft aan een volgende cel.
Myeline|Isolerende laag rond axonen voor snellere geleiding.
Knoop van Ranvier|Onderbreking van myeline waar het actiepotentiaal wordt vernieuwd.
Schwanncel|Vormt myeline in het perifere zenuwstelsel.
Oligodendrocyt|Vormt centraal myeline rond meerdere axonsegmenten.
Astrocyt|Ondersteunende gliacel in het CZS.
Microglia|Immuuncellen binnen het CZS.
Ependymcel|Bekleedt de ventrikels en het centrale kanaal.
Endoneurium|Bindweefsel rondom één perifere zenuwvezel.
Perineurium|Bindweefselschede rondom een zenuwfascikel.
Epineurium|Buitenste bindweefsel rond een perifere zenuw.
Medulla spinalis|Ruggenmerg in het wervelkanaal.
Cauda equina|Bundel afdalende zenuwwortels onder het ruggenmerguiteinde.
Conus medullaris|Taps uiteinde van het ruggenmerg.
Canalis centralis|Klein liquorhoudend kanaal in het ruggenmerg.
Fissura mediana anterior|Diepe groef midden op de voorzijde van het ruggenmerg.
Substantia grisea|Bevat vooral cellichamen en synapsen, vlindervormig in ruggenmerg.
Substantia alba|Bevat vooral axonbanen rondom ruggenmerggrijze stof.
Cornu anterius|Ventrale grijze hoorn met somatische motorneuronen.
Cornu posterius|Dorsale grijze hoorn voor sensibele verwerking.
Cornu laterale|Laterale grijze hoorn met autonome neuronen, vooral T1–L2.
Ganglion spinale|Bevat cellichamen van pseudo-unipolaire sensibele neuronen.
Radix posterior nervi spinalis|Gevoelswortel die naar het ruggenmerg voert.
Radix anterior nervi spinalis|Motorische wortel die het ruggenmerg verlaat.
Fila radicularia radicis anterioris|Kleine wortelvezels die de voorwortel vormen.
Fila radicularia radicis posterioris|Kleine wortelvezels die de achterwortel vormen.
Nervus spinalis|Gemengde zenuw na vereniging van voor- en achterwortel.
Ramus dorsalis|Gemengde tak die diepe rugspieren en rughuid verzorgt.
Ramus ventralis|Gemengde tak die ventrolaterale romp en ledematen verzorgt.
Ramus communicans albus|Voert gemyeliniseerde preganglionaire sympathische vezels naar grensstreng.
Ramus communicans griseus|Voert postganglionaire sympathische vezels terug naar spinale zenuw.
Truncus sympathicus|Paravertebrale keten van sympathische ganglia.
Dermatoom|Huidgebied dat overwegend bij één ruggenmergsegment hoort.
Myotoom|Spieren of bewegingen die overwegend bij één segment horen.
Spierspoel|Receptor die spierlengte en rek registreert.
@6
Musculus iliocostalis|Meest laterale kolom van de erector spinae.
Musculus longissimus|Middelste longitudinale kolom van de erector spinae.
Musculus spinalis|Mediale kolom dicht bij de processus spinosi.
Musculus splenius capitis|Dorsale nekspier voor extensie en ipsilaterale rotatie.
Musculus splenius cervicis|Dorsale spier tussen thoracale en cervicale wervels.
Musculi intertransversarii|Kleine spieren tussen dwarsuitsteeksels.
Musculi levatores costarum|Kleine spieren die ribben kunnen heffen.
Musculi interspinales|Kleine spieren tussen doornuitsteeksels.
Musculi rotatores|Diepe transversospinale spieren over één of twee segmenten.
Musculus multifidus|Diepe rugspier die meerdere wervelsegmenten overspant.
Musculus semispinalis|Transversospinale spier die over meerdere segmenten loopt.
Musculus rectus capitis posterior major|Van axis naar occiput, extensie en ipsilaterale rotatie.
Musculus rectus capitis posterior minor|Van achterste atlasboog naar occiput.
Musculus obliquus inferior capitis|Verbindt axisdoorn met atlasdwarsuitsteeksel.
Musculus obliquus superior capitis|Van atlasdwarsuitsteeksel naar achterhoofdsbeen.
Musculus longus capitis|Diepe prevertebrale buiger van het hoofd.
Musculus longus colli|Diepe prevertebrale buiger van de nek.
Musculus rectus capitis anterior|Kleine ventrale spier tussen atlas en occiput.
Musculus rectus capitis lateralis|Kleine zijdelingse spier tussen atlas en occiput.
Musculus serratus posterior superior|Dunne bovenste secundaire rugspier naar ribben.
Musculus serratus posterior inferior|Dunne onderste secundaire rugspier naar lage ribben.
Fascia thoracolumbalis|Uitgebreide bindweefselplaat rondom diepe rugspieren.
Musculus pyramidalis|Kleine driehoekige spier die linea alba spant.
Musculus quadratus lumborum|Van bekkenkam naar twaalfde rib, lateroflexie romp.
Musculus psoas major|Lumbale spier naar trochanter minor, heupflexie.
Musculus iliacus|Vult fossa iliaca en helpt de heup buigen.
Vagina musculi recti abdominis|Peesbladige schede om rechte buikspier.
Linea arcuata|Ondergrens van achterste rectusschede.
Musculus scalenus anterior|Ventrale laterale nekspier naar rib I.
Musculus scalenus medius|Middelste laterale nekspier naar rib I.
Musculus scalenus posterior|Achterste laterale nekspier naar rib II.
Musculi intercostales interni|Binnenste tussenribspieren, interossale deel helpt expiratie.
Musculi subcostales|Diepe thoraxwandspieren die meer dan één ribruimte overspannen.
Musculus transversus thoracis|Spier aan binnenzijde van sternum en ribkraakbeen.
Hiatus aorticus|Opening achter het middenrif voor aorta.
Hiatus oesophageus|Opening in middenrif voor slokdarm.
Foramen venae cavae|Opening in centrum tendineum voor onderste holle ader.
Centrum tendineum|Centrale peesplaat van het diafragma.
Musculus levator ani|Belangrijkste spiergroep van de bekkenbodem.
Musculus puborectalis|Vormt lus rond anorectale overgang.
Musculus pubococcygeus|Bekkenbodemspier vanaf het pubis naar achter.
Musculus iliococcygeus|Lateraal deel van levator ani.
Musculus coccygeus|Achterste spier van het bekkenbodemdiafragma.
Musculus transversus perinei profundus|Diepe dwarse perineale spier.
Musculus transversus perinei superficialis|Oppervlakkige dwarse perineale spier.
Musculus sphincter urethrae externus|Dwarsgestreepte uitwendige sluitspier van urethra.
Musculus sphincter ani externus|Dwarsgestreepte uitwendige anale sluitspier.
Musculus bulbospongiosus|Perineale spier rond bulbus van zwellichaam.
Musculus ischiocavernosus|Perineale spier over de crus van het corpus cavernosum.
Aorta descendens|Dalende grote slagader door thorax en abdomen.
Truncus brachiocephalicus|Eerste grote tak van de aortaboog.
Arteria subclavia|Slagader onder de clavicula naar arm en thorax.
Arteria thoracica interna|Daalt naast sternum aan binnenzijde borstwand.
Truncus costocervicalis|Tak subclavia naar diepe hals en bovenste ribruimten.
Arteria intercostalis suprema|Geeft de eerste twee achterste intercostale arteriën.
Arteriae intercostales posteriores|Arteriën vanaf aorta naar achterste ribruimten.
Arteriae intercostales anteriores|Arteriën vanaf thoracica interna of musculophrenica naar voorste ribruimten.
Arteria epigastrica superior|Eindtak thoracica interna naar bovenste rectusschede.
Arteria epigastrica inferior|Tak iliaca externa naar onderste rectusschede.
Arteria musculophrenica|Eindtak thoracica interna langs ribboog.
Arteria thoracica superior|Kleine axillaire tak naar bovenste borstwand.
Arteria thoracoacromialis|Axillaire tak naar borst en schouderregio.
Arteria thoracica lateralis|Axillaire tak langs laterale borstwand.
Vena cava superior|Grote vene naar rechter atrium vanuit bovenlichaam.
Vena cava inferior|Grote vene naar rechter atrium vanuit onderlichaam.
Vena azygos|Rechtszijdige vene die achterste thoraxwand naar VCS draineert.
Vena thoracica interna|Vene langs sternum aan binnenzijde.
Vena epigastrica superior|Vene van de bovenste buikwand.
Vena musculophrenica|Vene langs ribboog.
Nodi lymphatici axillares|Lymfeklieren in oksel.
Nodi lymphatici cervicales|Lymfeklieren in hals.
Nodi lymphatici parasternales|Lymfeklieren naast sternum.
Nodi lymphatici inguinales|Lymfeklieren in lies.
Nervi intercostales|Ventrale thoracale zenuwtakken in ribruimten.
@7
Plexus brachialis|Zenuwvlecht van C5–T1 naar arm.
Truncus superior|Vereniging van C5 en C6 in armplexus.
Truncus medius|Voortzetting van C7 in armplexus.
Truncus inferior|Vereniging C8 en T1 in armplexus.
Divisiones anteriores|Voorste splitsingen van de trunci.
Divisiones posteriores|Achterste splitsingen van de trunci.
Fasciculus lateralis|Koord lateraal van a. axillaris, geeft musculocutaneus.
Fasciculus medialis|Koord mediaal van a. axillaris, geeft ulnaris.
Fasciculus posterior|Koord achter a. axillaris, geeft radialis en axillaris.
Nervus dorsalis scapulae|Innerveert rhomboidei en levator scapulae.
Nervus suprascapularis|Innerveert supra- en infraspinatus.
Nervus thoracicus longus|Innerveert serratus anterior.
Nervus subclavius|Innerveert kleine spier onder clavicula.
Nervus thoracodorsalis|Innerveert latissimus dorsi.
Nervus pectoralis medialis|Levert takken naar beide pectorale spieren.
Nervus pectoralis lateralis|Levert vooral takken naar pectoralis major.
Nervus subscapularis superior|Zijtak posterior koord naar subscapularis.
Nervus subscapularis inferior|Zijtak posterior koord naar subscapularis en teres major.
Ramus profundus nervi radialis|Motorische diepe eindtak radialis naar extensoren.
Ramus superficialis nervi radialis|Sensibele oppervlakkige eindtak radialis.
Arteria subclavia|Grote slagader die overgaat in axillaris bij eerste rib.
Arteria axillaris|Hoofdslagader door oksel.
Arteria brachialis|Hoofdslagader langs mediale bovenarm.
Arteria radialis|Slagader aan duimzijde van onderarm.
Arteria ulnaris|Slagader aan pinkzijde van onderarm.
Arcus palmaris superficialis|Oppervlakkige arteriële handpalmboog, vooral ulnair.
Arcus palmaris profundus|Diepe arteriële handpalmboog, vooral radiaal.
Vena subclavia|Voortzetting van axillaire vene onder clavicula.
Vena axillaris|Grote vene in oksel.
Venae brachiales|Diepe begeleidende venen langs brachialis.
Venae radiales|Diepe begeleidende venen langs radiale arterie.
Venae ulnares|Diepe begeleidende venen langs ulnaire arterie.
Vena cephalica|Oppervlakkige laterale armvene die door deltopectorale groeve loopt.
Vena basilica|Oppervlakkige mediale armvene die naar diepe vene overgaat.
@8
Os ilium|Bovenste brede component van het heupbeen.
Os ischii|Achter-onderste component van het heupbeen.
Os pubis|Voorste component van het heupbeen.
Crista iliaca|Bovenste rand van ilium.|Os coxae
Foramen obturatum|Grote opening tussen pubis en ischium.|Os coxae
Acetabulum|Heupkom voor femurkop.|Os coxae
Incisura ischiadica major|Grote dorsale inkeping boven spina ischiadica.|Os coxae
Incisura ischiadica minor|Kleine dorsale inkeping onder spina ischiadica.|Os coxae
Pecten ossis pubis|Kam aan bovenrand van pubis.|Os coxae
Facies glutea|Laterale aanhechtingsvlakte van ilium.|Os coxae
Fossa iliaca|Grote mediale uitholling van ilium.|Os coxae
Spina iliaca anterior superior|Voorste bovenste bekkenpunt, origo sartorius.|Os coxae
Spina iliaca anterior inferior|Voorste onderste bekkenpunt, origo rectus femoris.|Os coxae
Spina iliaca posterior superior|Achterste bovenste bekkenpunt.|Os coxae
Spina iliaca posterior inferior|Achterste onderste bekkenpunt.|Os coxae
Spina ischiadica|Spits tussen grote en kleine ischiadische inkeping.|Os coxae
Tuber ischiadicum|Zitbeenknobbel voor oorsprong hamstrings.|Os coxae
Tuberculum pubicum|Knobbel van pubis voor liesband.|Os coxae
Facies auricularis ossis ilii|Oorvormig gewrichtsvlak naar sacrum.|Os coxae
Facies symphysialis|Mediaal gewrichtsvlak naar tegenoverliggend pubis.|Os coxae
Linea terminalis|Benige grens tussen groot en klein bekken.
Os sacrum|Vergroeide sacrale wervels tussen beide heupbeenderen.
Caput femoris|Bol van femur die in acetabulum past.|Os femoris
Collum femoris|Hals tussen femurkop en schacht.|Os femoris
Corpus femoris|Schacht van het dijbeen.|Os femoris
Linea aspera|Ruwe dorsale kam op femurschacht.|Os femoris
Trochanter major|Groot lateraal uitsteeksel voor bilspieren.|Os femoris
Trochanter minor|Klein posteromediaal uitsteeksel voor iliopsoas.|Os femoris
Linea intertrochanterica|Ventrale lijn tussen beide trochanters.|Os femoris
Crista intertrochanterica|Dorsale kam tussen beide trochanters.|Os femoris
Epicondylus medialis (femur)|Mediale knobbel boven condylus van dijbeen.|Os femoris
Epicondylus lateralis (femur)|Laterale knobbel boven condylus van dijbeen.|Os femoris
Condylus medialis (femur)|Mediale distale gewrichtsknobbel van dijbeen.|Os femoris
Condylus lateralis (femur)|Laterale distale gewrichtsknobbel van dijbeen.|Os femoris
Facies patellaris|Ventrale groeve tussen femurcondylen voor knieschijf.|Os femoris
Caput fibulae|Proximale kop van kuitbeen.|Fibula
Collum fibulae|Hals waar n. fibularis communis omheen loopt.|Fibula
Corpus fibulae|Schacht van kuitbeen.|Fibula
Malleolus lateralis|Buitenste enkelknobbel.|Fibula
Malleolus medialis|Binnenste enkelknobbel.|Tibia
Condylus medialis (tibia)|Mediale proximale gewrichtsknobbel van scheenbeen.|Tibia
Condylus lateralis (tibia)|Laterale proximale gewrichtsknobbel van scheenbeen.|Tibia
Tuberositas tibiae|Ventrale knobbel voor aanhechting patellaband.|Tibia
Eminentia intercondylaris|Verdikking tussen beide tibiale gewrichtsvlakken.|Tibia
Tuber calcanei|Achterste knobbel van hielbeen.|Calcaneus
Os cuneiforme mediale|Mediaal wiggenbeen voor eerste metatarsaal.
Os cuneiforme intermedium|Middelste wiggenbeen voor tweede metatarsaal.
Os cuneiforme laterale|Lateraal wiggenbeen voor derde metatarsaal.
Metatarsus|Vijf middenvoetsbeenderen tussen tarsus en tenen.
Phalanx proximalis (pedis)|Teenkootje direct voorbij MTP.
Phalanx media (pedis)|Middelste teenkootje, afwezig bij hallux.
Phalanx distalis (pedis)|Eindkootje van de teen.
Symphysis pubica|Vezelkraakbeenverbinding tussen beide pubisbeenderen.
Articulatio sacroiliaca|Gewricht tussen sacrum en ilium.
Ligamentum inguinale|Band van SIAS naar tuberculum pubicum.
Membrana obturatoria|Vlies dat het foramen obturatum grotendeels afsluit.
Ligamentum sacrospinale|Verbindt sacrum met spina ischiadica.
Ligamentum sacrotuberale|Verbindt sacrum met tuber ischiadicum.
Ligamentum iliolumbale|Band tussen lumbale dwarsuitsteeksels en ilium.
Ligamentum longitudinale anterius|Loopt voorzijde langs de wervellichamen.
Articulatio coxae|Kogelgewricht tussen acetabulum en femurkop.
Ligamentum iliofemorale|Krachtige voorste heupband remt hyperextensie.
Ligamentum pubofemorale|Voor-onderste heupband remt extreme abductie.
Ligamentum ischiofemorale|Achterste kapselband van heup.
Ligamentum capitis femoris|Band van fovea femoriskop naar acetabulaire inkeping.
Articulatio genus|Samengesteld kniegewricht.
Articulatio femorotibialis|Gewricht van femurcondylen met tibia.
Articulatio femoropatellaris|Glijgewricht knieschijf tegen femur.
Articulatio tibiofibularis|Proximaal gewricht tussen tibia en fibula.
Syndesmosis tibiofibularis|Vezelige verbinding bij distale tibia en fibula.
Membrana interossea cruris|Vlies tussen tibia en fibula.
Ligamentum patellae|Vervolg quadricepspees naar tuberositas tibiae.
Ligamentum collaterale fibulare|Laterale knieband naar fibulakop.
Ligamentum collaterale tibiale|Mediale knieband, verbonden met mediale meniscus.
Meniscus medialis|C-vormige mediale kraakbeenschijf in knie.
Meniscus lateralis|Meer cirkelvormige laterale kraakbeenschijf in knie.
Ligamentum cruciatum anterius|Remt voorwaartse translatie tibia.
Ligamentum cruciatum posterius|Remt achterwaartse translatie tibia.
Articulatio talocruralis|Bovenste spronggewricht voor dorsaal- en plantairflexie.
Articulatio subtalaris|Achterste verbinding talus en calcaneus.
Articulatio talocalcaneonavicularis|Voorste deel onderste spronggewricht.
Articulatio metatarsophalangealis|Gewricht tussen metatarsaal en proximale teenfalanx.
Ligamentum talofibulare anterius|Laterale enkelband tussen fibula en talus aan voorzijde.
Ligamentum talofibulare posterius|Laterale enkelband tussen fibula en talus aan achterzijde.
Ligamentum calcaneofibulare|Laterale enkelband tussen fibula en calcaneus.
Ligamentum deltoideum|Sterke mediale waaierband van enkel.
Ligamentum tibiofibulare anterius|Voorste band die distale syndesmose versterkt.
Ligamentum tibiofibulare posterius|Achterste band die distale syndesmose versterkt.
Ligamentum calcaneonaviculare plantare|Ondersteunt taluskop en mediale voetboog.
Ligamentum plantare longum|Lange plantaire band van calcaneus naar voorvoet.
Ligamentum plantare breve|Korte plantaire verbinding tussen calcaneus en cuboideum.
Articulatio talotarsalis|Functionele naam voor onderste spronggewricht.
@9
Musculus iliacus|Spier vanuit fossa iliaca naar trochanter minor.
Musculus gluteus maximus|Grote bilspier, strekt en exoroteert heup.
Musculus gluteus minimus|Diepe kleine bilspier, abduceert en stabiliseert bekken.
Musculus tensor fasciae latae|Spant tractus iliotibialis, flexie en abductie heup.
Musculus obturatorius internus|Diepe heuprotator met pees door foramen ischiadicum minus.
Musculus obturatorius externus|Diepe exorotator vanuit buitenzijde membrana obturatoria.
Musculus gemellus superior|Kleine exorotator boven obturatorinternuspees.
Musculus gemellus inferior|Kleine exorotator onder obturatorinternuspees.
Musculus quadratus femoris|Vierkante diepe exorotator achter heup.
Musculus adductor brevis|Korte adductor diep van longus.
Musculus adductor magnus|Grote mediale dijspier met adductor- en hamstringdeel.
Musculus pectineus|Korte spier bij lies voor heupflexie en adductie.
Musculus rectus femoris|Quadricepsdeel dat heup buigt en knie strekt.
Musculus vastus lateralis|Grote laterale knie-extensor.
Musculus vastus medialis|Mediale knie-extensor met vezels bij patella.
Musculus vastus intermedius|Diepe knie-extensor onder rectus femoris.
Musculus biceps femoris|Laterale hamstring naar fibulakop.
Musculus semitendinosus|Hamstring met lange distale pees in pes anserinus.
Musculus semimembranosus|Diepere mediale hamstring met brede proximale pees.
Pes anserinus|Gezamenlijke aanhechtingszone van sartorius, gracilis en semitendinosus.
Musculus extensor hallucis longus|Strekt hallux vanuit voorste onderbeenloge.
Musculus extensor digitorum longus (pedis)|Strekt tenen II–V vanuit voorste onderbeenloge.
Musculus fibularis tertius|Helpt dorsiflexie en eversie aan voorzijde onderbeen.
Musculus fibularis longus|Evertor met pees onder voetzool naar straal I.
Musculus fibularis brevis|Evertor naar basis vijfde metatarsaal.
Musculus gastrocnemius|Tweekoppige oppervlakkige kuitspier, overspant knie en enkel.
Musculus plantaris|Kleine kuitspier met lange slanke pees.
Tendo calcaneus|Achillespees van triceps surae naar hielbeen.
Musculus popliteus|Ontgrendelt de gestrekte knie.
Musculus tibialis posterior|Inverteert en ondersteunt mediale voetboog.
Musculus flexor digitorum longus (pedis)|Buigt tenen II–V vanuit diepe achterloge.
Musculus flexor hallucis longus|Buigt distale hallux en ondersteunt afzet.
Retinaculum flexorum (pedis)|Dak van tarsale tunnel achter mediale malleolus.
Musculus extensor digitorum brevis|Korte strekker van tenen II–IV op voetrug.
Musculus extensor hallucis brevis|Korte strekker van hallux op voetrug.
Musculus abductor hallucis|Mediale voetzoolspier die hallux abduceert.
Musculus flexor hallucis brevis|Buigt MTP van hallux via sesambeentjes.
Musculus adductor hallucis|Trekt hallux naar tweede teen.
Musculus abductor digiti minimi (pedis)|Laterale voetzoolspier, abduceert teen V.
Musculus flexor digiti minimi brevis (pedis)|Buigt MTP van kleine teen.
Musculus opponens digiti minimi (pedis)|Variabele kleine spier van vijfde voetstraal.
Musculus flexor digitorum brevis|Oppervlakkige voetzoolspier, buigt PIP II–V.
Musculus quadratus plantae|Corrigeert trekrichting lange teenbuiger.
Musculi lumbricales (pedis)|Buigen MTP en strekken IP van tenen.
Musculi interossei plantares|Drie plantaire spieren die tenen adduceren.
Musculi interossei dorsales (pedis)|Vier dorsale spieren die tenen abduceren.
@10
Plexus lumbalis|Zenuwvlecht in psoas, hoofdzakelijk L1–L4.
Truncus lumbosacralis|Bundel L4–L5 op weg naar sacrale plexus.
Plexus sacralis|Zenuwvlecht aan voorzijde piriformis richting bil en been.
Nervus iliohypogastricus|Lumbale zenuw naar buikwand en suprapubische huid.
Nervus ilioinguinalis|Lumbale zenuw door lieskanaal naar huid lies.
Nervus genitofemoralis|Zenuw over voorzijde psoas, splitst in genitale en femorale tak.
Nervus cutaneus femoris lateralis|Sensibele zenuw laterale dij, bij SIAS.
Nervus gluteus inferior|Naar gluteus maximus door infrapiriforme opening.
Nervus cutaneus femoris posterior|Sensibele zenuw naar achterzijde dij.
Nervus pudendus|Zenuw naar perineum, draait rond spina ischiadica.
Nervus plantaris medialis|Mediale plantaire eindtak van tibialis.
Nervus plantaris lateralis|Laterale plantaire eindtak van tibialis.
Plexus coccygeus|Kleine zenuwvlecht bij stuitbeen.
Foramen ischiadicum majus|Grote opening gevormd door incisura en bekkenbanden.
Foramen ischiadicum minus|Kleine opening onder sacrospinale band.
Foramen suprapiriforme|Ruimte boven piriformis voor bovenste gluteale bundel.
Foramen infrapiriforme|Ruimte onder piriformis voor onder andere ischiadicus.
Arteria iliaca communis|Grote arterie die splitst in interne en externe iliaca.
Arteria iliaca interna|Slagader naar bekkenorganen en bil.
Arteria iliaca externa|Wordt femoralis onder liesband.
Arteria femoralis|Hoofdslagader van de dij.
Arteria profunda femoris|Diepe slagader die vooral dijspieren verzorgt.
Arteria poplitea|Voortzetting van femoralis in knieholte.
Arteria tibialis anterior|Loopt naar voorste onderbeenloge en wordt dorsalis pedis.
Arteria tibialis posterior|Loopt in diepe achterloge naar voetzool.
Arteria fibularis|Tak naar laterale en diepe achterste onderbeenregio.
Arteria dorsalis pedis|Voortzetting voorste tibiale arterie op voetrug.
Arteria plantaris medialis|Mediale plantaire arterie.
Arteria plantaris lateralis|Laterale plantaire arterie.
Vena iliaca externa|Voert veneus bloed van been naar bekken.
Vena femoralis|Diepe hoofdvene dij.
Vena poplitea|Diepe vene in knieholte.
Venae tibiales anteriores|Diepe venen die voorste tibiale arterie begeleiden.
Venae tibiales posteriores|Diepe venen die achterste tibiale arterie begeleiden.
Venae fibulares|Diepe venen die fibulaire arterie begeleiden.
Vena saphena magna|Lange oppervlakkige vene langs mediale zijde been en dij.
Vena saphena parva|Oppervlakkige vene achter op onderbeen.
Venae perforantes|Verbinden oppervlakkig met diep veneus systeem.
@11
Malleus|Gehoorsbeentje bevestigd aan trommelvlies.
Incus|Middelste gehoorsbeentje tussen hamer en stijgbeugel.
Stapes|Gehoorsbeentje met voetplaat in ovaal venster.
Sinus frontalis|Luchtholte in os frontale.
Sinus maxillaris|Grote neusbijholte in bovenkaak.
Sinus sphenoidalis|Luchtholte in corpus van wiggenbeen.
Cellulae ethmoidales|Luchtcellen in zeefbeen.
Sutura coronalis|Naad tussen frontale en beide parietalia.
Sutura sagittalis|Naad tussen beide parietalia.
Sutura lambdoidea|Naad tussen parietalia en occipitale.
Sutura squamosa|Naad tussen temporale en parietale.
Fonticulus anterior|Grote voorste fontanel tussen frontale en parietalia.
Fonticulus posterior|Kleine achterste fontanel bij sagittale en lambdoïde naad.
Fonticulus sphenoidalis|Voorste laterale fontanel bij pterion.
Fonticulus mastoideus|Achterste laterale fontanel bij asterion.
Fossa cranii anterior|Voorste schedelgroeve voor frontale hersenkwabben.
Fossa cranii media|Middelste groeve voor temporale kwabben en hypofyse.
Fossa cranii posterior|Achterste groeve voor cerebellum en hersenstam.
Foramen magnum|Grote opening voor overgang hersenstam naar ruggenmerg.|Os occipitale
Condylus occipitalis|Gewrichtsknobbel naast foramen magnum voor atlas.|Os occipitale
Pars basilaris ossis occipitalis|Deel van achterhoofdsbeen vóór foramen magnum.|Os occipitale
Pars lateralis ossis occipitalis|Deel van achterhoofdsbeen naast foramen magnum.|Os occipitale
Squama occipitalis|Platte schub achter foramen magnum.|Os occipitale
Protuberantia occipitalis externa|Tastbare knobbel midden op achterhoofd.|Os occipitale
Canalis nervi hypoglossi|Kanaal bij occipitale condylus voor CN XII.|Os occipitale
Canalis condylaris|Kanaal achter condylus voor emissaire vene.|Os occipitale
Tuberculum pharyngeum|Knobbeltje voor faryngeale aanhechting op basilaire deel.|Os occipitale
Linea nuchalis inferior|Onderste neklijn van occipitale.|Os occipitale
Linea nuchalis superior|Bovenste neklijn van occipitale.|Os occipitale
Eminentia cruciformis|Kruisvormige verhevenheid binnen achterhoofdsbeen.|Os occipitale
Sulcus sinus transversi|Dwarse veneuze sinusgroeve binnen achterhoofdsbeen.|Os occipitale
Sulcus sinus sagittalis superioris|Groef in de middellijn van schedeldak voor bovenste sagittale sinus.
Pars nasalis ossis frontalis|Neusdeel van voorhoofdsbeen.|Os frontale
Pars orbitalis ossis frontalis|Horizontaal deel dat orbitadak vormt.|Os frontale
Squama frontalis|Verticaal voorhoofdsdeel.|Os frontale
Incisura ethmoidalis|Uitsparing tussen orbitadelen voor zeefbeen.|Os frontale
Processus zygomaticus (frontale)|Lateraal uitsteeksel van voorhoofdsbeen naar jukbeen.|Os frontale
Foramen supraorbitale|Doorgang bij bovenrand oogkas voor supraorbitale bundel.|Os frontale
Margo supraorbitalis|Bovenste benige rand van oogkas.|Os frontale
Ala major|Grote vleugel van wiggenbeen.|Os sphenoideum
Ala minor|Kleine vleugel boven fissura orbitalis superior.|Os sphenoideum
Facies orbitalis (sphenoidale)|Orbitavlak van grote wiggenbeenvleugel.|Os sphenoideum
Processus pterygoideus|Naar beneden gerichte vleugeluitloper van wiggenbeen.|Os sphenoideum
Fissura orbitalis superior|Spleet tussen grote en kleine vleugel voor III, IV, V1 en VI.|Os sphenoideum
Canalis opticus|Doorgang voor n. opticus en a. ophthalmica.|Os sphenoideum
Sella turcica|Turks zadel boven corpus sphenoidale.|Os sphenoideum
Fossa hypophysialis|Uitholling in sella voor hypofyse.|Os sphenoideum
Foramen rotundum|Ronde doorgang voor V2.|Os sphenoideum
Foramen ovale|Ovale doorgang voor V3.|Os sphenoideum
Foramen spinosum|Kleine doorgang voor a. meningea media.|Os sphenoideum
Margo frontalis (parietale)|Voorste rand van wandbeen.|Os parietale
Margo squamosus (parietale)|Onderste rand van wandbeen aan slaapbeen.|Os parietale
Margo occipitalis (parietale)|Achterrand van wandbeen.|Os parietale
Margo sagittalis (parietale)|Bovenrand van wandbeen in middellijn.|Os parietale
Sulci arteriosi|Vertakkende arteriële groeven aan binnenzijde wandbeen.|Os parietale
Pars petrosa ossis temporalis|Rotsbeen dat binnenoor bevat.|Os temporale
Pars squamosa ossis temporalis|Platte laterale slaapbeenschub.|Os temporale
Pars tympanica ossis temporalis|Deel slaapbeen rondom externe gehoorgang.|Os temporale
Processus styloideus (temporale)|Slank uitsteeksel onder slaapbeen.|Os temporale
Processus zygomaticus (temporale)|Voorwaarts uitsteeksel naar jukbeen.|Os temporale
Processus mastoideus|Tastbare knobbel achter uitwendige gehoorgang.|Os temporale
Porus acusticus externus|Benige ingang uitwendige gehoorgang.|Os temporale
Fossa mandibularis|Gewrichtsgroeve voor mandibulaire kop.|Os temporale
Porus acusticus internus|Ingang in rotsbeen voor VII en VIII.|Os temporale
Sulcus sinus sigmoidei|S-vormige groeve voor veneuze sinus.|Os temporale
Canalis caroticus|Kanaal in rotsbeen voor interne carotis.|Os temporale
Canalis facialis|Kanaal in slaapbeen voor CN VII.|Os temporale
Foramen stylomastoideum|Uitgang van facialis tussen styloïd en mastoïd.|Os temporale
Fossa jugularis|Groeve voor bulbus jugularis interna.|Os temporale
Crista galli|Opstaande middellijnkam van zeefbeen voor falx cerebri.|Os ethmoideum
Lamina perpendicularis ossis ethmoidalis|Verticale plaat in benig neustussenschot.|Os ethmoideum
Lamina cribrosa|Zeefplaat waar reukzenuwvezels doorlopen.|Os ethmoideum
Sinus sagittalis superior|Veneuze durale sinus boven in falx cerebri.
Sinus transversus|Dwarse durale veneuze afvoer naar sigmoïdale sinus.
Sinus sigmoideus|S-vormige durale sinus die overgaat in interne jugularis.
Arteria carotis interna|Slagader naar hersenen via canalis caroticus.
Arteria vertebralis|Slagader naar schedel via foramen magnum.
Arteria meningea media|Dura-arterie via foramen spinosum.
@12
Concha nasalis inferior|Afzonderlijk gepaard bot dat onderste neusschelp vormt.
Os hyoideum|Tongbeen dat via spieren en banden wordt opgehangen.
Corpus mandibulae|Horizontale tanddragende onderkaakschacht.|Mandibula
Ramus mandibulae|Opstijgend achterste deel onderkaak.|Mandibula
Caput mandibulae|Gewrichtskop van onderkaak.|Mandibula
Angulus mandibulae|Hoek tussen corpus en ramus.|Mandibula
Incisura mandibulae|Inkeping tussen beide bovenste mandibulauitsteeksels.|Mandibula
Processus coronoideus (mandibula)|Voorste uitsteeksel van ramus voor temporalis.|Mandibula
Processus condylaris|Achterste gewrichtsuitsteeksel van ramus.|Mandibula
Linea obliqua|Schuine lijn op buitenzijde mandibulacorpus.|Mandibula
Foramen mandibulae|Ingang van mandibulair kanaal aan binnenzijde ramus.|Mandibula
Foramen mentale|Uitgang voor mentale zenuw aan voorzijde onderkaak.|Mandibula
Pars alveolaris mandibulae|Tanddragende rand van onderkaak.|Mandibula
Linea mylohyoidea|Schuine kam binnenzijde onderkaak voor mylohyoideus.|Mandibula
Fossa digastrica|Uitholling binnenzijde kin voor voorste digastricusbuik.|Mandibula
Margo infraorbitalis|Onderste oogkasrand op bovenkaak.|Maxilla
Foramen infraorbitale|Uitgang voor infraorbitale zenuw onder oogkas.|Maxilla
Processus alveolaris maxillae|Tanddragend uitsteeksel van bovenkaak.|Maxilla
Processus frontalis maxillae|Opstijgend uitsteeksel richting voorhoofdsbeen.|Maxilla
Processus zygomaticus (maxilla)|Uitsteeksel van bovenkaak richting jukbeen.|Maxilla
Processus palatinus maxillae|Horizontale plaat voorste harde gehemelte.|Maxilla
Lamina horizontalis ossis palatini|Horizontaal deel van gehemeltebeen.|Os palatinum
Lamina perpendicularis ossis palatini|Verticale plaat in laterale neuswand.|Os palatinum
Processus orbitalis ossis palatini|Klein uitsteeksel naar bodem van oogkas.|Os palatinum
Orbita|Benige oogkas gevormd door zeven botten.
Fissura orbitalis inferior|Spleet tussen orbitavloer en laterale wand.
Palatum durum|Benige scheiding tussen mond- en neusholte.
Palatum molle|Spierige achterste voortzetting van gehemelte.
Septum nasi|Structuur die beide neushelften scheidt.
Fossa pterygopalatina|Kleine diepe ruimte achter maxilla met V2 en vaatvertakkingen.
Fossa temporalis|Ruimte lateraal schedel boven jukboog voor temporalis.
Fossa infratemporalis|Ruimte onder slaapgroeve met pterygoïde spieren en V3.
Foramen lacerum|Onregelmatige opening grotendeels gevuld met kraakbeen.
Foramen jugulare|Opening tussen temporale en occipitale voor IX, X, XI en veneuze afvoer.
@13
Regio sternocleidomastoidea|Halsgebied over het verloop van SCM.
Regio cervicalis anterior|Voorste halsgebied, onderverdeeld in vier driehoeken.
Regio cervicalis lateralis|Laterale halsdriehoek tussen SCM, trapezius en clavicula.
Regio cervicalis posterior|Achterste halsgebied met nekspieren.
Trigonum caroticum|Halsdriehoek met carotisbifurcatie en hypoglossus.
Trigonum submentale|Driehoek onder kin tussen beide voorste digastricusbuiken.
Trigonum submandibulare|Driehoek onder mandibula met onderkaakspeekselklier.
Trigonum musculare|Voorste halsdriehoek met infrahyoïdale spieren en schildklier.
Trigonum arteriae vertebralis|Diepe halsruimte rond oorsprong vertebrale arterie.
Lamina superficialis fasciae cervicalis|Omgeeft SCM en trapezius rondom hals.
Lamina pretrachealis|Fascielaag rond infrahyoïdale spieren.
Lamina prevertebralis|Fascielaag rond scaleni en prevertebrale spieren.
Vagina carotica|Schede rond carotis, interne jugularis en vagus.
Fascia visceralis|Fascie om halsorganen zoals larynx, trachea en schildklier.
Glandula submandibularis|Speekselklier onder kaak.
Glandula parotidea|Grote oorspeekselklier.
Glandula thyroidea|Schildklier vóór en naast trachea.
Larynx|Strottenhoofd tussen farynx en trachea.
Pharynx|Keelholte achter neus en mond.
Trachea|Luchtpijp tussen larynx en bronchi.
Oesophagus|Slokdarm achter trachea.
Musculus orbicularis oculi|Kringspier rond oogleden die oog sluit.
Musculus buccinator|Wangspier die voedsel tussen tanden houdt.
Articulatio temporomandibularis|Kaakgewricht tussen mandibula en slaapbeen.
Discus articularis (TMJ)|Vezelkraakbeenschijf die kaakgewricht in twee kamers deelt.
Ligamentum laterale (TMJ)|Laterale versterking van kaakgewrichtskapsel.
Ligamentum stylomandibulare|Band van processus styloideus naar mandibula.
Musculus masseter|Krachtige kaakheffer vanaf arcus zygomaticus.
Musculus pterygoideus medialis|Kauwspier aan binnenzijde mandibulahoek.
Musculus pterygoideus lateralis|Trekt mandibulakop en discus naar voren.
Musculus trapezius|Oppervlakkige spier tussen nek, rug en scapula.
Pars descendens musculi trapezii|Bovenste trapeziusdeel naar clavicula.
Pars transversa musculi trapezii|Middelste trapeziusdeel trekt scapula mediaal.
Pars ascendens musculi trapezii|Onderste trapeziusdeel trekt scapula caudomediaal.
Musculus digastricus|Twee spierbuiken verbonden via tussenpees aan tongbeen.
Venter anterior musculi digastrici|Voorste buik vanaf mandibula, n. mylohyoideus.
Venter posterior musculi digastrici|Achterste buik vanaf mastoïd, n. facialis.
Musculus geniohyoideus|Van kin naar tongbeen, trekt tongbeen voorwaarts.
Musculus stylohyoideus|Van styloïd naar tongbeen, heft tongbeen.
Musculus sternohyoideus|Van sternum naar tongbeen, trekt het caudaal.
Musculus sternothyroideus|Van sternum naar schildkraakbeen, daalt larynx.
Musculus thyrohyoideus|Van schildkraakbeen naar tongbeen, kan larynx heffen.
Musculus omohyoideus|Van scapula naar tongbeen via tussenpees.
Musculus scalenus anterior|Voorste laterale diepe halsspier naar eerste rib.
Musculus scalenus medius|Middelste scalene spier naar eerste rib.
Musculus scalenus posterior|Achterste scalene spier naar tweede rib.
Musculus longus colli|Diepe prevertebrale cervicale flexor.
Musculus longus capitis|Diepe prevertebrale hoofdbuiger.
Arteria carotis communis|Hoofdslagader hals die splitst in interna en externa.
Arteria carotis externa|Carotis die vooral aangezicht en hals verzorgt.
Arteria carotis interna|Carotis die zonder halstakken naar schedelbasis loopt.
Glomus caroticum|Chemoreceptor bij de carotisbifurcatie.
Sinus caroticus|Verwijding bij carotisbifurcatie met baroreceptoren.
Arteria subclavia|Slagader onder clavicula die takken naar hals en hersenen afgeeft.
Arteria vertebralis|Loopt door foramina transversaria richting hersenen.
Arteria thoracica interna|Tak subclavia naar voorste borstwand.
Truncus thyrocervicalis|Tak subclavia naar schildklier, hals en schouderblad.
Arteria thyroidea inferior|Tak thyrocervicale stam naar onderste schildklier.
Arteria transversa cervicis|Tak thyrocervicale stam dwars door hals.
Arteria suprascapularis|Tak richting bovenrand scapula.
Truncus costocervicalis|Stam naar diepe hals en bovenste ribruimten.
Arteria cervicalis profunda|Tak van costocervicale stam naar diepe nek.
Arteria intercostalis suprema|Tak naar bovenste achterste ribruimten.
Arteria thyroidea superior|Ventrale tak externe carotis naar bovenste schildklier.
Arteria lingualis|Ventrale tak externe carotis naar tong.
Arteria facialis|Ventrale tak externe carotis die over mandibularand loopt.
Arteria pharyngea ascendens|Mediale tak externe carotis naar farynx.
Arteria occipitalis|Dorsale tak externe carotis naar achterhoofd.
Arteria auricularis posterior|Dorsale tak externe carotis achter oorschelp.
Arteria maxillaris|Diepe eindtak externe carotis.
Arteria temporalis superficialis|Oppervlakkige eindtak externe carotis bij slaap.
Vena jugularis anterior|Veneus bloed van voorzijde hals.
Vena jugularis externa|Oppervlakkige halsvene over SCM.
Vena jugularis interna|Diepe vene in carotisschede vanuit schedel.
Vena brachiocephalica|Vormt uit interne jugularis en subclavia.
Vena subclavia|Vene onder sleutelbeen naar brachiocephalica.
Vena facialis|Vene die het aangezicht draineert.
Vena occipitalis|Vene vanuit achterhoofdsgebied.
Vena temporalis superficialis|Vene vanuit oppervlakkige slaapregio.
Plexus cervicalis|Zenuwvlecht van C1–C4 in hals.
Ansa cervicalis|Zenuwlus voor de meeste infrahyoïdale spieren.
Nervus olfactorius|CN I, reuk.
Nervus opticus|CN II, visus.
Nervus oculomotorius|CN III, stuurt meeste uitwendige oogspieren.
Nervus trochlearis|CN IV, innerveert obliquus superior.
Nervus trigeminus|CN V, aangezichtssensibiliteit en kauwspieren.
Nervus ophthalmicus|V1, sensibele tak naar voorhoofd en oogregio.
Nervus maxillaris|V2, sensibele tak naar middengezicht.
Nervus mandibularis|V3, sensibiliteit ondergezicht en motoriek kauwspieren.
Nervus abducens|CN VI, innerveert rectus lateralis.
Nervus facialis|CN VII, mimiek en onder andere smaak voorste tong.
Nervus vestibulocochlearis|CN VIII, gehoor en evenwicht.
Nervus glossopharyngeus|CN IX, onder andere smaak achterste tong.
Nervus vagus|CN X, onder andere larynx en parasympathische organen.
Nervus accessorius|CN XI, motoriek SCM en trapezius.
Nervus hypoglossus|CN XII, motoriek tong.
Cartilago thyroidea|Groot schildvormig larynxkraakbeen.
Cartilago cricoidea|Ringvormig kraakbeen onder schildkraakbeen.
Epiglottis|Bladvormig kraakbeen dat luchtweg bij slikken helpt beschermen.
Arcus zygomaticus|Benige jukboog van jukbeen en slaapbeen.
@14
Ligamentum longitudinale anterius|Band op voorzijde wervellichamen.
Ligamentum longitudinale posterius|Band op achterzijde wervellichamen binnen wervelkanaal.
Ligamenta flava|Elastische banden tussen opeenvolgende wervelbogen.
Ligamenta interspinalia|Banden tussen opeenvolgende doornuitsteeksels.
Ligamentum supraspinale|Band langs toppen van thoracale en lumbale doornuitsteeksels.
Ligamentum nuchae|Craniale voortzetting van supraspinale band naar achterhoofd.
Ligamenta intertransversaria|Banden tussen opeenvolgende dwarsuitsteeksels.
Discus intervertebralis|Vezelkraakbeenschijf tussen wervellichamen.
Anulus fibrosus|Vezelige buitenring van tussenwervelschijf.
Nucleus pulposus|Geleiachtige kern van tussenwervelschijf.
Fovea costalis processus transversi|Gewrichtsvlak voor ribknobbel op borstwervel.
`
