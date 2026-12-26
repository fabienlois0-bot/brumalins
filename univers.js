/* ================ les personnages de la culture : une image reconnue à la caméra → un monstre à nous ================
   la ligne n répond à l’image n de la table de l’œil (modele/noms.bin)
   nom|types|rareté|corps.tête ou +silhouette|peau,museau,haut,bas,souliers,gants,yeux|habits */
/* ce qu’on dit d’eux, dans le même ordre */
const UNP={J:`Plombier. La princesse n’est jamais dans le bon château.
Il casse tous les pots de la maison, personne ne dit rien.
Il veut tous les attraper. Il en a oublié trois dans la machine.
Il court. Il ne sait plus après quoi.
Il emprunte des voitures. Il ne les rend pas.
Il a braqué un train. Il voulait juste un sucre.
Il a tapé un arbre à la main pendant quatre jours.
Il saute du bus, construit une tour, puis danse dessus.
Il recharge son arme même quand il fait ses courses.
Il simule une faute dès qu’on lui dit bonjour.
Son épée pèse plus lourd que ses problèmes.
Il a glissé une plante verte dans son inventaire. Il n’a plus de place.
Un carton ? Quel carton ? Il n’y a pas de carton.
Huit anneaux, un casque, aucune idée de son vrai visage.
Il appelle tout le monde « mon garçon ».
Il a des champignons sur la tête et n’aime pas en parler.
Si un pont tient debout, il va marcher dessus.
Deux pistolets et zéro respect pour les vieux vases.
Il saute d’un clocher dans une botte de foin. Tous les jours.
On le paie pour chasser des monstres. Il préfère les cartes.
Il a pris une flèche. Il en parle encore.
Il sort de l’abri 111 fois par jour vérifier la météo.
Il est mort. Il recommence. Il est mort.
Il était sans éclat, maintenant il a un arbre d’or.
Chapeau haut, lune basse, bonne chasse.
Il jette des boules de feu et rate ses crêpes.
Il t’attrape de loin et te demande de venir ici.
Son père l’a jeté d’une falaise. Ambiance.
Il a mangé trop de fruits. Il tourne sur lui-même depuis 1996.
Petit, violet, et persuadé d’être un gros dragon.
Il a perdu ses bras et ses jambes. Il gère.
Il avale ce qu’il aime. Il aime tout.
Sous le casque, une surprise. Personne ne devine.
Quelqu’un a volé ses bananes. Il y a des tonneaux partout.
Il te doit une maison. Enfin non, c’est toi.
Il repeint ta rue et appelle ça un sport.
Il prend le pouvoir de ceux qu’il bat. Il a battu un grille-pain.
Un fouet, un château, une dent contre tout le monde.
Il y a du brouillard. Il y est pour quelque chose.
Waka waka waka waka.
Il attend la longue barre depuis 1984.
Il descend d’une ligne. Puis d’une autre. Panique.
Les démons ont peur du noir à cause de lui.
Un pied-de-biche, aucun mot, un beau diplôme.
Le gâteau est un mensonge.
Il fonce au point B. C’était le A.
Il recule de trois secondes dès qu’il dit une bêtise.
Il crie le nom de son chef avant de mettre la table.
Il cligne de l’œil et ton butin a disparu.
Il a besoin de plus de cristaux.
Il a dit « dernière partie » il y a neuf heures.
Il est derrière toi depuis le début.
Il descend en rappel pour aller chercher le pain.
Il parle une langue bizarre et a perdu l’échelle de la piscine.
Wololo. Tu es dans son équipe maintenant.
Encore un tour. Juste un. Il est 5 h.
Il dit « ouf » et tombe en morceaux.
Il était dans la salle électrique. Il jure que non.
Il court dans des portes et la moitié sont fausses.
Une voiture qui joue au foot. Elle s’élève d’un coup.
On l’a mis dans un lance-pierre sans lui demander.
Doux, sucré, et il te réclame une vie de plus.
Il lance des troupes. Il attaque ton buffet.
Son jardin est très bien gardé contre les morts.
Il a signé un papier avec quelqu’un de louche.
Petit, vide à l’intérieur, très poli.
Il est plein de détermination et de ketchup.
Il connaît l’anniversaire de tout le village.
Il a creusé chez lui. Il a trouvé un dieu.
Il tombe mille fois et respire un grand coup.
Il quitte la maison de son père. Encore.
Il pleure très fort, et ça fait mal.
Il bouge dès que tu ne regardes plus la caméra.
Il rebondit, il sourit, il lâche deux pièces.
Il a une clé géante et beaucoup trop d’amis.
Il a volé ton cœur. Avec un mot d’excuse.
Il porte ce qu’il chasse. Il chasse beaucoup.
Il tue des démons avec du style et une pizza.
Le temps ralentit quand il se recoiffe.
Un androïde qui se demande pourquoi.
Il fore, il gronde, il suit une petite fille.
Il finit de régler deux trois trucs, puis il revient.
Il démonte tout pièce par pièce, surtout ce qui bouge.
Il a une tronçonneuse au bout de tout.
Il a 87 millions d’objets et aucune poche.
Il connaît la définition de la folie.
Tout est branché chez lui, sauf la prise.
Il livre un colis à pied. Trois pays plus loin.
Il chasse des machines et répare le grille-pain.
Le vent lui indique la route. Il la perd.
Il est si grand qu’il faut grimper pour lui parler.
Il répare tout avec une clé, même les disputes.
Il ne vole que les voleurs. Il y a beaucoup de voleurs.
Il est moitié sage, moitié tempête.
Il joue de la guitare avec cinq boutons.
Il danse. La télé lui a mis « parfait ».
Il freine une seconde trop tard depuis 25 ans.
La police le suit. Il a mis un aileron.
Il aspire des fantômes en tremblant des genoux.
Il suit le premier venu, même sous l’eau.
Il a une énigme pour toi. Il a toujours une énigme.
OBJECTION ! Pardon, il voulait juste le sel.
Il économise des vœux. Il a encore perdu le 50/50.
Il a renversé son sablier. Il recommence sa phrase.
Il a un lance-roquettes et aucune visée.
Il pose une bombe et se coince tout seul.
Il a six points d’action et les utilise pour râler.
Il a un petit imperméable et très faim.
Il gagne au tennis depuis son canapé.
Il a oublié de construire les toilettes.`,
F:`Il respire fort. Même au cinéma.
Il a raté le train et foncé dans le mur.
Il a marché trois films pour jeter une bague.
Les portes, il sait les ouvrir maintenant.
Deux notes de musique et la plage est vide.
Il veut juste passer un coup de fil. Très loin.
Il y avait de la place sur la planche.
Il branche sa tresse partout. Même sur le frigo.
La cuillère n’existe pas. Il mange sa soupe avec les doigts.
Il a dit qu’il reviendrait. Il est revenu cinq fois.
Dans l’espace, personne ne l’entend mâcher.
Il est là. Si, là. À gauche de l’arbre.
Il est en retard, mais pour hier.
Il aspire des fantômes et oublie la poussière.
Il déteste les serpents. Il en a plein sa douche.
Son nom est Nard. Smoki Nard.
Il te fait une offre. Dis oui.
Il présente son petit copain à tout le monde.
Un milk-shake à cinq dollars. Il s’en remet mal.
Il est très riche et il s’assoit sur des gouttières.
De grands pouvoirs, et un loyer en retard.
Il enlève ses lunettes et plus personne ne le reconnaît.
Il y a un autre petit bout après le générique.
Il descend l’escalier en dansant. Il en a raté une.
Il a chanté, et toute la rue a gelé.
On l’a tenu au-dessus d’un rocher. Il a le vertige.
Dès que tu fermes la porte, il range ta chambre. Mal.
Dehors, c’est chez lui. Dedans aussi.
Son père a traversé l’océan. Lui, il jouait.
BA-NA-NA. Voilà, tu connais toute sa langue.
Il attend le bus sous la pluie. Le bus est un chat.
Il t’offre de l’or. Dis non merci et recule.
Il est monté tout en haut pour la vue.
Il fait ses courses en ville. En passant à travers.
Il a un ballon pour toi. Prends plutôt l’escalier.
Il n’a pas trouvé la sonnette de la salle de bains.
Il demande quel film d’horreur tu préfères. Raccroche.
Il marche. Toi tu cours. Il arrive avant toi.
C’est le jour où tu as failli l’attraper.
Il a crié un prénom et couru dans l’escalier.
Pour lui, le plus important, c’est la famille.
Il roule dans le désert avec une guitare qui crache du feu.
Pouce en l’air, pouce en bas. Il attend.
Ssssplendide ! Il a arrêté une balle avec les dents.
Ses parents l’ont oublié. Il a commandé une pizza.
Roi des citrouilles, il a voulu faire le père Noël.
Garé devant chez toi, il écoute tout.
Ne dis pas son nom trois fois. Deux, ça va.
Il crie pendant trois épisodes, puis il frappe.
Il court les bras en arrière. Il se croit rapide.
Il ne sait pas nager. Il a choisi pirate.
Le voisin mesure soixante mètres. Il n’a pas de pantalon.
Il porte sa petite sœur dans une boîte. Elle mord.
Il a noté ton prénom. Il l’a mal écrit. Ouf.
D’oh ! Le donut est tombé côté rose.
Il dit quelque chose. Personne ne comprend. Il meurt.
Vingt minutes, une planète, et il est rentré pour le repas.
Prof de chimie. Il ne faut pas ouvrir sa caravane.
L’hiver vient. Il a sorti la doudoune en août.
Elle ouvre la porte sans se lever. Et parfois un autre monde.
Un, deux, trois… Tu as bougé.
Il a un plan. Le plan est très compliqué.
Il est prêt ! Il vit dans un fruit au fond de l’eau.
Il marche. C’est tout. Onze saisons.
Elle a souri une fois. Il a plu trois jours.
Il est reporter. On ne l’a jamais vu écrire.
Une gorgée de potion et il déménage un rempart.
Il siffle à la barre d’un petit bateau.`,
M:`Il avance en reculant. Le trottoir s’allume.
Il a demandé au public de chanter. Le public chante encore.
Ils sont quatre dans un seul costume. Ça se dispute.
Un cochon volant. Le solo dure onze minutes.
Il a un pull troué. C’est le pull le plus propre.
En short, sous l’orage, avec une guitare branchée.
Il dort avec un marteau. Le lit, non.
Il tire la langue depuis 1962. Elle est fatiguée.
Plus fort, plus vite, plus tard. Il a raté le bus.
Il n’existe pas vraiment. Il a trois disques d’or.
Tout ira bien. Il l’a chanté à un contrôleur.
Ses hanches ont été interdites à la télé.
Il vient de l’espace. Il a gardé les chaussures.
Elle change de look entre deux phrases.
Il pleut violet chez lui. Il a fermé les volets.
Il crache du feu avant de dire bonjour.
Mort depuis 1980. Encore en tournée.
Il a dit onze mots pendant que tu lisais celui-là.
On le croit parti. Il sort un disque tous les ans.
Plus d’argent, plus de soucis. Il a gardé l’argent.
Il a écrit trois chansons sur un message non lu.
Il t’arrache le micro. C’était ton anniversaire.
Il a mis un parc d’attractions dans un album.
Elle chuchote. Toute la salle a peur. C’est voulu.
Treize bracelets, douze ex, onze albums.
Toute la ruche se lève quand elle entre.
Elle a porté une robe en steak. Le chien l’a suivie.
Elle brille sous la pluie. Le parapluie est pour toi.
Il est aveuglé par les phares. Il danse quand même.
Un lapin en vacances. Il n’est jamais rentré.
Ils sont sept. Tes oreilles, elles, sont deux.
Il t’a donné un bracelet qui clignote. Tu l’as gardé.
Il danse comme un pantin et demande où est ton père.
Trois consignes de sécurité. Il en a brûlé quatre.
Quatre accords, deux minutes, un blouson.
Il est arrivé au concert trois heures après la fin.
Il a essayé si fort. Et il est arrivé si loin.
Il joue de la basse torse nu, même à la mairie.
Ils sont neuf. Personne n’a payé l’addition.
Reine de la danse. Dix-sept ans depuis cinquante ans.`,
B:`Il a bu trop vite. Il attend le rot du siècle.
Il n’est pas le premier choix. Il le vit très bien.
La machine à glaces est en panne. Elle est toujours en panne.
Il porte une couronne en carton. Il exige qu’on s’incline.
Onze épices. Il en a oublié une, il ne dira pas laquelle.
Elle a écrit ton prénom sur le gobelet. Faux, bien sûr.
Il l’a juste fait. Personne ne sait quoi.
Trois bandes. Il est accroupi sur un muret.
Il saute par-dessus tout. Surtout par-dessus la file.
Il mord, mais avec un pull sur les épaules.
Sa valise a une valise.
Sa ceinture coûte un scooter. Son pantalon tombe quand même.
Une goutte derrière l’oreille. Il ne porte rien d’autre.
Il vend une brique. Il en vend vraiment une.
Équipé pour l’Everest. Il attend le bus 42.
Il est tout neuf. Son successeur aussi.
Il télécharge une mise à jour. Encore 4 %.
Il a un bruit de ventilateur, mais un grand cœur.
Il se joue debout, assis, couché. Il a mal au pouce.
Il est par terre dans le noir. Ton pied le cherche.
Ses jambes se plient ensemble. Il monte mal les marches.
Il a des ailes. Il n’a pas dormi depuis mardi.
Il a trois griffures et quatre rendez-vous à 3 h du matin.
Un seul doigt dans le pot. Puis la main. Puis lui.
On le tourne, on le lèche, il porte plainte.
Il fond dans la bouche. Il aimerait éviter.
C’est beau la vie. On lui a mangé une oreille.
Le jouet est cassé. Il a gardé la notice.
Quand il a commencé, il ne s’est plus arrêté.
Le cheval est sous le capot. Il y en a huit cents.
Ses portes s’ouvrent vers le haut. Surtout au parking.
Même phare, même dos, depuis soixante ans. Il est parfait.
Il ne met pas son clignotant. Il ne sait pas où il est.
Il a une étoile sur le front. Elle vaut une maison.
Il se conduit tout seul. Il s’est perdu tout seul.
On l’entend deux heures avant qu’il arrive.
Il est monté. Il reste quatre vis. Il a peur.
Commandé hier, livré avant-hier.
Tu es toujours là ? Il s’inquiète.
N’oublie pas la petite cloche. Il est très sensible.
Il fait la même danse depuis quinze secondes. Pour toujours.
Son repas est froid, mais la photo est belle.
Il disparaît dans dix secondes. Neuf. Huit.
Et maintenant, une pub. Il s’excuse.
Il sait tout. Même ça.
Il donne l’heure à ceux qui le méritent.
Il a marché sur la Lune. Il a laissé des miettes.
Il saute si haut qu’il redescend demain.
Il rêve plus grand. Il dort jusqu’à midi.
Son jean tient debout tout seul. Il le lave en juin.
Ses lacets sont défaits depuis le collège.
Il est laid et confortable. Il le sait.
Elle a eu deux cents métiers. Elle a une seule maison, rose.
Il roule sur le mur, sur le chat, sur la grand-mère.
Elle n’a pas de bouche. Elle n’en pense pas moins.`};
const UND={J:0,F:110,M:178,B:218},UNI={J:`Tuyaubert|34,44|6|+hedge.0.nul|c07a48,f8d8b0,d8332e|cham:d8332e:fff8ec salo:2a4ad8:f0c040 gant:f8f8f4 cle:c8d0d8 mous:2a1a14:1
Sylverbe|1,27|6|+renard.0.nul|d89a48,fff0d8,3f8f3a|bonn:3f9f3a:2e6e2c vest:3f9f3a:f0c050 epee:dfe8f4:3a5ad0 boucl:2a4ab8:e0c050 embl:tria:f0c030
Capsulin|16,23|6|+baudruche.0.nul|e8302a,f8f8f4,22242a|bol:f8f8f4 stri:1a1c22:1 embl:rond:f8f8f4 casi:e8302a:f8f8f4 eclf:ffe04a
Turbérisson|9,3|5|+hedge.2.epines|2458e8,f8d0a0,e8302a|gant:f8f8f4 anne:f0c030 eclf:7ae8ff gog:f8f8f4:2458e8
Braquobra|36,32|6|+cobra.0.nul|3a9a4a,f0d8b0,f0b83a|casi:22262e:22262e lun:16181e chai:f0b83a bill:6ab870
Chevaurien|28,27|6|+destrier.0.nul|5a3422,e8c8a0,c8281e|cow:3a2418:c8a060 ech:c8281e:8a1a14 pist:8a8f98:c8a060:2 lass:c8a878 cein:3a2418:d0c0a0
Cubozar|10,24|6|+mimic.0.nul|5aa83a,8a5a38,3a2a1c|cube:6ac84a:7a5236:4a9a2a pioc:4ae0d8:7a5236 vol:6aa84a:8a5a38:8
Parachouette|51,27|5|+owl.2.nul|7a4ad8,f0e4ff,f0c030|parap:4ac8f0:f8f8f4 pioc:c84af0:f0c030 sac:4a7a3a:8ac04a
Rhinocible|27,6|5|+rhino.0.nul|5a5e3e,a8a478,3a4030|mil:4a5038:3a4030 nuit:7aff5a vest:3a4030:6a7050 fusi:2f332e:7aff5a pein:22261e
Dribblope|40,51|5|+cerf.1.nul|c88a4a,fff0d8,2aa84a|num:f8f8f4 vest:2aa84a:f8f8f4 ball:f8f8f4:22242a:pied fron:f8f8f4
Cristalépic|11,27|5|+heron.0.nul|f8d030,fff4b0,f08a2a|gros:c0ccd8:5af0c8 cris:7ae8ff epa1:8a94a8:c8d0dc flot:7ae8ff:c8f8ff
Virulard|12,45|5|+raptor.8.nul|8aa890,c83a3a,a82a3a|parap:d8242a:f8f8f4 tent:a82a3a:e07a6a:4 fiol:4ae05a cost:f0f4f0:c8302a:0
Cartomouflage|25,7|5|+serpent.0.nul|5a6a5a,c8c8a0,2a3a4a|cart:c89a62 fron:2a3a4a cach:1a1c20 cica:c8d0d8 pist:3a3c44:7ae0c8
Annélarque|22,27|6|+automate.13.nul|4a7a3a,2f4a2a,f0b83a|casq:4a7a3a:2f4a2a epau:4a7a3a:2f4a2a:1.3 fusi:4a4e54:5ac8ff viso:f0a02a:2f4a2a anne:9ad8ff
Cendrolosse|0,27|6|+ours.0.nul|e8e0d8,f8f4ee,b8241c|raie:c8241c barb:4a2418:1.2 hach:b8d8e8:5a4428:g pagn:7a2a1c:c8963a brac:c8963a epau:8a6a40:5a4428
Mycolière|34,24|5|+cerf.6.nul|b8926a,f0d8b8,e0903a|cham:e0903a:f8e0a0 pous:5a8a3a sac:5a6a4a:8a7a50 arc:7a5236:d8c8a0 guit:a8682a:5a3018
Grimpelion|24,32|4|+felin.0.nul|d0a060,f4e4c8,7a4a28|crin:6a4528:1 coll:c8a050 lass:c8a878 torc:8a6a3a cein:5a3a20:c8a050 pist:8a8f98:7a5230
Archéopette|10,28|5|+raptor.2.nul|4ab0a0,f0d0a0,7a4a28|tres:5a3018:2fa0a0 lunr:3a2a20 sac:7a5230:5a3a20 cein:4a3020:c8a050 pist:8a8f98:f0b83a:2
Capuchaucon|9,36|5|+phenix.0.nul|f4f0e8,ffffff,c8302a|capu:f4f0e8:3a2a28 cape:f4f0e8:c8302a cein:c8302a:d0d4d8 grif:e8eef4:.8
Loupotion|21,23|6|+loup.1.nul|d0d0cc,f8f8f4,3a3a44|crin:f8f8f4:1.1 epee:e8eef6:c8a050 gros:c8d0dc:8a8f98 chai:c8d0d8 fiol:ff8a2a raie:a83a3a
Cornefroid|5,14|6|+dragon.2.nul|4a5460,a8b4bc,7ad0ff|vik:8a929c:d8c8a0 hach:c8d8e4:5a5a60 poil:8a7a68 boucl:5a5a60:8a929c
Cafardium|12,6|5|+bug.0.nul|8a5228,e0a858,f0d030|vest:2a52c0:f0d030 stri:f0d030:1 mech:f8d84a ecr:1a3a1a:5aff6a embl:rond:f0d030
Braisombre|0,27|5|+loup.0.nul|4a4a54,9a9aa2,ff6a1a|gros:8a8a92:ff8a2a flam:ff5a1a:ffd070:.7 cape:3a2a28:6a2a1a boucl:4a4a50:8a8070:tour
Doraminier|32,24|6|+cerf.0.bois|e0b040,fff4c0,8a2a2a|aure:ffd860 laur:ffe88a cape:8a2a2a:d8b050 lanc:ffe88a:c8a040 flot:ffe88a:fff8d0
Lunichasse|7,23|5|+loup.3.nul|26242e,5a5a68,8a1c28|hdf:22202a:6a1c28 mant:2a2830:6a1c28 faux:b8c0cc:3a2a24 lamp:ffd07a bavo:4a1420
Poingtigre|40,0|5|+felin.1.nul|f08a2a,fff4e0,fff4e0|fron:d8282a gant:d8302a:f8f8f4 cein:16161a:16161a orbe:4ab8ff:e0f8ff stri:2a1a10:6
Givrenin|5,27|5|+lung.0.nul|2a7ad8,c8f0ff,f0c030|nin:16161c orbe:9af0ff:ffffff cris:9af0ff vest:16161c:2a7ad8
Tonnercogne|3,40|4|+quad.13.cornesb|8a2430,f0c8a0,f0d060|gant:d8302a:f0d060 aild:3a1c4a:8a1c4a:.9 eclf:ffe04a epin:f0d060
Tornapoussum|9,41|5|+quad.11.nul|f0761a,f8dca8,c83a2a|cret:c83a2a:1 gant:6a3a20 salo:3a5ac8:f0c040 pomm:c85ae0 flot:a85ad0:f0c040
Braséroc|14,0|5|+dragon.0.ailettes|8a3ad8,f8c040,f0a030|corn:f0b83a:1.1 aild:f8a030:f8d060:.8 flam:ff6a1a:ffe07a:.6 coll:ffb84a:ffe08a
Flottemain|20,9|4|+wisp.17.nul|8a3ac8,f8dcb8,f8f8f4|helic:f0c040 embl:rond:f8f8f4 ech:e0403a:f07a4a flot:c88af0:f0d060
Gobouffi|20,17|5|+frog.0.nul|ff8ab8,ffd0e0,e8305a|stel:ffe05a flot:ffe05a:ffd0e0 joue:ff5a7a
Orbitalys|22,18|5|+meduse.0.nul|4ad86a,c8ffb0,e8302a|casq:e8782a:c83a2a gog:5aff9a:e8782a cano:3a8a5a:5aff9a flot:ff5a4a:5aff9a
Tonnobo|41,23|5|+gorille.0.nul|6a3a20,e8b880,d82a24|crav:d82a24 bari flot:ffe04a:f0b83a
Feuillaison|1,49|5|+ours.1.nul|9a6638,f4dcb0,4aa85a|vest:4a9a8a:f0e8d0 pous:5ac84a bech:d8b050 sacd:e8d8b0:5aa84a crav:3a5ad0
Encrelin|50,47|5|+pieuvre.1.nul|ff5a1a,ffd0a0,3a5af8|cous:22242e:f0f040 fusi:f8f8f4:4af0c0 lun:16161c flot:3a5af8:ff5a1a
Pixarmure|18,3|4|+automate.0.nul|1a7af0,8ae0ff,f8d8b0|casq:1a5ad0:8ae0ff cano:1a7af0:ffe04a jet:2a6ac0:ffe04a vol:7af0ff:ffffff:6
Vampirouette|26,7|5|+vouivre.1.nul|2a1a2c,a82a3a,e8e0f0|croc cape:16121c:c81c2a:.7 coll:f0c030:c81c2a crin:e8e0f0:.8 gobe:c81c2a:f0c030
Brumasque|46,39|6|+ape.15.nul|a89888,c8b8a0,6a4a3a|pyra:7a4a3a:4a2a20 gros:8a6a5a:5a3a2a pagn:c8b8a0:a88a78 nuag:c8c8cc
Croquepoint|17,38|5|b.insecte|ffd81a,fff0a0,ffd81a,ffd81a,e0402a,f07a1a,2a1a1a|gueu:1 vol:fff8e0:ffd81a:8 fant:4ac8ff
Blocaille|16,38|5|+totem.0.nul|2ab8f0,f0d030,e0403a|cube:f0d030:4ac8f0:e0403a vol:4ac85a:f0a02a:9
Envahipix|22,38|4|+crab.0.nul|4af05a,c8ffc8,16161c|ant:5af07a:f8fff0 vol:5af07a:ff5a7a:9 orbd:ff5a7a cano:4af05a:f8fff0
Infernarque|0,27|6|+oeil.0.nul|c8241a,f0b080,4ac8ff|corn:f0e0c0:1.1 tron:c8302a:d8dce0 flam:ff5a1a:ffe04a:.7 flot:ff5a1a:ffb04a
Physicrabe|18,12|4|+crab.2.nul|e0a068,f8e0c0,f07a1a|lunr:22242a embl:cerc:ffa02a cle:c83a2a barb:6a4a34:.4 vest:f07a1a:3a3a40
Portaillon|18,29|5|+oeil.0.nul|f0f4f8,c8d0d8,3aa8ff|port:3aa8ff:ff8a1a embl:coeu:ff8ac0 ant:3a3a44
Flashibou|27,36|4|+owl.2.nul|7a7a52,d8c8a0,f0a03a|mil:4a5a3a:3a4654 vest:2f3a46:6a7a8a gog:ff9a3a:22242a bomb fusi:3a2a20:8a6a3a
Chronogerbille|43,9|5|+lapin.2.nul|f0a03a,fff0d8,5ae0ff|noya:5ae0ff gog:ff8a2a:f8f8f4 pist:f8f8f4:5ae0ff:2 aild:5ae0ff:f8ffff:.55 gile:7a4a30
Orcastral|27,21|6|+quad.4.nul|4a9a32,a8d070,8a2a24|epap:8a2a24:e8d8b0 hach:b8c4d0:8a2a24:2 pony:1e1a1c:1 pein:c8302a cein:5a3018:c8963a
Enfercorne|0,26|6|+dragon.3.cornesb|a81a10,ff8a3a,2a1210|corn:2a1210:1.7 flam:ff4a1a:ffd060:.9 epin:2a1210:ff7a2a grif:2a1210 aure:ff4a1a
Essaimante|13,22|4|+scorp.0.cornesb|6a3a8a,c86a3a,f0a0d0|epin:c86a3a:ffd0a0 flot:c8ff4a:f0a0d0
Rocapuce|21,36|5|+lapin.0.nul|f4f6fa,d8e8f8,3ab8f0|corn:7a5a3a:.6 lang:ff6a8a tres:3ab8f0:f0c040 fusi:4a4a6a:ff4ac8 stel:7ad0ff
Spectrelame|9,6|4|+renard.0.nul|2a3450,c8f0ff,4affd8|capu:22304a:4affd8 dagu:4affd8:2a3450 ech:ff4a5a eclf:4affd8
Sautérapace|9,18|4|+griffon.0.nul|c8402a,f0d8b8,3a4a4a|jet:c8302a:3a4a4a gog:ffb83a:3a3a40 vest:4a3a30:c8302a lass:e0e0e0
Plombille|49,1|5|+chat.0.nul|4a8ad8,f8dcc0,5ae05a|cris:3aff3a vest:f8f8f4:5ae05a stel:8aff6a embl:coeu:e0506a
Catapélican|10,27|3|+heron.2.nul|f0e8d8,ffffff,3a5ad0|cour:f0b83a:e0403a cape:3a5ab0:f0b83a lanc:c8d0d8 boucl:3a5ab0:f0b83a
Pharaonde|28,32|3|+sphinx.0.nul|e0b040,fff0c0,2a6ac8|nemes coll:2a6ac8:f0b83a bato:2ac8c0:f0b83a aure:ffe07a
Briquolin|16,31|5|+automate.17.nul|f8d02a,2a6ae8,3aa84a|hdf:16161a:c8302a embl:rond:f8f8f4 vol:c8302a:f8f8f4:6 plot:e8302a
Sabotalien|22,7|5|+penguin.17.nul|e0202a,e0202a,8a1218|sac:b0181f dagu:e8eef6 comp:e0202a:9ae4f8 viso:9ae4f8:2a2e38
Culbutou|51,16|4|+penguin.3.nul|ff7ac0,ffe0f0,4ac8f0|cour:f0b83a:4ac8f0 stri:4ac8f0:2 socl:4ac8f0:ffe04a flot:ffe04a:4ac8f0
Turbotame|35,40|4|+bolide.0.nul|f07a1a,2a4ae0,f8f8f4|ball:f0f4f8:3a6ae0 jet:2a4ae0:f07a1a
Grognepiaf|9,23|5|b.oiseau|d8302a,ffe8c8,d8302a,d8302a,f0a030,d8302a,f0a030|cret:a81c1a:.9 sour:1 lanp:1
Berlinguette|17,41|4|b.poulpe|ff6ab8,ffd0ea,ff6ab8,8a4ae0,8a4ae0,ffe04a,5ac8ff|fleu:ffe04a:ff8a2a flot:5af07a:ff8a2a stri:f8f8f4:3 bana:ff8ad0
Barbarousse|27,51|5|+hedge.4.nul|e8a070,f8d8b8,f0c030|mous:f0c030:2 cret:f0c030:.9 epee:c8d0d8:8a5a34:1.1 pagn:8a5a34:f0c030 brac:f0b83a
Tournezombe|1,26|5|+cactus.0.nul|5ab03a,c8e88a,8a7a5a|sole:f0c030:6a3a18 crav:c83a2a vest:6a4a34:e8e4d8 pous:7ae05a
Théotrique|30,0|5|+theiere.0.nul|f8f8f4,f8e8d8,e0403a|noeu:c8302a pail2:e0403a pont:f8f4ec gant:f8f8f4 orbd:5ac8ff
Carapâle|13,7|6|+mantis.0.nul|1c2030,3a4460,8ab0e0|masq:f8f4ee:16161c corn:f8f4ee:1.1 epee:e8f0f8:8a94a8:.95 cape:2a3a5a:5a78a8 flot:b8d8ff:ffffff
Osseplaisant|45,20|5|+fossile.0.nul|f8f6ee,f0ece0,2a6af0|vest:2a6af0:f0f0f4 orbe:4ae8ff:ffffff note:f8f4ea:4ae8ff embl:coeu:e8242a
Potagerbille|1,41|4|+bird.2.nul|f4e8d0,fff8ec,c83a2a|pail:f0d070:c83a2a salo:3a5ac0:f0c030 bech:b8c0c8 pous:5ac84a comp:ffe04a:f08a2a
Forajeur|2,10|4|+mille.0.nul|8a5ac8,c8a0f0,5af0c8|gog:ffd04a:6a4a30 pioc:c8a0f0:6a4528 lamp:ffb04a flot:5af0c8:c8a0f0
Cimélie|5,9|4|+cerf.2.nul|3a7ad8,f8dcc0,e0403a|crin:e8402a:1.4 ech:3aa07a sac:3a8a5a:f0c040 flot:ff4a5a:ffd0d8 poil:f8f4ec
Stygicendre|0,26|6|+cerbere.0.nul|2a1a24,e8602a,ff5a2a|laur:ff7a2a epee:ffb04a:c8301a:1.15 flam:ff5a1a:ffe07a:.4 cape:c8301a:7a1c1a:.7 epa1:e8dcc8:f0b83a
Larmoyot|4,7|5|b.elfe|f0c0a8,ffe0d0,f0c0a8,f0c0a8,f0c0a8,f0c0a8,3a3a4a|larm:1 flot:7ac8ff:d8f0ff fant:e8e0f0
Animaronge|18,26|6|+ours.0.nul|7a4a28,c89a62,16141a|hdf:16141a:3a3440 noeu:16141a micr:c8d0d8 cout dent
Gluanteau|4,21|5|b.grenouille|2ab0a0,a8f0e0,2ab0a0,2ab0a0,1a8a80,2ab0a0,e0403a|gout:2ab0a0:7af0e0 cour:f0b83a:e0403a epee:dfe8f4:3a5ad0:.8
Clavicœur|21,11|5|+chat.0.nul|22222c,f8dcc0,e8302a|orei:16161c:3a3a44 clef:c8d4e0:f0c030 embl:coeu:e0304a chai:c8d0d8 gant:f8f8f4 pics:c8a070:7:.9
Masquatre|7,47|5|+felin.0.nul|16161e,f8f8f4,f8f8f4|masq:f8f4f0:16121a mant:16161e:e01c28 dagu:e8eef6:c8202a aild:c8202a:16121a:.8 cart:e01c28
Traquosaure|14,45|5|+vouivre.0.nul|c83a1a,f0d8a0,3a2a2a|cran gros:e8dcc0:a83a2a epau:e8dcc0:8a5a34 poil:c8b090 flam:ff7a1a:ffe04a:.6
Démonicle|0,7|6|+loup.2.nul|f4f4f8,d8d8e4,d01c28|crin:f8f8fa:1 mant:d01c28:6a0e14 gros:c8d0dc:c8a050 corn:4a1418:.8 pist:c8d0d8:16161c
Papillombre|21,13|6|+papillon.0.nul|1a1424,8a2ac8,f0b83a|lun:16121c:f0b83a pony:16121c:1.6 pist:c8302a:f0b83a:2 levr:c8202a flot:c86aff:ffd0ff
Voilandroïde|18,8|6|+automate.1.nul|f0ece4,c8c0b0,16141a|band:16141a:3a3a44 robe:16141a:2a2630 kata:e8eef6:f8f4ea crin:f8f8f4:.7 comp:c8c0b0:ffb04a
Scaphandrill|50,6|6|g.scaph|8a7a50,c8a050,6a5a40,5a4a38,4a3a30,8a7a50,ffb03a|fore:1 aspi:6a5a40:ff9a3a epau:c8a050:5a4a38 bret:4a3424 flot:9ae8ff:d8f8ff
Astrocapite|22,27|5|+turtle.13.nul|22262e,4a525e,d8202a|raie:d8202a stri:d8202a:1 epau:2a2e36:c8202a:1.2 fusi:5a626e:5ab8ff orbe:5a8aff:c8e0ff viso:5ab8ff:2a2e36
Nécromineur|22,45|5|+echasse.8.nul|c89a80,8a4a3a,5affe8|epin:5affe8:ffffff cano:6a5a4a:5affe8 epau:8a6a4a:5affe8 viso:5affe8:8a6a4a
Rouagrogne|6,27|5|+ape.4.nul|6a5a4a,c8a078,c8302a|bana2:3a3a40 epau:4a5a6a:5ac8ff:1.4 tron:4a4e56:c8302a arm:4a5a6a:5ac8ff engr:c8302a
Bricolobo|18,39|4|+mimic.1.nul|f0c030,d8a020,16161a|embl:cerc:16161a ant:3a3a40:ff4a3a engr:8a6a3a bill:6ab870 lunr:16161a
Tropicroc|1,23|4|+croc.0.nul|3a9a5a,f0e0a0,e0302a|cret:16161a:1.1 pein:e0302a arc:7a5030:f0e030 coll:f0e0c0:c8302a flot:5ae0c8:f0e030
Néonpunk|18,36|6|+raptor.0.nul|22222e,f8e81a,ff2a9a|cret:ff2a9a:1.3 lun:16161c:4af0ff vest:f8e81a:16161c brac:8a94a4:4af0ff kata:4af0ff:ff2a7a
Colichéron|46,25|4|+heron.3.nul|3a4a5a,c8d8e0,ffb04a|cart:c89a62 lamp:ffb04a noya:7ae0ff anne:ffd060 capu:3a4a5a:2a3440
Tracérapteur|18,23|6|+raptor.5.plaques|c8d0d8,8a94a0,3ad0ff|tres:e84a1e:5ae8ff arc:c8d0d8:5ae8ff epa1:e8ecf0:5ae8ff eclf:3ad0ff jet:c8d0d8:3ad0ff
Sakurônin|9,27|6|+destrier.0.nul|e8e4d8,ffffff,c83a2a|coni:c8a870:2a2428 nin:1e2026 kata:e8eef6:f8f4ea cape:c8b8a0:c83a2a:.8 flot:e0502a:f0a04a
Colossève|10,1|6|+golem.13.nul|8a8474,5a7a3a,7ae8ff|epap:8a8474:6a6454 pous:5a8a3a embl:tria:7ae8ff nuag:c8c0a8
Boulonchat|44,22|5|+chat.0.nul|f0b030,fff0d0,8a4a2a|cle:e8c040 comp:c8d0d8:3ae04a gile:8a5a34 cein:5a3a24:e8c040 gog:7ae8ff:5a3a24
Ratonombre|7,32|5|+renard.0.nul|5a6474,d8dce4,2a5ab8|casq:2a5ab8:2a5ab8 band:22242c:3a3a44 croch:f0b83a coll:f0d040 cein:c8302a:f0b83a
Elfelin|21,8|4|+lung.1.nul|e8842a,f8e0b0,2a9aa8|pics:d8d060:9:1 gog:7ae8ff:8a5a34 comp:3aa89a:c8f8f0 epa1:c8a050 pist:c8a050:7ae8ff
Riffaucon|15,51|5|+phenix.0.nul|e0302a,f8d8a0,5af05a|cret:16161c:1.4 elec:e0302a:f8f4ea note:5af05a:ffd02a flot:4a8aff:ff8a2a
Dansoiseau|15,51|4|+heron.1.nul|ff3ab0,ffd0f0,f0f040|afro:7a2af0 lun:f0f040:f0f040 gant:f8f8f4 note:f0f040:4af0e0 socl:3a2ae0:ff4ac8
Vrombélier|35,40|5|+bolide.0.cornesb|2a4ad8,f8f8f4,e8302a|raie:f8f8f4 stri:f8f8f4:2 cour:f0b83a
Nitroquet|35,0|4|+griffon.0.nul|2ac85a,f0e030,16161c|casi:16161c:2ac85a lun:16161c jet:c8302a:8a929c flam:3a9aff:c8f0ff:.7
Aspiréole|26,44|4|+wisp.1.nul|f8f8ff,e0f0ff,5ae08a|casq:2a9a3a:2a9a3a:f8f8f4 mous:2a1a14:.9 aspi:c8302a:ffe04a lamp:ffe88a
Bourgeonain|1,22|4|+penguin.2.nul|e8302a,f8c8a0,5ac84a|pous:5ac84a:ff8ac8 flot:3a8ae0:ffe04a comp:f8d02a:5ac84a orbe:ffe04a:f8ffd0
Énigmatou|25,43|4|+chat.0.nul|a86a3a,f4dcb8,4a3428|hdf:3a2418:a83a2a cost:4a3428:f07a2a:0 livr:7a3a2a:f8ecc8 fiol:c8a050 lunr:16161c
Objectigre|25,8|4|+felin.2.nul|f0a030,fff4d8,fff4d8|cost:2a4ae0:f8f8f4:d8202a pics:16161c:9:1.05 vali:6a4228 eclf:ffe04a stri:2a1a10:6
Élémentaure|9,21|5|+destrier.0.licorne|f8f8fc,e8f0ff,7ae0ff|crin:7ae0ff:1.2 halo:4a5ac8 cape:3a4a9a:1a2050 stel:ffd060 flot:7af0c8:ff8a5a
Sablélan|43,28|5|+cerf.0.bois|c89050,f0dcb0,3a7ad8|ech:3a7ad8 dagu:e8c050:8a3a34 cape:3a7ad8:22488a:.7 flot:ffd870:fff0b0 nuag:e8c878
Lombricochet|2,51|4|+ver.0.nul|f08a8a,ffd0c0,ffe8d8|fron:c8302a cano:4a5a3a:ff8a2a pous:c8302a
Détonain|0,16|5|+baudruche.0.nul|22222a,3a3a44,ffb03a|mech:ffb03a casq:f8f8f4:f8f8f4 gant:ff6aa8 bomb stel:ffb03a flam:ff6a1a:ffe04a:.4
Œufyrion|14,32|5|+dragon.1.nul|3aa84a,f0e0a0,f07a2a|oeuf cape:f07a2a:8a3a1a:.7 mart:8a929c:c8a050 corn:f0e0c0:.8
Cirécureuil|7,37|4|+renard.0.nul|8a4a2a,f0d0a8,f0d020|capu:f0d020:16141a mant:f0d020:c8a81a lamp:ffc85a
Raquetton|40,31|4|+panda.0.nul|f8f8fa,2a2a34,3ab0e8|raqu:3ab0e8 ball:e0f040:c8d820 fron:3ab0e8 brac:3ab0e8:f8f8f4
Gratteciel|36,10|3|+totem.0.nul|8a9ab0,ffd86a,5a6a80|cour:c8d0d8:ff4a3a flot:ffe08a:8ad0ff`,
F:`Sabrinuit|22,7|6|+felin.17.nul|16161c,34343e,3a3a44|cape:16161c:4a0a0e lame:ff2a2a:1.2 coll:2a2a34:8a929c embl:cran:c8302a casq:0c0c10:2a2a34 cous:0c0c10:2a2a34
Hibougie|21,25|6|+owl.2.nul|8a6a4a,f0e4d0,a8202a|lunr:16161c foud:e8c03a ech:a8202a:f0c030 mant:1c1c26:7a1a22 bato:6a4428:ffe88a
Anneloup|32,23|6|+loup.0.nul|6a5a48,d0c0a0,f0c030|cape:3f6a3a:2a3e28 anne:f0c030:ffe88a dagu:7ad0ff:c8a050 crin:5a3a24:.8 embl:rond:f0c030
Fossilex|45,23|5|+raptor.5.nul|5a7a42,e8dca8,c8302a|pail:e8d8a0:8a5a2a ech:c8302a lamp:ffe88a stri:3a5a2a:4 oeuf
Mandiboule|50,4|5|+requin.0.nul|6a7e92,f4f8fa,c8302a|baki:c8302a:f8f8f4 note:c8302a:f8f8f4 flot:8ad0ff:ffffff
Doigtoile|22,20|5|+turtle.0.nul|9a7048,d8b088,ffb84a|capu:d8302a:8a1a1a orbe:ffb84a:fff0c0 cart:8a5a3a fleu:ff7ac8:ffe04a embl:rond:ff7a3a
Glaçoeur|5,50|5|+navire.0.nul|1c1c26,f8f4ec,d8602a|chai:2a5ad8:c8e8ff cris:c8f0ff nuag:e8f0f4 flot:c8f0ff:ffffff
Lianocyan|1,9|6|+felin.0.nul|2a7ad8,8ad8ff,7affd8|tres:16161c:5a3a24 stri:1a4a9a:6 raie:7af0ff arc:5a3a24:7af0ff eclf:7affd8 flot:7affd8:ff8ac8
Codombre|18,38|6|+pieuvre.0.nul|1c2024,3a4a42,3aff6a|lun:0a0a0e mant:0e0e12:1a2a20 vol:3aff6a:0a9a3a:10 pist:8a8f98:16161c:2
Chromoloss|6,35|6|+automate.8.nul|c0c8d0,8a94a0,ff2a2a|gog:ff2a2a:3a3e48 vest:16161c:3a3a44 fusi:3a3e48:8a929c flam:ff6a1a:ffe04a:.5
Bavacide|7,12|6|+mantis.5.nul|141c22,3a4a58,8affb0|epin:3a4458:1e2430 croc grif:c8d0d8 raie:4a5468 cara:2a3240:4a5468 flot:8affb0:c8ffd8
Traquefeuille|27,1|6|+raptor.12.nul|7a7a42,d8c88a,ff3a2a|tres:16141a:8a6a3a masq:9aa2ac:5a626c grif:c8d0d8 epau:8a929c:c8a050 raie:ff3a2a
Chronobolide|43,35|6|+bolide.0.nul|c0c8d0,8a94a0,ff7a1a|flam:ff7a1a:ffe04a:1.1 eclf:7ae0ff jet:3a3e48:7ae0ff ecr:3a3e48:ffb03a
Ectoplouf|26,18|5|+boue.0.nul|5ae04a,c8ffa0,e8302a|aspi:3a3e48:e8302a gog:3a3e48:e8302a fant:d8fff0 embl:rond:e8302a
Aventaureau|28,32|5|+quad.0.cornesb|8a5a3a,e0c8a0,f0c030|fed:5a3820:2a1a10 vest:5a3820:3a2414 lass:c8a060 cein:4a2a18:c8a050 orbe:f0c030:ffe88a
Smokinard|47,27|6|+renard.0.nul|2a2a32,f8f8f4,c8302a|cost:16161c:f8f8f4:16161c noeu:16161c pist:3a3e48:16161c:1 gobe:c8e8ff:f8f8f4:9ad03a vest:16161c:f8f8f4 lun:16161c
Parrinours|7,47|6|+ours.0.nul|3a2a22,c8a888,a8202a|cost:16161c:f8f8f4 noeu:16161c fleu:d8202a mous:16100c:.8 cica:ff8a3a vest:16161c:3a3a44
Balafrak|32,36|5|+croc.0.nul|8a9a5a,f4e8c0,f0c030|cost:f4ecd8:c8302a vest:f4ecd8:c8302a raie:a83a3a chai:f0c030 fusi:2a2e34:c8a050 cica:ff8a3a lun:16161c
Milkingouin|42,48|5|+penguin.0.nul|16161c,f8f8f4,f0a02a|crin:16161c:.8 crav:16161c gobe:ffb0c8:f8f8f4:e8302a pist:3a3e48:16161c lun:16161c
Vesperuche|7,36|6|+vouivre.2.nul|1c1e28,4a5060,f0c030|embl:chau:f0c030 cein:f0c030:c8902a cape:12141c:22263a:.7 pics:16161c:2:1.2
Tissepatte|13,36|6|+bug.0.nul|d8242a,2a4ad8,16161c|masq:d8242a:16161c toil:f0f4f8 embl:araig:16161c vest:d8242a:2a4ad8 grif:f8f8f8
Capeagle|8,9|6|+griffon.0.nul|2a52d8,f8d8b8,d8242a|cape:d8242a:8a1218 embl:tria:d8242a cein:f0c030 vest:2a52d8:f0c030 crin:16161c:.6 comp:ff4a2a:ffb04a
Assemblier|6,27|6|+rhino.0.nul|2a4ad0,c8d0d8,d8242a|boucl:d8242a:f8f8f4 embl:etoi:f8f8f4 mart:8a929c:6a4428 epau:f0c030:d8242a comp:3ab04a:7a3ac8
Rictusse|51,7|6|+owl.2.nul|f4f0ee,ffffff,3ab04a|crin:3ab04a:1.1 cost:7a2a9a:f0a83a vest:7a2a9a:3a9a4a levr:e8302a cart:f8f8f4 fleu:3a9a4a:f0c030
Flocorne|5,19|5|+cerf.0.bois|f4faff,d8f0ff,7ad0f0|cape:8ae0ff:f8ffff tres:f8f0c0:7ad0f0 stel:e0f8ff cris:c8f4ff robe:7ac8f0:f8ffff neig
Rugisoleil|23,8|5|+felin.1.nul|e0a040,fff0c8,fff0c8|crin:b8421a:1.6 aure:ffd060 cour:c8302a:f0c030 bato:7a4a24:f0a030 fleu:e8302a
Shérifigue|16,31|5|+destrier.0.nul|a8703a,f4e0c0,f0c030|cow:7a4a28:5a3018 embl:etoi:f0c030 ech:c8302a lass:c8a060 cein:5a3018:f0c030
Marécogre|2,23|5|+frog.0.nul|9ac83a,dcf0a0,6a4a28|cous:c8b080:8a6a40 gile:5a4028 cein:4a2e1a fleu:ff8ac8:ffe04a comp:8a929c:e8e8ec
Clownageoire|50,4|4|+poisson.0.nul|ff7a1a,f8f8f4,16161c|stri:f8f8f4:3 gog:7ae0ff:16161c vol:c8f0ff:ffffff:8 flot:ff8ac8:7ae0ff
Banaboule|41,44|5|b.citr|f8d83a,fff0a0,2a5ab8,2a5ab8,16161c,16161c,7a4a20|gog:a8b0b8:16161c salo:2a5ab8:8a929c bana:f8e04a:7a5a1a foue:ff5a3a crin:16161c:.4
Ronflours|1,46|5|+penguin.1.nul|6a7484,f4f0e4,3a3a40|pous:4aa84a parap:16161c:5a6068 baki:f8f8f4:f8f8f4 flot:2a2a2e:f8f8f4 orei:6a7484:f0ece0:.8
Masquaisse|26,37|5|+ombre.0.nul|16161e,3a3a48,a86ac8|masq:f8f4f0:a86ac8 orbe:f0c030:ffe88a vol:f0c030:ffe88a:7
Gratsinge|23,36|5|+gorille.0.nul|2e2826,8a7a70,c8302a|chai:8a929c fleu:f8d0e0:f0c030 epau:8a929c:3a3a40
Radiozaure|14,50|6|+ape.5.plaques|2a3a3c,6a8a84,5ae0ff|epin:7ae0ff:3a4a5a flam:4ac8ff:c8f8ff:.5 eclf:7ae0ff comp:c8a060:f0e0c0 lang:4ac8ff
Ballonclown|51,7|5|+baudruche.0.nul|f4f0ea,ffffff,e8242a|afro:f0501a noya:e8302a coll:f4ece0:d8c8b8 levr:e8302a bale:e8242a:a81218 croc
Hachotel|24,5|5|+loup.2.nul|5a3a2a,e0c0a0,a8302a|vest:a8302a:3a4a7a hach:8a929c:7a4a28 crin:3a2a20:.7 clef:c8a050:a8302a barb:3a2a20:.5 neig
Criandre|26,38|5|+drap.0.nul|16161c,26262e,f8f8f8|masq:f8f8f8:16161c dagu:c8d0d8:16161c capu:16161c:0a0a0e micr:3a3e48
Potimuet|7,33|4|+faucheur.0.nul|2a2a3a,e8e0d0,f07a1a|potb:f0801a dagu:c8d0d8:3a2a1a cape:16161c:f07a1a lamp:ffa03a fant:e8f0ff
Rhumatou|50,42|6|+chat.0.nul|4a3a30,d8c0a0,c8302a|bana2:c82a2a fed:3a2418:2a1c12 tres:3a2418:c8a050 cein:a8402a:f0e8d8 epee:c8d0d8:c8a050 cach:16161c comp:3aa84a:f0c030
Montemarche|40,17|5|+quad.1.cornesb|8a5a3a,e0c0a0,d8242a|gant:d8242a:f8f8f4 fron:d8242a cein:f0c030:c8302a stri:f8f8f4:1 coll:f8f8f4:c8302a
Dérapuma|35,3|5|+bolide.0.oreilles|f0801a,f8f8f4,3a9aff|flam:3a9aff:e0f8ff:1 jet:c8302a:c8d0d8 raie:16161c chai:c8d0d8:f8f8f4 lun:16161c
Ferraillacier|28,35|5|+moto.0.nul|6a5a48,c8902a,ff7a1a|gog:3a3028:e8a03a flam:ff7a1a:ffe04a:1 epau:5a5048:c8902a guit:c8302a:3a3028
Pouceleon|27,28|6|+felin.13.nul|c89050,f0d8a8,f0d8a8|cape:a8302a:6a1a18 epee:d8dce0:c8a050 boucl:a8302a:c8a050 arm:8a6a3a:c8a050 cret:c8302a:1
Smocassin|51,46|5|+cameleon.0.nul|4ac83a,c8ff9a,f8e03a|fed:f8e03a:16161c cost:f8e03a:f8f8f4:16161c vest:f8e03a:16161c fleu:e8302a:f0c030 note:f8e03a:4ac83a dent
Piègeonneau|49,51|4|+bird.2.nul|8a96ac,e8ecf4,c8302a|bonn:c8302a:3a7a3a vest:c8302a:3a7a3a ech:3a7a3a:c8302a pinc:4a8ad8 lanp
Fantosquelle|45,51|6|+effroi.0.nul|f4f0e8,16161c,ff7a2a|noeu:16161c cost:16161c:f8f8f4 bonn:d8242a:f8f8f4 cout torc:ff7a2a stel:f8f8f4
Camionarque|35,6|6|+automate.0.nul|d8242a,c8d0d8,2a4ad8|casq:2a4ad8:c8d0d8 epau:d8242a:c8d0d8 jet:c8d0d8:8a929c cano:3a3e48:ff8a2a comp:7ae8ff:e0ffff engr:8a929c:3
Scarabouille|26,13|5|+scarabe.0.nul|2a9a4a,f8f8f4,8a3ac8|crin:c8d8b0:1.2 stri:16161c:4 cost:f8f8f4:16161c:16161c levr:7a2a4a
Boulafauve|3,40|6|+lung.0.nul|3ab84a,f8eca0,f07a1a|pics:f8e04a:11:1.3 orbe:ffa02a:ffe88a aure:ffe04a vest:f07a1a:2a4ad8 stel:ffa02a
Kitsunin|9,23|6|+renard.0.nul|f07a1a,fff0d8,2a2a34|band:3a5ac8:c8d0d8 raie:3a2a1a cape:f8f8f4:e8302a:.7 orbe:7ad0ff:f8ffff pics:f8d83a:9:.9 embl:cerc:e8302a
Élastopaille|50,41|6|+paresseux.0.nul|d89868,f8d8b8,d8242a|pail:f0d060:d8242a gile:d8242a cein:f8e04a gant:c8302a raie:8a3a2a
Muraillon|27,10|5|+golem.0.nul|c88468,f0c8b0,3a6a4a|cape:3a6a4a:2a4a34 epee:d8dce0:3a3e48 embl:croi:3a5ac8 jet:8a929c:c8d0d8 dent
Damierenard|0,4|6|+renard.0.nul|7a2a2a,f8e4d4,2aa88a|mant:2aa88a:16161c stri:16161c:3 kata:3a3e4a:2a8a6a flam:ff6a1a:ffe04a:.8 pein:a82a2a cart:a87040
Notambule|25,7|5|+faucheur.0.nul|16161e,d8d8e4,c8202a|livr:16161c:f8f8f4 pomm:c8202a ail:16161c:3a2a3a chai:c8d0d8
Donutapir|17,36|5|+hedge.4.nul|f8d42a,fff0a0,ff8ac8|gobe:d82a2a:f8f8f4 anne:ff8ac8:f8f8f4 vest:f8f8f4:e0e4e8 salo:3a6ad8 crin:16161c:.3 coll:ff8ac8:ffd0e8
Doudounours|19,5|4|+ours.0.nul|f0802a,f8d8b0,5a3a24|capu:e8762a:5a3a24 vest:e8762a:c85a1a gant:5a3a24 glac:f8f8f4:7ad0ff neig
Portaliane|22,42|6|+owl.2.nul|dce4ea,f8f8f8,5aff3a|crin:a8d8e8:1.2 mant:f8f8f8:c8d0d8 port:5aff3a:c8ff9a fiol:5aff3a flot:5aff3a:c8ff9a
Cristalchimie|11,12|5|+hedge.0.nul|c8a070,f0e0c8,f0d83a|fed:22242a:16161c lunr:16161c barb:7a5a3a:.4 vest:f0d83a:c8b02a fiol:3ac8ff cris:7ad8ff
Trôneige|5,14|6|+loup.1.nul|f0f6fc,ffffff,7ad0ff|cape:22222a:4a4a54 poil:3a3228 gros:c8d8e8:8a929c cour:5a5e6a:c8302a vol:f8ffff:c8e8ff:7 neig
Gaufronze|20,3|5|+plante.0.nul|8a2a3a,f0a8b8,ff4a3a|flot:ff4a3a:4aff6a eclf:ff4a3a vest:3a5a9a:f8c030 lamp:ffe04a gog:ff4a3a:3a2a2a
Feutrouge|16,40|5|+pieuvre.1.nul|e82a6a,ffb0d0,16161c|capu:e82a5a:b81a40 embl:tria:f8f8f4 orbd:f8f8f4 stel:3affb0 viso:16161c:16161c
Salvadorage|32,27|5|+raptor.1.nul|c8202a,f0d0c0,16161c|capu:d8242a:8a1218 masq:f8ece0:c8302a mous:16161c:1.1 fusi:2a2e34:8a929c sacd:7ac86a:f8f8f4 vest:d8242a:8a1218
Trousponge|50,37|5|+mimic.3.nul|f8e03a,fff4a0,9a6a2a|crav:e8302a cein:16161c pele:c8d0d8 vol:c8f0ff:ffffff:8 dent
Rampourri|26,2|4|+momie.0.nul|8a9a7a,c8c8a0,7a2a2a|hach:8a929c:7a4a28 cow:7a5a34:4a3018 cran pagn:5a4a3a embl:etoi:f0c030
Mornatte|7,15|5|+echasse.6.nul|16161c,e8e0e8,5a5a6a|tres:16161c:16161c:1 coll:f8f8f4:16161c parap:16161c:2a2a34 vest:16161c:f8f8f4 cous:16161c:3a3a44
Houppetteau|25,36|5|+loup.0.nul|f8f8f4,ffffff,2a8ad8|mech:f0902a vest:3a8ad8:f8f8f4 mant:e8dcb8:c8b080 livr:c8302a:f8f0e0 orbd:c8a050
Gaulanglier|24,42|6|+quad.4.nul|e8c090,f8e8d0,2a5ad8|vik:c8d0d8:f8f8f4 mous:f0b030:1.8 fiol:5ae08a cein:3a7a3a:f0c030 epee:c8d0d8:c8a050 stri:2a6ad8:3
Sourisette|16,51|6|+hedge.17.nul|1a1a22,f8e0c8,d8242a|orei:16161c:2a2a34:1.4 gant:f8f8f4:e0e4e8 salo:d8242a:f8f8f4 noya:16161c note:f8d03a:d8242a stel:f8d03a noet:d8242a`,
M:`Lunarpatte|15,8|6|+felin.0.nul|3a2a26,e8c0a0,e8c0a0|fed:16161c:f8f8f4 vest:d8242a:16161c gant:f8f8f4:e0e8f8 socl:8ae0ff:f8ffff note:f8f8f4:d8242a stel:f8f8f4
Majestrombe|15,32|6|+felin.2.nul|e8b850,fff0c8,fff0c8|cour:f0c030:d8242a mous:16161c:1.2 vest:f8d83a:f8f8f4 micr:c8d0d8:f0c030 cape:d8242a:f8f8f4 crin:a8682a:1.2
Quatuorabée|15,13|6|+scarabe.0.nul|3a2a44,f8d0a0,e8302a|crin:2a1a14:.9 lunr:16161c epau:f0c030:e8302a:.8 guit:c87a3a:5a3a1a fleu:f8e03a:e8302a note:7ae0ff:f0c030 vest:e8302a:f0c030
Prismochon|22,11|5|+quad.4.nul|ffa8c0,ffd8e4,f8f8f4|aild:f8f8f4:ffd0e0:.8 embl:tria:f8f8f4 disc:16161c:ff4a4a flot:ff4a4a:4a8aff cris:f8f8f4 elec:16161c:f8f8f4
Bullegrunge|42,15|5|+poisson.0.nul|3a9ae0,f8e0c0,f8e03a|crin:e8c870:1.2 stri:16161c:3 elec:4aa8c8:f8f8f4 bill:6ab870 vol:c8f0ff:ffffff:8
Foudroculotte|3,15|6|+quad.1.cornesb|7a4a2a,e8c8a0,c8302a|casi:2a2a3a:2a2a3a crav:c8302a corn:e8302a:1 elec:6a1a1a:f0c030 eclf:7ad0ff cost:2a2a3a:f8f8f4
Enclumétal|6,15|5|+ape.13.nul|3a3e48,8a929c,c8d0d8|brac:16161c:c8d0d8 epin:c8d0d8:5a626c elec:16161c:c8d0d8 mart:8a929c:3a3e48 eclf:7ae0ff
Languedor|15,17|6|+cameleon.0.nul|c8182a,f8a0a8,f0c030|lang:f0243a levr:e8242a ech:7a2ac8:f0c030 vest:16161c:f0c030 micr:c8d0d8 chai:c8d0d8
Robodisco|18,8|6|+automate.17.nul|f0b830,fff0a0,16161c|casq:f0c030:16161c vest:16161c:f0c030 embl:tria:ff4a8a comp:c8d0d8:4ac8ff note:7ae0ff:ff4a8a orbd:ff4a8a:7ae0ff viso:16161c:f0c030
Simiogroove|15,39|5|+gorille.0.nul|4a6a8a,a8c0b0,3a4a3a|pics:2a4a9a:9:1 mil:3a4a3a:5a6a4a cous:16161c:c8302a elec:c8302a:f0c030 note:c8302a:3a4a3a
Reggazelle|1,15|6|+cerf.0.bois|8a5a30,f0d8b0,3a9a4a|tres:2a1a10:f0c030 bonn:f0c030:3a9a4a guit:c87a3a:3a2a1a ech:e8302a:3a9a4a note:3a9a4a:f0c030 vest:3a9a4a:f0c030
Bananarock|15,17|6|+quad.0.cornesb|f4ece0,ffffff,f0c030|bana:16161c:2a2a34 cape:f8f8f4:d8242a coll:f8f8f4:f0c030 micr:c8d0d8:f0c030 lun:f0c030:7a4a1a cein:f0c030:d8242a
Éclairion|22,47|6|+owl.2.nul|f0d0c0,f8ece4,e85a1a|foud:e8242a:2a6ad8 pics:f0601a:8:1.1 stel:f8e8a0 robe:2a4ac8:e8302a guit:4a8aff:f8f8f4 vest:2a4ac8:e8302a
Conifauve|47,15|5|+chat.0.nul|f8dcc8,fff4ec,e8242a|crin:f8e08a:1.2 cour:f0c030:e8302a chai:f8f8f4:f0c030 micr:16161c:f0c030 gant:16161c:2a2a34 levr:e8242a
Violune|15,33|6|+joie.0.nul|7a2ac8,e0b8ff,f0c030|crin:16161c:.9 ech:f8f0ff:c8a0ff elec:f0c030:7a2ac8 fleu:c84af0:f0c030 vol:c88aff:7a2ac8:7
Maquillax|0,15|5|+felin.0.nul|16161c,f8f8f8,f8f8f8|crin:16161c:1.3 lang:e8242a flam:ff6a1a:ffe04a:1.1 epau:c8d0d8:16161c elec:16161c:c8d0d8 embl:etoi:f8f8f8 raie:16161c
Zombidule|45,27|5|+fossile.0.nul|d8d0a0,f0e8c0,d8242a|crin:f0e8c8:1.4 hach:c8d0d8:5a3a24 vest:3a2a20:c8d0d8 eclf:7ad0ff cape:d8242a:2a4a8a:.7
Rapidéon|15,36|5|+lapin.2.nul|f4ecd8,ffffff,8a929c|capu:8a929c:5a626c micr:3a3e48:8a929c chai:c8d0d8 bonn:16161c flot:f8f8f4:8a929c
Bandanoir|36,15|6|+raptor.1.nul|5a3a28,c89a78,3a5ac8|band:3a5ac8:f8f8f4 chai:f0c030:f8f8f4 taat:1a100a anne:f0c030:7ae0ff micr:3a3e48 gile:3a5a9a
Couronnours|36,32|6|+ours.0.nul|3a2418,a87a58,f0c030|cour:f0c030:e8302a chai:f0c030:f8f8f4 coll:c8302a:3a7a4a lun:f0c030:16161c micr:f0c030 vest:c8302a:f0c030
Hiboudoir|7,15|5|+owl.2.nul|2a2220,f0c850,f0c030|barb:16100a:.4 coll:f8e0a8:f0c030 chai:f0c030:7ae0ff micr:f0c030:16161c vest:16161c:f0c030
Oursintello|15,16|5|+ours.1.nul|a8643a,f4d8b0,ff4ac8|lun:f8f8f4:ff4ac8 vest:8a4ac8:f0c030 sac:e8302a:f0c030 chai:f0c030 note:ff4ac8:7ae0ff epap:f8c8e8:ff8ac8
Manègrave|51,28|5|+cactus.0.nul|6a8a3a,c8c890,8a5a2a|tres:2a1a10:f0c030 flam:ff6a1a:ffe04a:.8 bale:f0c030:ff8a2a chai:c8d0d8:7ae0ff socl:7a5a3a:f0c030
Vertigloom|7,15|5|+echasse.1.nul|16161c,3a3a44,3aff4a|crin:3aff4a:1.2 larm chai:c8d0d8:16161c vest:16161c:3aff4a fant:e0ffe0
Friendchat|15,21|6|+chat.0.nul|f4dcc0,fff8f0,ff8ac8|fron:7ae0ff crin:f8e08a:.9 embl:coeu:ff4a8a guit:7ae0ff:ff8ac8 cape:c88af0:ff8ac8 brac:ff8ac8:7ae0ff stel:ffe08a
Abeyoyale|13,32|6|+abeille.0.nul|f0c030,fff0a0,16161c|cour:f0c030:7ae0ff crin:d8a04a:1.4 stri:16161c:3 micr:f0c030:f8f8f4 cape:f0c030:c8902a:.6
Extravagaufre|47,51|5|+kraken.0.nul|ff7ac0,ffd8ec,4a8aff|bana:f8e8a0:f0c030 lun:16161c:ff4ac8 foud:4a8aff:7ae0ff note:ff4ac8 fleu:7ae0ff:f0c030 cris:7ae0ff
Diamorelle|11,33|5|+heron.0.nul|c8242a,f8c0a8,7ae0ff|parap:16161c:3a3e48 cris:c8f0ff crin:c82a2a:1 chai:7ae0ff:f8f8f4 gant:16161c lun:16161c
Nocturama|36,7|6|+loup.0.nul|22202a,c89a80,d8242a|afro:16161c vest:d8202a:16161c crav:16161c lun:16161c:3a3e48 eclf:ff3a3a micr:c8d0d8 pein:a82a2a
Reggalapin|15,51|5|+lapin.1.nul|f8f4e8,ffffff,ff8a3a|lun:ff4a8a:f8e03a pail:f0e0a8:3ab04a coll:f8e03a:ff8a3a chai:f0c030 pous:3ab04a:e8302a note:ff8a3a:7ae0ff embl:coeu:e8302a
Septétoile|15,22|5|+hydre.1.nul|a87af0,f4e8ff,ff8ac8|embl:coeu:f8f8f4 stel:c89aff micr:7a4ad0:f8f8f4 note:ff8ac8:a87af0 vest:7a4ad0:f8d8e8 halo:c89aff
Jaunétoile|22,8|4|+etoile.0.nul|f8d02a,fff4a0,ff4ac8|flot:ff8ac8:7af0ff brac:ff4ac8:4affb0 stel:f8f08a eclf:7af0ff note:4affb0:ff8a3a
Papatronome|15,47|5|+penguin.2.nul|f8a8c0,7ac8b0,2a4a6a|noeu:7ac8b0 vest:f8a8c0:7ac8b0 mech:2a1a10 stri:7ac8b0:3 socl:f8a8c0:7ac8b0 note:7ac8b0:f8d83a
Lanceflamand|0,6|5|+heron.2.nul|f04a4a,3a3a40,ff8a2a|gog:8a929c:ff8a2a flam:ff5a1a:ffe04a:1.4 bret:8a929c cano:3a3e48:ff8a2a engr:6a6a70:3 aild:3a3a40:ff6a1a:.7
Blousonouille|15,36|4|+paresseux.0.nul|4a3428,c8a080,c8d0d8|crin:1a1210:1.2 vest:16161c:c8d0d8 lun:16161c embl:rond:f8f8f4 elec:f8f8f4:16161c note:f8f8f4:16161c
Rosepétard|33,27|5|+rose.0.nul|e8242a,3a8a3a,f0c030|hdf:16161c:c8d0d8 pist:c8a050:5a3a24:2 elec:f0a030:16161c embl:croi:f0c030
Hurlibule|15,6|5|+abeille.2.nul|c83a2a,f0d8c8,16161c|pics:16161c:8:.9 lanc:c8d0d8:c83a2a micr:3a3e48:c83a2a taat:c83a2a cous:8a929c:c83a2a
Pimentor|41,0|5|+lung.0.nul|e8202a,ff9a6a,3a9a3a|pous:3a9a3a taat:16161c elec:f8f8f4:d8242a flam:ff6a1a:ffe04a:.7 aure:ff4a2a
Shaolinceul|27,15|5|+griffon.0.nul|f0b820,16161c,16161c|capu:16161c:f0c030 embl:chau:f0c030 chai:f0c030 kata:f0c030:16161c nin:16161c:f0c030
Paillettouan|15,51|4|+bird.2.nul|3a7af8,f8f8f4,f0c030|crin:f8e08a:1 cape:4a8aff:f8f8f4 cein:f0c030 disc:c8d0ff:ff8ac8 micr:f0c030 note:f0c030:4a8aff embl:etoi:f0c030`,
B:`Pétillours|42,51|5|+ours.0.nul|f8f8fa,ffffff,d8202a|ech:d8202a:f8f8f4 cada:d8202a:f8f8f4 bonn:d8202a:f8f8f4 vol:c86a3a:ffffff:8 embl:cerc:d8202a
Bullazur|42,5|4|+baudruche.0.nul|d8242a,f8f8f4,2a4ad8|bol:2a4ad8 stri:f8f8f4:2 cada:2a4ad8:d8242a vol:a8d8ff:ffffff:8 lun:16161c
Fritoclown|48,17|5|+mimic.1.nul|e0202a,f8d02a,f8d02a|pics:f8d02a:11:1.5 embl:coeu:f8d02a afro:f8d02a noya:e8302a cada:f8f8f4:e0202a
Grillandor|48,0|4|+felin.1.nul|d8903a,f8e4b8,f8e4b8|cour:f0c030:c8302a crin:8a4a1a:1.1 cape:c8302a:f8f8f4 flam:ff7a1a:ffe04a:.6 bato:f0c030:c8302a barb:8a4a1a:.7
Coloneluche|48,23|5|+bird.2.nul|f8f8f4,ffffff,e0a030|cret:d8242a:1 lunr:16161c noeu:16161c barb:f8f8f8:.4 pail2:d8242a vest:d8242a:f8f8f4 stri:d8242a:2
Moussirène|42,50|4|+hippocampe.0.nul|2a8a5a,f0f4e8,f0c030|crin:f8f8f4:1.4 cour:f0c030:3a9a6a gobe:f8f8f4:3a7a4a:c88a5a embl:etoi:f8f8f4 stel:f8f8f4
Virgulépard|40,9|5|+felin.0.nul|f0a030,fff0d0,fff0d0|fron:f8f8f4 ball:e8762a:16161c:pied eclf:f8f8f4 gant:f8f8f4 aild:f8f8f4:e8e8f0:.7 brac:f07a1a:f8f8f4
Trifeuillon|40,47|5|+hedge.2.epines|2a4ad8,f8f8f4,f8f8f4|stri:f8f8f4:3 band:16161c:f8f8f4 pous:3a9a4a chai:f0c030 ball:f8f8f4:16161c
Bondifauve|40,23|4|+felin.2.nul|1a1a20,3a3a44,3a3a44|fron:d8242a ech:d8242a eclf:f8f8f4 grif:f8f8f4 brac:d8242a:f8f8f4
Polocroque|47,40|4|+croc.0.nul|2a9a4a,e8f8c8,d8242a|coll:f8f8f4:2a9a4a raqu:f8f8f4:3a7a4a fron:f8f8f4 vest:f8f8f4:2a9a4a baki:f8f8f4:f8f8f4
Mallelouve|47,32|6|+valise.0.nul|6a4426,c89a58,e0c070|fleu:e0c070:f8f0d8 anne:f0c030:7ae0ff cour:e0c070:6a4a2a stel:e0c070
Serpentille|47,12|6|+cobra.0.nul|c82a2a,f0e4c8,2a7a4a|band:2a7a4a:c82a2a chai:f0c030 cape:2a6a3a:c82a2a coll:f0c030:2a7a4a
Perlinette|47,30|6|+heron.1.nul|f8f8f6,ffffff,16161c|chai:f8f8f4:f0f0f8 coll:f8f8f4:f0f0f8 cow:16161c:f8f8f4 noeu:16161c fiol:f0d890 sacd:16161c:f0d890 lun:16161c
Briquemalin|47,36|5|+mimic.17.nul|d8202a,f0a0a0,f8f8f4|casi:d8242a:f8f8f4 sac:f8f8f4:d8242a chai:c8d0d8 bill:f8f8f4 stri:f8f8f4:1
Alpigivre|5,10|4|+mammouth.0.nul|6a4a34,e0c8a8,f0b83a|gog:16161c:7ae0ff bonn:16161c:f8f8f4 sac:f0b83a:16161c vest:16161c:f0b83a pioc:c8d0d8:3a3e48 neig
Pommécran|38,41|6|+baudruche.0.nul|f0f4f8,c8d0d8,5ac84a|pous:5ac84a cous:f8f8fa:c8d0d8 vol:7ad0ff:f8f8fa:5 lunr:8a929c
Croirondeau|18,38|5|+manette.0.nul|1a2a8a,4a8aff,f8f8fa|cape:2a4ac8:16161c flot:ff7ac8:5ae0a8 cous:f8f8fa:4a8aff eclf:4a8aff
Ixécrou|18,1|5|+crab.0.nul|1c1e22,5ad83a,5ad83a|embl:croi:5ad83a comp:5ad83a:e0ffd0 cous:16161c:5ad83a engr:3a3e48:2 eclf:5ad83a
Manettin|18,51|5|+quad.14.nul|ff3a4a,f8f8f4,2ac0e8|vest:2ac0e8:ff4a4a brac:2ac0e8:ff4a4a lass:2ac0e8 flot:ff4a4a:2ac0e8 cape:2ac0e8:ff3a4a:.8
Tenonbrique|31,16|5|+mimic.2.nul|e0202a,f8d02a,2a4ac8|cube:f8d02a:d8242a:2a4ac8 plot:e0202a vol:2a4ad8:3a9a4a:8 socl:3a9a4a:2a8a3a
Clipchevron|31,49|4|+destrier.0.nul|f4f0e8,ffffff,c8302a|vik:8a929c:c8302a epee:c8d0d8:8a5a34 boucl:c8302a:f0c030 cape:c8302a:f0c030 robe:3a6ad8:f0c030
Cornélix|42,9|5|+quad.1.cornesb|e0202a,f8c8a0,f8d02a|aild:f8f8f4:e8f0ff cada:2a4ac8:c8d0d8 embl:rond:f8d02a cein:f8d02a:c8242a eclf:f8d02a flot:2a4ac8:c8d0d8
Griffouille|42,12|4|+raptor.0.epines|16181c,2a3a24,8aff3a|raie:8aff3a grif:8aff3a:1.3 cada:16161c:8aff3a casi:16161c:8aff3a comp:8aff3a:e0ffc0 eclf:8aff3a
Noisettartine|17,24|5|+renard.0.nul|7a4018,f4dcb8,c8302a|gout:4a2210:8a5a2a gobe:f8f8f4:5a2a14:c88a4a coqu:c88a4a:8a5a2a pous:3a9a3a vest:f8f8f4:c8302a
Biscuinoir|17,7|4|b.panda|1e1a20,f8f8f8,1e1a20,f8f8f8,1e1a20,1e1a20,3a6ad8|disc:1e1a20:f8f8f8 cein:f8f8f8 gobe:f8f8f8:c8e8ff casq:2a4ac8:f8f8f8
Bonbonimo|17,16|4|b.chauve|e83a2a,f8f8f4,e83a2a,e83a2a,f8f8f4,f8f8f4,3a2a1a|embl:cerc:f8f8f4 flot:3a8ae8:f8d02a vol:3ab04a:f8902a:8 lang:c8302a chai:f8d02a:3a8ae8
Oursgomme|17,31|4|+ours.1.nul|f0b820,fff0a0,e8302a|noeu:e8302a flot:5ad84a:e8302a vol:ff8a2a:5ad84a:8 cour:f0c030:e8302a bale:e8302a:5ad84a
Chocosurprise|17,16|5|+owl.2.nul|f8d8a0,fff4e0,e8702a|oeuf bale:e8402a:f8f8f4 vol:e8402a:f8c060:6 cle:f8c02a coll:e8402a:f8f8f4
Moustachips|17,51|4|+bidon.0.nul|d8202a,f0d070,4a2a14|mous:4a2a14:1.8 mech:4a2a14 noeu:16161c flot:f0d070:e0b04a coqu:f0d070:e0b04a
Cabrécarlate|35,23|6|+bolide.0.nul|d8101a,f8d02a,16161c|cour:f0c030:16161c jet:f8d02a:c8d0d8 flam:ff6a1a:ffe04a:.8
Taurofusée|35,3|6|+bolide.0.cornesb|f8c81a,16161c,8aff3a|ail:f8c81a:16161c jet:16161c:8aff3a eclf:8aff3a
Grenouillarde|35,36|5|+bolide.0.nul|c8ccd4,d8242a,16161c|gog:16161c:f0c030 flam:3a9aff:e0f8ff:.6
Hélicosaure|35,6|5|+raptor.0.nul|f0f4f8,8a94a0,2a7af0|embl:rond:3a9aff helic:c8d0d8 vest:16161c:3a7ad8 cle:c8d0d8 jet:3a3e48:c8d0d8
Étoilargent|35,8|6|+felin.1.nul|c0c8d2,f0f4f8,f0f4f8|embl:etoi:e8ecf4 crin:8a929c:1.3 halo:e8ecf4 epau:c8d0d8:8a929c vest:16161c:c8d0d8 laur:c8d0d8
Silencourant|3,35|5|+automate.17.nul|f8f8f8,16161c,7ad0ff|eclf:7ad0ff comp:d8242a:ffc0c0 ant:7ad0ff socl:c8d0d8:7ad0ff viso:16161c:f8f8f8
Chopperdu|35,15|5|+moto.0.nul|f07a1a,16161c,c8d0d8|band:16161c:f07a1a barb:4a3020:1.2 ail:c8d0d8:f07a1a lun:16161c flam:ff8a2a:ffe04a:.6
Vissemeuble|49,44|4|+automate.0.nul|2a5ad0,f8d02a,f8d02a|cle:c8d0d8 cart:c89a5a coqu:c89a5a:8a5a2a embl:rond:f8d02a tabl:f8d02a:2a5ac8
Colisouriant|25,36|4|+mimic.0.nul|c8945a,e8c890,22262e|embl:cerc:f0901a casi:22262e:f0901a aild:f0901a:c89a5a:.8 vol:c89a5a:f0901a:6 jet:22262e:f0901a
Encorépisode|38,20|5|+serpent.0.nul|d8101a,8a0a10,16161c|cape:d8101a:7a0a10 gobe:d8101a:f8f8f4:f8e0a0 cous:16161c:d8101a lun:16161c:d8101a pail2:d8101a
Clipocéros|38,15|5|p.tele|d8101a,f8f8f4,f8f8f4,3a3e48,d8101a,f8f8f4,16161c|embl:tria:d8101a micr:d8101a:f8f8f4 casi:d8101a:f8f8f4 flot:d8101a:f8f8f4
Dansonnette|38,51|5|+renard.1.nul|16161e,f8f8f8,ff2a5a|note:2af0f0:ff2a5a cous:ff2a5a:2af0f0 ech:2af0f0:ff2a5a socl:2af0f0:ff2a5a crin:2af0f0:.7 flot:2af0f0:ff2a5a
Filtroiseau|38,47|5|+oeil.0.nul|e83a8a,f8a03a,8a3ac8|embl:rond:f8f8f4 fleu:f8d04a:f8f8f4 stel:f8d04a cape:8a3ac8:f8a03a casi:8a3ac8:f8a03a
Fantoclic|26,38|4|+wisp.17.nul|f8f03a,ffffff,16161c|lang:ff7a9a cour:f8a0c0 flot:f8f8f4:f8f03a fleu:f8a0c0:f8f8f4 fant:f8f8f4
Podcrapaud|15,1|4|+frog.0.nul|2ad85a,16161c,16161c|cous:16161c:3ad85a note:3ad85a:f8f8f4 micr:3ad85a:16161c embl:rond:3ad85a flot:3ad85a:c8ffd0
Loupequoi|38,25|5|+owl.2.nul|f8f8f4,4a8af0,f8c02a|lunr:3a7ae8 miro:c8e8ff flot:e8402a:3aa84a vest:e8402a:3aa84a casi:3a7ae8:f8c02a embl:rond:f8c02a
Couronnuit|43,32|6|+horloge.0.nul|2a6a4a,f0d890,f0c030|cour:f0c030:2a7a4a chai:f0c030 brac:f0c030:2a7a4a stel:f0c030 orbd:f0c030:2a7a4a
Orbitelle|22,18|6|n.scaph|f8f8fa,16161c,f8f8fa,f8f8fa,8a929c,f8f8fa,7ad0ff|plan:3a7ad8:e8302a jet:c8d0d8:e8302a embl:rond:2a4ac8 stel:f8f8d0 vol:c8d0ff:f8f8fa:5
Dunkoraptor|40,51|5|+raptor.3.nul|c8302a,f8d8b0,2a4ad8|ball:e8762a:16161c num:f8f8f4 fron:f8f8f4 brac:d8242a:f8f8f4 vest:2a4ad8:f8f8f4 chai:f0c030
Coqueiffel|40,36|5|+bird.2.nul|1a2a6a,f0d8c8,d8242a|stri:d8242a:1 num:f8f8f4 ball:f8f8f4:1a2a5a:pied ech:1a2a5a:d8242a beret:1a2a5a cret:d8242a:.7
Rivetjean|19,47|4|+quad.4.nul|e8a088,f8d8c8,3a5ab0|vest:3a5ab0:c8803a salo:3a5ab0:c8803a cow:7a4a28:3a2418 cein:7a4a28:c8a050 ech:c8302a
Lacétoile|19,40|4|+basket.0.nul|1a1a20,f8f8f4,d8242a|embl:etoi:2a4ad8 lass:f8f8f4 lun:16161c stel:f8f8f4 note:d8242a:f8f8f4
Sabotrou|31,37|4|+croc.1.nul|4ac83a,d8f8b0,f8c02a|fleu:ff8ac8:f8e04a pail:f0e0a8:ff8a3a vol:ff8ac8:f8c02a:6 coll:f8c02a:ff8ac8 bret:f8c02a
Rosalicorne|47,16|5|+destrier.0.licorne|ff8ac8,fff0f8,f8e08a|crin:f8e08a:1.4 cour:f8c8e8:ff4aa8 robe:ff4aa8:ffd0e8 chai:f8f8f4:ffd0e8 embl:coeu:f8f8f4 stel:ffb0e0
Loopifeu|35,16|4|+bolide.0.cornesb|2a4ae8,f8a01a,e8302a|flam:ff6a1a:ffe04a:1.2 jet:f8a01a:c8d0d8 socl:f8761a:f8a01a
Noeudminou|19,16|5|+chat.0.nul|fafafa,ffffff,ff5a8a|salo:3a6ad8:f8d03a gobe:ff8ac8:f8f8f4 embl:coeu:ff5a8a coll:ff5a8a:f8d03a noet:f0284a`};
{const LN={taille:1};
for(const c in UNI)UNI[c].split('\n').forEach((l,i)=>{let[n,el,r,co,pal,hab]=l.split('|');const id=UND[c]+i,k='c_'+n.normalize('NFD').replace(/œ/gi,'oe').replace(/[^a-z]/gi,'').toLowerCase();el=el.split(',').map(Number);r=+r;pal=pal.split(',').map(x=>'#'+x);const h=co[0]!=='+',f=CR.hs(i,c.charCodeAt(0),23)*.3,code=(h?'heros.0.nul':co.slice(1))+'.'+r;
 const def=(o,v)=>Object.defineProperty(o,k,{value:v,enumerable:false,configurable:true,writable:true});
 def(SP,{n,el,be:el,r,e:el[0],hp:.95+r*.05+f,at:1.1+r*.05+.3-f,m:i%3,d:(UNP[c]||'').split('\n')[i]||'',su:[],cul:c,uni:id});CUL[id]=k;def(COD,code);
 if(!h)while(pal.length<3)pal.push(pal[0]);const[a,b]=co.split('.');
 const mt={cul:1,hab:hab?hab.split(' ').filter(Boolean):[]};if(h)mt.h={co:a,t:b,col:pal};
 CR.SPEC[k]=CR.gen(el,code,3000+c.charCodeAt(0)*50+i,h?[pal[2],pal[0],pal[6]]:pal,mt);def(KIT,kit1(k,3000+i))});
}
