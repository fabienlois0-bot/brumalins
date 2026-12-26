/* les deux grandes planches du joueur, dans l’ordre : nom~sujet~types~rareté~phrase~forme */
const NEUFS=`Cornecroissant~ciel~7.22~4~La lune lui a prêté ses cornes. Elle attend toujours.~demon|lisse|214,526,436,f5f,c5f|bm|dos|cl:1.6 gri:.9 es:.7|
Magmacogne~flamme~0.10~4~Tape du poing sur la table. Il n’y a plus de table.~colosse|heaume|321,f72,543,fd3,f82|ba|lave|cx:.8:f es:.9|roche fac:2.3
Renacristal~glace~5.11~2~On voit ses secrets à travers. Il s’en moque.~svelte|renard|7be,cef,eff,28f,9ef|vm||or:1.5 qn:1.4:g dp:.7:g cx:.5|verre
Limaserpe~feuille~1.12~1~Trop long pour sa coquille. Il l’a rendue.~cobra|lisse|6d2,3a2,cf7,e33,f63|vm|taches|an:1.4 qf:.7|gelee
Nocturnelle~toile~7.9~2~Dort la tête en bas pour que ses soucis tombent.~chiro|canin|213,537,647,f5f,a4f|bm||or:1.2 cr:.6|
Hippivent~plume~9.8~2~Son galop recoiffe les arbres.~fauve|renard|dde,89d,fff,48f,9bf|vm|bottes|ap:1.2 cr:1 cri:v:1.1 qh:1.3:v|
Crocrubis~cristal~7.11~3~Ses rubis lui poussent quand il est vexé. Il en a beaucoup.~rodeur|dino|222,e23,433,f33,f34|bm|taille|dp:1.8:g cr:1.3:a es:.8:g|fac:2.4
Lunombrelle~algue~50.22~2~Sort par temps sec, pour changer.~meduse|vide|75c,adf,b9e,fff,8df|be|pois*|an:.7|gelee
Epinarose~cactus~1.33~1~Il pique, puis il offre une fleur.~cactus|lisse|5b4,284,8d6,231,f7a|vd||df:1.2:3 fan:7:.9:f5a|
Rhinacier~metal~6.23~2~Entre par les portes fermées.~rodeur|taureau|89a,556,abc,f93,bcd|vm|taille|cn:1.5 pla:1.3|metal fac:2.2
Ailauréole~ciel~8.9~4~Atterrit sur la pointe des pieds. Même les nuages dorment.~rapace|canard|eef,bcd,fff,48c,fe8|vd|bottes|ap:1.7 hal:1.3 qp:5:1|
Gouffrille~lampe~7.22~3~Éteint la lumière et dit que c’est toi.~follet|vide|216,83e,437,f5f,a4f|ba||frag:1.1:f:6|
Cristokong~cristal~10.11~4~Cultive des cristaux sur ses épaules, sans arroser.~colosse|heaume|667,445,99a,b7f,b8f|bm||dc:1.5 es:1.2:g|roche fac:2.2
Chenouillard~arbre~24.1~2~A pris racine dans la file d’attente.~colosse|lisse|743,4a3,a75,fd4,8d4|vm||fan:16:1.2:4a3 es:1.1:l meche:1:4a3|ecorce
Requimarche~evier~50.23~1~A troqué la mer contre des pieds. Aucun regret.~dodu|requin|47b,258,dee,fd4,6cf|va|dos|dp:1:s|large:1.15
Vitropilon~fleur~13.29~4~Chaque aile est un vitrail. Interdit de sonner.~papillon|insecte|223,28d,fc4,f63,f94|vn||an:1.2|
Fauchelierre~lierre~13.1~1~Taille la haie. Et le jardinier.~mante|insecte|5c4,2a4,ae6,fd4,8f5|ba|bottes|al ai:1|
Pandocalme~bambou~23.24~1~Deux siestes d’avance sur tout le monde.~dodu|ours|eee,223,fff,345,8c5|vd|bottes|ord:1.1|large:1.15
Krakabraise~cendre~50.0~4~Huit bras, et aucun pour s’excuser.~pieuvre|lisse|322,d23,543,fd3,f43|bm|anneaux*|cr:.9 cri2:n:.6|
Licornace~neige~5.21~4~Se cabre à la moindre goutte de pluie.~coureur|biche|7ae,cdf,eff,48f,adf|vm|bottes*|cu:1.8 cri:g:1.1 qh:1.6:v dl:.6:g|verre
Neufécumes~plume~23.21~4~Une queue pour chaque mensonge.~fauve|renard|fdb,e95,fff,c62,fb7|vm|bottes|qr:7:1.5 cri:p:1.2 or:1.1|poil:1
Monoculaire~cable~18.13~3~Un seul œil. Il ne cligne qu’en cas de panne.~scorpion|oeil:1|223,556,667,f33,f33|ba|taille||metal
Gluroi~savon~8.12~2~S’est couronné lui-même. Personne n’a rien dit.~slime|lisse|3cc,2aa,bff,134,8ff|vd||cou:1.3|gelee
Mordilys~fleur~33.23~2~Sent très bon. De près, on comprend pourquoi.~plante|gueule|4a3,e46,cf8,fd4,f68|bm|bottes|cri2:l:1.5 fan:5:.6|
Givrelong~glace~5.14~5~Avale les hivers en entier.~lung|dragon|5bf,28c,dff,fff,7ef|bm|dos|mou:1.2 cr:1.2 dv:1.1:g qn:1.2:g|
Flambelin~flamme~0.9~3~Vole trop près des bougies. Exprès.~rapace|bec|f52,fa3,fd6,fe6,fc3|ba|flamme*|af:1.7 qp:7:1.2:f crete:1:f|
Rochetortue~rocher~10.2~1~Sa maison est lourde. Son humour aussi.~forteresse|crapaud|875,543,a97,fc4,ca8|vm|craquele|dch:1.1|roche
Capuchonnuit~rideau~26.7~2~Un capuchon, deux yeux, et personne dedans.~suaire|vide|42a,63d,65b,f8f,a6f|bm|||
Naganuit~corde~12.7~2~Danse très lentement devant sa proie.~cobra|serpent|738,b5c,c9d,fd4,e6f|bm|anneaux|cri:s:1.3 cap|large:1.05
Planchobot~bois~24.18~1~Monté sans la notice. Il reste deux vis.~robot|lisse|b85,753,da7,5ef,6ef|pn|taille|ord:.8 coe:.7|roche bloc
Aiguiguêpe~fleur~13.12~1~Pique d’abord, bourdonne ensuite.~guepe|insecte|fb2,211,fd6,5cf,fc4|vm|anneaux|al ai:1.3 qn:.8:n|
Bouloupiou~jouet~18.16~1~Capte trois radios et toutes les disputes.~boule|cosmo|bdf,58c,eef,5df,6cf|pe||an:1.5 coe:.6|metal
Corbeaubscur~plume~7.9~1~Collectionne ce que tu crois avoir perdu.~rapace|bec:1.2|224,447,336,c5f,85f|bm||ap:1.4 op:1 qp:5:1.1|
Follambre~bougie~0.26~2~Marche dans la nuit pour tenir chaud aux autres.~sylphe|feu|f62,fb3,fd7,fff,fd4|bd|flamme*|poi:1 es:.8:f|
Dosdegemme~cristal~11.10~2~Un trésor sur le dos. Il ne se retourne jamais.~rodeur|dino|445,667,778,6df,69f|vm||dc:1.9 es:1:g|roche fac:2.3
Tentapluie~goutte~4.50~1~Huit bras pour porter les courses.~pieuvre|lisse|49e,27b,adf,f59,7cf|vd|pois||
Gobemer~bain~50.4~2~Mange les vagues avant qu’elles cassent.~dodu|gueule|46a,235,cde,fd4,6cf|vm|dos|dp:1.1:s qn:1:s|large:1.2
Verdhydre~mousse~14.1~4~Ses anneaux n’en finissent pas. Lui non plus.~boucle|dragon|3a5,185,9d7,fd4,e64|bm|anneaux|cr:.9 dl:.8:s|
Tigrelune~neige~23.8~3~Raye la neige pour qu’elle ait l’air moins vide.~fauve|felin|eef,335,fff,5cf,cdf|vm|raies|mo:1 cri:p:.9|large:1.15
Hérissonge~morte~24.23~1~Rêve d’un câlin. Personne n’est volontaire.~trapu|rongeur|a76,643,dba,fc4,c97|va||aig:30:1.5:a65 dpp:1:o|
Calmarose~verre~50.20~2~Ses yeux sont si grands qu’il voit demain.~pieuvre|lisse|67c,99f,bcf,f46,adf|pe|dos|an:.6|t:1.05 tete:1.3
Dracarmin~viande~14.0~5~A brûlé la recette, puis la cuisine.~dragon|dragon|c23,822,fb8,fd4,f63|bm|dos|am:1.6 cr:1.2 dp:.9:q qn:.9:q|
Figuépine~cactus~1.41~1~Deux fleurs sur la tête, zéro prudence.~cactus|crapaud|4a4,285,8d6,231,f93|vd|raies|cx:.9:l hdf:f93|
Lamautomate~couteau~18.27~3~Coupe le pain, la parole et les ponts.~lames|mecha|cde,456,eef,5df,6cf|bm|taille|es:1:b|metal
Sombrétalon~cendre~7.0~4~Son galop éteint les lampadaires.~coureur|biche|213,538,436,f6f,b3f|bm||cri:f:1.5 qh:1.8:f crete:1.2:f poi:1 cu:.7|
Volcogriffe~four~0.10~3~Rugit à deux cents degrés, chaleur tournante.~colosse|canin|421,f72,643,fe4,fa3|ba|lave|cri:f:1.4 cri2:f:1|roche fac:2.3
Glaçolithe~glace~5.10~2~Fond de rire une fois par an.~colosse|heaume|7be,49d,cef,fff,9ef|be|taille|cx:1 es:1.3:g dc:.8|verre fac:2.2
Feuillaure~feuille~1.23~1~Broute, puis se broute un peu lui-même.~coureur|dino|8c3,583,dfa,e63,bf5|vd|taches|fan:9:1:6b3 dl:.9:l qn:1:l|cou:1.1
Dardoriane~bijou~13.32~4~Porte son armure même pour dormir.~libellule|insecte|332,eb3,654,fd4,fd4|ba|anneaux|al gri:1.6:b|metal
Lapinceur~baudruche~23.27~1~Ses oreilles coupent les conversations.~bebe|rongeur|eef,e5a,fff,e34,f7b|vm|taches|or:2.1 qr:1:.7|
Mirobave~egout~7.12~3~Te regarde partout, sauf dans les yeux.~slime|vide|317,63c,537,fff,c6f|be||ym:9 ten:4:.9|gelee
Croquetyran~viande~23.2~3~Petits bras, énormes projets.~rex|dino|754,432,ca8,fc3,e85|vm|raies|dp:.5:q|large:1.1
Zébrolame~graffiti~7.27~3~Moitié ombre, moitié lame. Rien de gentil.~rodeur|dragon|334,dde,556,fff,eef|bm|raies|ca:1.2:s dp:1.4:b ql:1.2 es:1:b|
Orbiméduse~ballon~22.50~3~A mis une ceinture à l’espace.~planete|lisse|38d,9df,bef,fff,7ef|vd||ten:6:1 an:.8|gelee
Aiguilazur~cristal~11.23~2~S’assoit. La chaise regrette.~bebe|rongeur|99e,56c,def,5df,bbf|vm||cri2:g:1.2 dc:1.6 dpp:1.3:g|
Orphélion~or~32.9~4~Se couche en dernier, comme le soleil.~rapace|bec|fc5,c83,fe9,fff,fe7|bd|bottes|ap:1.9 qp:7:1.4 crete:1.2:v|
Noirécaille~chaine~7.14~2~Glisse sous les portes sans dire bonjour.~cobra|dragon|223,445,556,f43,b5f|bm|taille|cr:1.2 dp:1:q|ecaille
Loupesprit~fumee~26.4~5~Hurle, et la nuit répond doucement.~fauve|canin|3ae,7df,cff,fff,5ef|ba|flamme*|cri:f:1.4 qh:1.7:f dp:.8:f or:1.1|
Ramureve~arbre~23.24~2~Des nids dans les bois, des oiseaux dans la tête.~svelte|biche|a74,643,eca,4a4,7c5|vd|pois|cbo:2:853:1 cri:p:.6 co:g|
Pourpraigle~tissu~9.0~3~Son vol salue toujours la foule.~rapace|canard|eef,e33,fff,fc4,f64|vm|bottes|ap:1.7 crete:1.2:v qp:7:1.1|
Anoboulon~roue~18.27~4~Fait tourner ses problèmes jusqu’à ce qu’ils s’envolent.~cerceau|vide|332,ed4,665,ff8,fe6|ba|||metal
Ptérorage~ciel~14.9~3~Crie si fort que son ombre s’enfuit.~chiro|dragon|538,f73,a6b,fd4,f82|bm|dos|cr:1.5 qn:.8:q|
Delphazur~eau~50.4~1~Saute par-dessus les flaques, avec élan.~baleine|lisse|27d,15a,dff,124,5cf|vd|dos|bec:.6|
Marégluant~mousse~2.1~2~Tout ce qu’il touche devient un marais.~colosse|crapaud|5a2,273,9d4,fe4,af4|ba|craquele*|dch:1.2 es:1.1:l|
Tissepâle~toile~13.8~1~Tisse des rideaux que personne n’ouvre.~araignee|insecte|dde,99c,fff,c5f,cbf|ve||al|
Pincerouge~robinet~50.27~1~Serre la main très, très longtemps.~scorpion|gueule|c23,322,f76,fd4,f53|bm|taille|es:.7|pince:1.3
Crisamure~cristal~11.27~3~Son reflet se bat mieux que lui.~sylphe|heaume|75c,a9f,cbf,fff,c9f|ba|taille|epe:1.3:a es:1.4:g cx:1|verre fac:2.2
Verdragon~bouteille~14.1~3~Garde un trésor de bouchons.~dragon|dragon|3a4,173,ad7,fc4,8e5|vm|bottes|cr:1 dp:.8:q qn:.8:q|cou:1.1
Girolune~champignon~34.20~2~Il pleut des rêves sous son chapeau.~champi|chapeau:1.4|b2a,fdf,735,f7f,f8d|bd|pois*|poi:.6:l|
Crinébraise~flamme~0.23~5~Son coiffeur a pris feu, et sa retraite.~fauve|felin|e73,b42,fd8,fe5,fb3|bm||cri:f:1.7 qh:1.3:f mo:.8|large:1.2
Volutail~neige~5.23~3~Sa queue arrive cinq minutes après lui.~bebe|renard|def,9bf,fff,48e,bdf|vm|bottes|qr:3:1.8 or:1.2 cri:p:1|
Diablaile~masque~7.0~3~Toque à la fenêtre du sixième étage.~chiro|vide|213,d23,434,f43,f34|ba||ct:1.2 qn:.7:q|
Argiloc~argile~30.2~1~Encore frais. Ne pas appuyer.~colosse|crane|987,654,ba9,532,db9|vn|craquele||roche
Vouivrelle~fougere~14.1~2~Ses ailes sont deux feuilles trop fières.~dragon|serpent|5b3,285,cf8,fd4,9f4|vm|dos|al4:1.7 am:1 cr:.8 qn:1:l|
Chevaméthyste~vitrail~11.27~4~Jure sur son cristal, et le cristal soupire.~chevalier|heaume|537,95e,86b,f8f,c7f|ba|taille|epe:1.5:a bou:1:a es:1.2:g cx:.8|metal
Cachalune~eau~50.22~4~Porte la nuit sur le dos, la mer dessous.~baleine|lisse|236,48d,eef,5df,6cf|vd|etoiles*||
Fleuribuste~fleur~33.24~2~Un jardin qui marche et qui grogne.~brute|lisse|5a3,743,9c6,fd4,f58|vm|taches|df:1.3:5 fan:12:1:e47 es:.9:l|ecorce
Cornegris~beton~36.23~1~Charge d’abord, demande pardon au mur.~trapu|taureau|778,445,aab,f93,ccd|bm|taille|ct:1.6 cb:.9 dpp:.8:o|large:1.2
Sainbulle~goutte~26.8~2~Un ange tombé dans l’évier.~pieuvre|lisse|59e,8cf,cef,235,fe8|vd||hal:1.3 bul:7|gelee
Robocarré~ordi~18.38~1~Redémarre quand on lui parle fort.~robot|ecran|99a,556,ccd,5df,6cf|pn|taille|hp:.7|metal bloc
Tigrambre~papier~23.0~1~Porte ses rayures comme une cravate.~fauve|felin|fb3,322,fd8,fd3,fe6|vm|raies|cri:p:1 qh:1.2:f|
Sautefeuille~herbe~13.1~1~Attrape les moustiques, les relâche s’ils s’excusent.~mante|insecte|7d3,3a3,cf8,e43,af5|vm||cn:.8 ai:.8|
Koïkoral~poisson~50.17~1~Nage à l’envers les jours fériés.~poisson|lisse|fff,e43,fed,e43,f85|vd|taches|mou:.9 dv:1|
Trounoirceur~wc~22.7~5~Avale tout, même les excuses.~vortex|vide|416,83e,427,f6f,b4f|ba|||
Vaguedrac~eau~4.14~3~Une vague qui a gardé ses dents.~boucle|dragon|38d,8df,cff,fff,6ef|bm|vagues|cri:l:1 dv:1.2 cr:1|
Cerfeu~radiateur~0.23~4~Ses bois éclairent toute la forêt.~svelte|biche|532,f72,754,fd4,f93|bm|lave|cbo:1.9:a:1 qh:.8:f|
Libellacier~ventilo~13.6~1~Fait plus de vent que le ventilateur.~libellule|mecha|789,345,bcd,5df,7cf|vm|anneaux|al qn:.7:b|metal
Dardoronce~verre~13.12~2~Offre des roses. Garde les épines.~scorpion|insecte|a3b,617,d8e,f6f,f6e|bm|taille|dp:.8:g|
Olivogre~legume~41.23~2~Mange ses légumes. Et l’assiette.~brute|heaume|4a3,263,8c6,fd4,8e5|ba|craquele|es:1|large:1.25
Cygnécume~plume~4.8~1~Glisse sur l’eau et sur les reproches.~phoque|canard|eef,8bf,fff,48c,9df|vd|bottes|ap:1.3 dv:.8|cou:1.3
Rocapoing~brique~36.10~1~Fait des châteaux de sable avec des murs.~brute|lisse|754,432,a86,fc4,c96|vm|taille|dch:1.2 es:.8:o|roche large:1.3
Panthéryste~vitrail~11.23~4~Sa fourrure sonne quand il court.~rodeur|felin|426,83e,547,f8f,b5f|bm|taille|dc:1.4 cri:g:1.1 qh:1.2:f|
Solphénix~or~0.32~6~Renaît chaque matin, avant le café.~rapace|bec|fa2,f62,fe7,fff,fe5|bm|flamme*|af:2 qp:11:1.6:f crete:1.4:f hal:1.2 soc|t:1.1
Avalplante~lierre~1.23~2~Se nourrit de mouches et de compliments.~plante|machoire|4a3,d35,cf8,fd4,f57|bm|bottes|cri2:l:1.4 ten:4:.9|
Cramoiseau~barriere~7.23~3~Hérissé depuis toujours. Ne demande pas pourquoi.~rodeur|canin|222,d23,443,f43,f34|bm|taille|dp:1.6:q aig:14:1.4:a22 es:1.1:q cr:.8|fac:2.6
Oeuféraude~oeuf~8.17~1~Pas encore né, déjà béni.~fantome|lisse|bbe,88c,eef,124,fe7|vd|dos|hal:1.4|sb
Lamecigale~instrument~13.15~3~Joue du violon avec ses ailes. Puis coupe les cordes.~lames|insecte|426,83e,647,f6f,c5f|bm|taille|ai:1.1 al dp:.8:g|
Braisatou~four~0.2~1~Se roule en boule et cuit doucement.~trapu|rongeur|421,f72,743,fe4,fa3|vm|lave|pla:1.4 dp:.8:f|roche large:1.15
Serpivoire~os~8.14~3~Écrit des S parfaits, toute la journée.~boucle|serpent|eef,8af,fff,48f,adf|vm||dl:1:b qn:1:v|
Violombre~rideau~7.26~3~Plie ses ailes comme un vieux parapluie.~chiro|insecte|216,63c,437,f6f,b4f|ba||al am:1.2 ten:4:.8|
Cubistral~de~22.21~4~Un dé tombé d’une autre planète. Il triche.~cube|lisse|537,b6f,dcf,f8f,c8f|bm|runes*|frag:1.15:g:6|verre
Monocalmar~lunettes~50.20~2~Cherche ses lunettes. N’en trouve qu’une moitié.~pieuvre|oeil:1.25|779,55a,bbd,fb3,f93|vm|dos|cx:.6:q|
Jardimécha~immeuble~18.1~3~Une forêt a emménagé sans payer de loyer.~colosse|mecha|667,5a3,99a,5df,7e4|bm|taches|dca:.9 fan:8:.8:4a3 es:1.2:l|metal bloc
Citévole~immeuble~36.22~5~Deux millions d’habitants. Aucun n’a le vertige.~cite|lisse|446,667,99b,5ff,5df|vm|||metal
Couronelle~chapeau~50.32~4~Se balade avec les bijoux de l’océan.~meduse|vide|66b,ec5,99e,fff,fd8|be|vagues|cou:1 hal:1.4|gelee
Louvelame~ciseaux~23.27~3~Ses poils se comptent en couteaux.~rodeur|dragon|dde,335,fff,8af,bbe|bm|dos|dp:1.7:b cr:1.4:s cri:b:1.2 es:1.1:b|
Rougeclin~photo~7.12~3~Prend des photos sans flash. Et sans permission.~oeilvol|oeil:1.3|211,d23,433,f43,f34|ba||am:1.3 ct:.8:n|bras:4
Cactamine~cactus~1.40~1~Champion de boxe, catégorie jardin.~cactus|lisse|5a3,375,9d6,231,f7b|vm|pois|df:1:3 fan:9:1:f5a poi:.6:l|
Voliflotte~plume~50.9~3~Un poisson qui a pris le ciel pour la mer.~boucle|canard|eef,e65,fff,48f,9cf|vm|taches|ap:1.2 qn:1.6:v dv:1.1:v|
Bomberoi~baudruche~7.32~4~Règne sur tout ce qui ne le touche pas.~bombe|vide|324,543,658,fa3,f82|vm|dos|cou:1.1|croix
Orageuxmouton~laine~46.3~3~Compte les humains pour s’endormir.~orage|lisse|dde,99b,fff,fd4,fd3|vm|dos||
Bleuchampi~champignon~34.21~2~Sa lumière attire les bonnes idées. Et les limaces.~champi|chapeau:1.4|37c,8cf,adf,fff,7df|vn|pois*|mou:.7 ten:4:.7|gelee
Cerfossile~os~45.23~4~Disparu depuis longtemps. Ça ne l’a pas arrêté.~svelte|crane|dcb,865,fed,f93,ec9|vm|anneaux|cbo:2:cba:1 dp:.7:o|
Saturnin~ballon~22.8~4~Tourne en rond, mais avec classe.~planete|lisse|546,b98,cbd,fd6,fc7|vn|vagues|frag:1.2:q:4|
Voilurne~rideau~26.7~2~On l’a pris pour un manteau. Il a pris l’armoire.~suaire|vide|546,325,768,f6f,a6d|bm|dos|cap:546|
Bavegueule~savon~12.4~1~Ouvre grand la bouche pour dire non.~slime|machoire|7e2,3a2,cf8,132,af4|ve||bul:9|gelee
Tortuméthyste~cristal~11.10~3~Cent ans de carrière dans la joaillerie.~forteresse|dino|554,86c,887,fc4,b7f|vm|craquele|dc:1.5 frag:1:g:5|roche
Ocellune~lampe~13.0~3~Tourne autour des lampes en disant que c’est du sport.~papillon|rongeur|76b,f73,ddf,316,fb4|vd||an:1.4|
Araileron~toile~13.7~3~Ni oiseau ni araignée. Les deux ont refusé.~araignee|felin|235,46c,457,fc4,58f|ba|bottes|or:1.4 am:.8|
Vrillelle~ventilo~32.9~2~Vole avec une hélice empruntée au plafond.~sylphe|insecte|ca5,864,fe9,fff,fd6|vd|bottes|hel:1.3 ai:1.3 al|email
Ondragon~eau~50.14~5~La rivière lui obéit, sauf le dimanche.~lung|serpent|38b,fc6,bef,fff,6df|bm|vagues|mou:1.4 cr:1.3:o cri2:l:1 qn:1.6:l dv:1:l|
Renarmure~gant~23.27~4~Dort en armure, au cas où la nuit attaque.~fauve|renard|dde,d23,fff,fd4,f45|vm|bottes|or:1.5 ec:d23 es:1:b qh:1.2:p cri:p:1|
Horlœil~montre~43.32~4~Sait l’heure exacte de ta prochaine bêtise.~vigie|oeil:1.1|432,da4,a86,fc3,fc5|vm||coe:.4 frag:1.1:o:4|metal
Pontabonsaï~arbre~24.10~5~Marche depuis mille ans. Arrive bientôt.~arche|lisse|753,5a3,ca7,fd4,9e5|vm|||ecorce
Lanternine~lampe~50.8~5~Éclaire le fond des mers et des tiroirs.~baleine|lisse|347,58c,cde,fd4,fc5|vm|dos|qg:1.2 an:.7|crocs
Lièvrelame~chaussure~23.9~1~Déjà parti quand tu lis cette phrase.~svelte|rongeur|eef,e67,fff,e34,f8a|vm|bottes|ol:2 qr:1:.8 gri:.8:v|
Mammagma~radiateur~10.0~3~Sert de chauffage à toute la montagne.~brute|elephant|433,fa3,654,fd4,fb3|ba|lave|dc:1.2 es:1.2:o def:1|roche large:1.2
Auréolune~brosse~26.8~2~Fantôme diplômé, mention très bien.~follet|lisse|49e,6be,bef,124,9df|vd|dos|hal:1.4:fe8 ten:4:.8|gelee
Dinarmure~gant~23.6~3~Son armure est à l’envers. Personne n’ose lui dire.~rex|dragon|dde,c23,fff,fd4,f54|vm|taille|dp:1.3:b es:1.2:b cr:1 qm:.9:b|metal
Spectrecerf~neige~26.5~6~On ne le voit qu’une fois. Il s’en souvient.~svelte|biche|5af,bef,eff,fff,9ef|bd|bottes*|cbo:2.3:9df:1 qh:1.6:v cri:v:1 dl:.6:v soc|gelee
Buflambre~panneau~23.27~3~Charge tout ce qui est rouge, orange ou poli.~trapu|taureau|dde,f82,fff,fc3,f93|bm|bottes|ct:2:f82 es:1.3:q pla:.9|metal large:1.2
Virusé~medicament~12.22~3~Attrape tout le monde. Au jeu, bien sûr.~mine|vide|213,e3a,436,f5c,f4b|bm|dos|orb:1:1|
Potagueule~pot~1.30~2~Arroser à distance.~pot|gueule|4a3,e47,cf8,fe4,f6a|vm|||
Écrambot~ordi~18.38~1~Sourit tout le temps. C’est l’écran de veille.~robot|ecran|dde,446,fff,5df,6cf|pd|taille|cas:1.1:446 coe:.8|email
Laviathan~flamme~0.10~4~Une montagne a voulu voir du pays.~forteresse|taureau|421,f72,643,fe4,fb3|ba|lave|dp:2:f cb:1 es:1.1:f crete:1:f|roche large:1.1
Chatspectre~chat~26.23~4~Demande à sortir. À travers le mur.~svelte|felin|bcf,79e,eef,348,adf|vd|bottes|or:1.4 qh:1.8:f cri:v:.7|gelee
Piquoursin~brosse~50.12~2~Ne fait pas de câlins, sur avis médical.~mine|lisse|649,96c,98c,f5f,b8f|ba||aig:20:1:b8f|pic:.6
Floradryade~fleur~33.1~3~Fait éclore les murs les plus gris.~sylphe|lisse|5a4,e5a,9d6,fe4,f8b|vd|bottes|cri2:l:1.5 al4:1 em:1 poi:.8:l|
Ovniambule~parapluie~22.18~3~Vient en paix. Repart avec une vache.~soucoupe|vide|99b,557,ccd,5ff,6df|pe|||metal
Gluantenne~brosse~12.15~1~Capte la musique avec sa bave.~slime|lisse|6d4,3a3,bf8,132,9f6|vd||an:1.6 bul:8|gelee
Longombre~escalier~22.26~4~Si grand que son ombre arrive hier.~ombre|vide|214,53b,437,fff,b8f|ba||hal:1.7:b8f ten:8:1.3 orb:.8:1|
Portanneau~porte~10.21~5~Derrière lui, un endroit. Personne n’en est sûr.~portail|vide|777,585,aa9,5ff,5ef|va|||roche
Crisguêpe~cristal~13.11~3~Son dard vaut plus cher qu’une bague.~guepe|insecte|56b,aaf,99e,5ff,aaf|bm|taille|dc:1.3 ai:1.4 qn:1:g es:.8:g|verre
Braisouriant~bougie~0.20~2~Trop content d’être là pour s’éteindre.~follet|lisse|f72,fc3,fd6,421,fe5|vd|dos|ten:4:.7|
Pincegarde~outil~18.27~2~Range tout. Même les gens.~tripode|ecran|ccd,557,eef,5df,8af|bm|taille|gri dca:.6|metal
Baudrœil~evier~50.7~3~Un seul œil, et il te dévore déjà.~poisson|gueule|37a,c36,8bd,fd4,f57|bm|dos|yt dv:1.2 an:.8|
Nuéecube~de~18.21~4~Douze cubes, une seule opinion.~nuee|lisse|48b,8bf,cdf,fff,6cf|vm|||verre
Cuivrailé~cuivre~6.9~2~Oxyde les nuages en passant.~rapace|bec|b63,842,eb8,5df,fa5|vm|taille|ap:1.6:b crete:1:q gri:.8|metal
Longcouazur~robinet~4.23~2~Boit au troisième étage sans l’ascenseur.~lezard|serpent|457,238,79b,fd4,7bf|vn|dos|dp:.6:q|cou:2 jambe:1.2
Rosacèpe~champignon~34.33~1~Refuse de finir en omelette.~bosquet|lisse|c26,f8b,edc,fd4,f9b|vn|||
Golemgemme~bijou~11.32~5~Chaque facette raconte une dispute.~colosse|vide|36a,e54,8bf,fff,7df|bm|taille|dc:1.5 es:1.6:g cx:1.6 coe|verre bloc fac:2
Corvenèbre~cendre~7.9~4~Ses plumes ont mangé la lumière.~chiro|bec:1.2|223,436,335,f5f,96f|bm||ap:1.6 cri:v:1.2 qp:5:1 poi:.6:v|
Écharpeline~corde~8.9~2~Longue, douce, et beaucoup trop curieuse.~boucle|lisse|ccf,99e,fff,55c,bbf|vd|dos|cr:.8 qn:1:v|
Pétalopus~fleur~33.50~3~Huit tiges, zéro vase.~pieuvre|fleur:9|5a4,e47,9d6,fd4,f7a|vm|taches|cri2:l:1.2 em:.9|
Tankarapace~casserole~27.32~3~Blindage renforcé, moral fragile.~forteresse|heaume|445,da4,778,fd4,fc5|bm|taille|db:1.2 dca:1.1 pla|metal
Glacervin~glace~5.23~3~Ses bois fondent s’il rougit.~svelte|biche|adf,6af,eff,38e,bef|vd|pois|cbo:2.1:bdf qh:1:p cri:p:.8 dp:.5:g|
Boxcactus~ballon~1.40~2~Ses gants piquent. Le règlement n’en parle pas.~brute|crapaud|5a3,f82,9d6,231,fa4|vm|raies|mfl:1.3 fan:8:1:f82 aig:16:.8|
Génianneau~bijou~26.21~3~Trois vœux, plus la livraison.~follet|canard|38b,9df,8cf,fff,adf|vm|dos|orb:1:2 ten:4:.8|gelee
Pourprœil~grillage~50.7~2~Il t’a vu tricher aux cartes.~pieuvre|oeil:1.35|526,83a,a5c,fd4,f8a|vm|pois||
Pointazur~cristal~11.5~1~On l’a planté là. Il a repoussé.~amas|lisse|58c,adf,cef,fff,9df|vm|||verre
Chevacrabe~chaine~50.27~3~Marche de côté, par stratégie.~crabe|heaume|c23,322,f65,fd4,f43|bm|taille|es:1.3:b ct:1 dp:.9:b|metal pince:1.4
Pâleméduse~serviette~50.26~2~Propre, sainte, et un peu humide.~meduse|lisse|bed,7ca,eff,264,dfa|vd||hal:1.6|gelee
Pyrhéon~flamme~0.8~4~Un coucher de soleil qui refuse de se coucher.~rapace|bec|f83,e42,fd5,fff,fe5|bd|flamme*|af:1.9 qp:9:1.7:f crete:1.3:f cri:f:.8 hal|
Renocturne~ciel~23.7~4~Ses taches s’allument quand il ment.~svelte|renard|235,49e,457,5df,5cf|vm|anneaux*|or:1.6 ai:1 qf:1|
Boisgorille~bois~24.23~3~Fait pousser des bananes par la pensée.~brute|lisse|964,4a3,db8,fd4,8d4|vd|bottes|fan:18:1.2:4a3 es:1.4:l em:1.2|ecorce large:1.15
Nuagemme~ciel~46.11~3~Pluie de diamants, ce soir, sur ton balcon.~orage|lisse|bcf,48e,fff,fff,6cf|vm|dos||pic
Orcazur~bain~50.23~3~Remplit la baignoire. Il ne reste plus d’eau.~baleine|lisse|135,49d,eef,5ff,5df|vm|dos|dv:.9|crocs
Sablinot~horloge~43.28~4~Perd son temps. Le retourne. Recommence.~sablier|lisse|754,c94,dcb,5df,fb4|vm|taille||
Boulinox~metal~6.27~1~Roule. C’est tout. Ça suffit.~mine|lisse|889,556,bbc,fd4,ccd|bm|taille||metal pic:.34
Tentasorcière~balai~21.50~4~Remue huit potions à la fois.~robe|lisse|62a,b4d,95c,f8f,d6f|bm||cri2:n:1.3 ten:8:1.2 sor frag:1:f:5|
Panthérule~feurouge~14.12~4~Passe toujours au vert.~svelte|dragon|6d3,363,af7,fff,af4|bm|bottes*|cr:1.5 dv:.9:e ql:1.4:a es:.8:e|
Téloclope~tele~38.18~1~Passe la nuit devant lui-même.~robot|ecran|345,29d,679,5df,5cf|pm|dos|an:1.2 hp:1|metal tete:1.35
Magmatroce~four~0.10~4~Recette : une montagne, vingt siècles à feu vif.~colosse|citrouille|421,f82,643,fe4,fa3|ba|lave|cri2:f:1.3 dp:1.4:f es:1.2:f|roche fac:2.3 large:1.15
Paonneige~plume~9.8~4~Déplie sa queue, et la pièce est trop petite.~rapace|canard|eee,dbc,fff,c46,fcd|vd|bottes|qp:13:2 ap:1 crete:.9:v|
Croquetige~legume~1.12~1~Un légume qui mange les enfants. L’inverse, enfin.~plante|machoire|5b3,c26,af7,fd4,f58|bm|pois|fan:14:1.2:5b3 ten:4:1|
Ferrogolem~outil~6.32~3~Rouille à la moindre émotion.~colosse|mecha|876,b64,a98,5df,fa5|bm|taches|pla:1.2 dr:1 es:1:q|metal bloc
Violedrake~vitrail~14.11~4~Trop petit pour faire peur. Essaie quand même.~dragon|dragon|636,b6f,c9e,f8f,d8f|bm|dos|am:1.3 cr:1.2 dp:.9:g qn:.9:g|cou:.8 t:.9
Yackfroc~tapis~23.47~2~Tellement de poils qu’il a perdu ses pattes.~trapu|taureau|889,334,ccd,fc4,99b|vm|dos|ct:1.4:334 bar:1.3:p cri:p:1.6|poil:2 large:1.15
Rosevent~montre~21.32~5~Indique le nord, le sud, et tes regrets.~rosace|oeil:.85|b83,642,fe9,fd4,fe8|va|||metal halo
Papigivre~glace~13.5~3~Un battement d’ailes, et l’été s’excuse.~papillon|insecte|38b,6cf,bef,fff,aef|vd||an:1.1|verre
Bélierbas~vetement~23.15~1~Compte les moutons noirs. Il y en a un.~trapu|taureau|eee,223,fff,fc4,ccd|vm|bottes|cb:1.8:223 cri:p:1.8|poil:2.2
Tortuazur~seau~4.10~1~Transporte sa piscine sur le dos.~tortue|serpent|37a,59c,9ce,fd4,6cf|vn|taille|pla:1.2 dch:.7|
Violampignon~champignon~34.12~3~Sa famille prend toute la place.~bosquet|lisse|82b,d7f,ee9,fd4,e9f|vm|||
Noirmagma~cendre~0.27~4~Refroidi en surface. En surface seulement.~brute|heaume|211,f43,433,fd3,f63|ba|lave|es:1.5:q dp:1.2:q ct:1.1:q|roche fac:2.2 large:1.15
Lapixel~telecommande~18.23~2~Saute les pubs.~assis|rongeur|eef,558,fff,5df,8cf|pn|taille|ol:1.8 coe:.8|email
Gluhydre~egout~12.7~3~Ses bras poussent plus vite que ses excuses.~slime|vide|7d2,384,cf8,ff4,af4|be|runes*|ten:8:1.4 cri2:n:1.2|gelee
Vouivrouge~cuir~14.7~4~A mis la nuit en feu, par politesse.~dragon|bec|222,d23,543,fd4,f43|bm|bottes|ap:1.7:f cr:1.3 qn:1.1:f crete:1|cou:1.2
Filanuage~fumee~26.9~1~Une écharpe qui a pris le vent.~boucle|renard|dde,aac,fff,65c,ccf|vd|dos|or:1.2 qn:1.5:p|
Cornebronze~statue~32.27~4~Le bronze lui va. Personne n’a osé dire l’inverse.~trapu|taureau|543,da5,a87,fd4,fc6|bm|taille|ct:2.2:o cn:1.3:o es:1.4:b pla:1.2|metal large:1.25
Givrarbre~neige~5.24~4~Ses feuilles tintent quand on ment.~arche|lisse|6bf,9df,eff,fff,8ef|vn|||verre givre
Azuréline~bain~50.4~1~Prend son bain depuis ce matin.~meduse|lisse|38d,8cf,bef,124,adf|vd|pois|par:.6|gelee
Étoilinel~bijou~11.22~3~Est tombée du ciel. Refuse d’y retourner.~amas|lisse|75c,a8f,dcf,fff,b8f|vm|||verre
Triœil~photo~18.38~4~Surveille le frigo. Dénonce tout le monde.~prisme|oeil:1.1|99b,557,dde,fb3,f93|vm|||metal
Limierrouge~cuir~23.0~2~Suit une odeur depuis trois ans. C’est la sienne.~coureur|canin|222,d23,543,f43,f34|bm|eclair|or:1.5 dp:.8:q ec:d23|fac:2.6
Orbiterre~ballon~22.0~3~Une planète avec des opinions.~planete|lisse|37a,f83,adf,fd4,6df|vd|taches|frag:1.1:q:5|tour:1
Neufnuages~canape~23.46~5~Neuf queues, neuf coussins, aucun remords.~fauve|renard|eef,ccd,fff,e46,dde|vd|dos|qr:9:1.9 or:1.3 cri:p:1.4 co:e46|poil:1.2
Spirombre~wc~22.21~4~Ne jamais demander où ça va.~vortex|vide|527,d4b,b8f,f8f,f5e|bm|||
Bronzobot~statue~18.32~2~A gagné une médaille. C’est lui.~robot|heaume|a74,643,db7,5df,fc6|bm|taille|es:1.1:q pla:.9 coe:.8|metal large:1.15
Tourbidrac~fontaine~4.14~4~Se mord la queue pour voir si c’est lui.~boucle|dragon|27c,6df,bef,fff,7ef|bm|flamme|cri:l:1.4 dv:1.4:l qn:1.4:l cr:1.3 bul:6|gelee
Roigoudron~beton~7.32~4~Sa couronne flotte. Lui, non.~suaire|vide|214,539,437,f6f,b4f|bm||cou:1.4 ym:4 ten:6:1|large:1.15`.split('\n').map(l=>l.split('~'));
/* ils entrent dans le bestiaire avec leurs vrais types ; les corps sont posés après, dans formes.js */
function neufs(slug,SUJ,st01,SP,COD){NEUFS.forEach(([n,sj,el,r,d],i)=>{const k=slug(n),Q=SUJ[sj],e=el.split('.').map(Number),f=st01(900+i,23)*.3;if(!Q)throw Error('sujet '+sj);if(SP[k])throw Error('deja '+n);r=+r;SP[k]={n,el:e,be:e,r,e:e[0],hp:.9+r*.05+f,at:1.06+r*.05+.3-f,m:i%3,d,su:[sj],pl:[Q[2]],ma:[Q[1]]};COD[k]='quad.0.nul.'+r})}
