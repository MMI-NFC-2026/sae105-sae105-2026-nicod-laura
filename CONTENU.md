# Les Semelles du Lomont — le contenu du site

Tous les textes des sept pages, **exactement tels qu’ils sont dans ta maquette Figma** : copie-les sans les retaper, la typographie est déjà juste (apostrophes, espaces insécables avant « : », « ; », « ? »…).

Ce fichier donne aussi ce que les wireframes ne montrent pas en entier : toutes les cartes de la liste, les options des filtres, et pour chaque photo le fichier de `medias/` et ce qu’elle montre (de quoi écrire son `alt`). Les crédits des photos sont dans `CREDITS.md`.

## Les pages

| Page | Fichier | Dans la navigation |
|---|---|---|
| Accueil | `index.html` | Accueil |
| Liste | `sorties.html` | Les sorties |
| Fiche 1 | `cretes-du-lomont.html` | — |
| Fiche 2 | `raquettes-ballon-alsace.html` | — |
| Présentation | `le-club.html` | Le club |
| Contact | `contact.html` | Contact et adhésion |
| Mentions légales | `mentions-legales.html` | Mentions légales |

## Sur toutes les pages

**En-tête**
- Logo : Les Semelles du Lomont (son pictogramme est dans la page Composants de ta maquette)
- Navigation : Les sorties · Le club · Contact et adhésion · Mentions légales

**Pied de page**
- Les Semelles du Lomont
- Club de randonnée
- Maison des associations, 12 rue des Forges, 25150 Pont-de-Roide-Vermondans
- permanence le vendredi, 18 h – 20 h
- Courriel : contact@semelles-lomont.fr
- Téléphone : 03 53 01 00 44
- Liens : Les sorties · Le club · Contact et adhésion · Mentions légales
- © 2027 Les Semelles du Lomont — association loi 1901

## Accueil — `index.html`

**Accroche**
- Étiquette : Club de randonnée
- Titre : Le Lomont à vos pieds, un dimanche sur deux.
- Chapô : Des sorties encadrées pour tous les niveaux, du sentier facile au grand dénivelé. Venez marcher avec nous : la première sortie est offerte.
- Bouton : Voir les prochaines sorties
- Photo : `medias/accroche.jpg` — des randonneurs au sommet d’une crête, sous un ciel gris.

**La liste**
- Titre : Les prochaines sorties
- Intro : Chaque sortie est encadrée par un animateur diplômé. Inscription obligatoire, au plus tard le vendredi.
- Trois cartes :
  - **Les crêtes du Lomont**
    - Étiquette : Moyen
    - Ligne 1 : Dim. 7 mars · 9 h
    - Ligne 2 : 14 km · 520 m de dénivelé
    - Photo : `medias/item-1-les-cretes-du-lomont.jpg` — une crête boisée, vue sur une vallée
  - **Raquettes au Ballon d’Alsace**
    - Étiquette : Moyen
    - Ligne 1 : Dim. 14 mars · 8 h 30
    - Ligne 2 : 9 km · 350 m de dénivelé
    - Photo : `medias/item-2-raquettes.jpg` — des randonneurs en raquettes dans la neige
  - **Le tour des étangs**
    - Étiquette : Facile
    - Ligne 1 : Sam. 10 avr. · 14 h
    - Ligne 2 : 7 km · 80 m de dénivelé
    - Photo : `medias/item-3-le-tour-des-etangs.jpg` — un étang bordé d’arbres au printemps
- Bouton : Toutes les sorties du printemps

**Votre première sortie**
1. **Vous vous inscrivez** — Par le formulaire, ou à la permanence du vendredi soir.
2. **Vous vous équipez** — De bonnes chaussures, de l’eau, un vêtement de pluie. On vous dit le reste.
3. **Vous marchez** — Au rythme du groupe : personne n’est jamais laissé derrière.

**Témoignage**
- Citation : « Je suis arrivée pour une balade de sept kilomètres. Deux ans après, j’ai fait le tour du Mont-Blanc avec le club. »
- Auteur : Isabelle, adhérente depuis 2024

**Appel final**
- Titre : Adhérer : 35 € par an
- Texte : L’adhésion comprend la licence et l’assurance fédérales, l’accès à toutes les sorties et le prêt de raquettes et de bâtons.
- Bouton : Adhérer au club

## Les sorties — `sorties.html`

- Fil d’Ariane : Accueil  /  Les sorties
- Titre : Les sorties du printemps
- Intro : Rendez-vous sur le parking de la Maison des associations, sauf mention contraire. Covoiturage organisé au départ.

**Les filtres** — légende : Filtrer les sorties
- Niveau ▾ : Tous · Facile · Moyen · Sportif
- Mois ▾ : Mars 2027 · Avril 2027 · Mai 2027
- Bouton : Filtrer

- Compteur : 6 sorties ce printemps

**Les 6 cartes** (la maquette n’en montre que trois)
- **Les crêtes du Lomont**
  - Étiquette : Moyen
  - Ligne 1 : Dim. 7 mars · 9 h
  - Ligne 2 : 14 km · 520 m de dénivelé
  - Photo : `medias/item-1-les-cretes-du-lomont.jpg` — une crête boisée, vue sur une vallée
- **Raquettes au Ballon d’Alsace**
  - Étiquette : Moyen
  - Ligne 1 : Dim. 14 mars · 8 h 30
  - Ligne 2 : 9 km · 350 m de dénivelé
  - Photo : `medias/item-2-raquettes.jpg` — des randonneurs en raquettes dans la neige
- **Le tour des étangs**
  - Étiquette : Facile
  - Ligne 1 : Sam. 10 avr. · 14 h
  - Ligne 2 : 7 km · 80 m de dénivelé
  - Photo : `medias/item-3-le-tour-des-etangs.jpg` — un étang bordé d’arbres au printemps
- **Le belvédère de la Roche**
  - Étiquette : Sportif
  - Ligne 1 : Dim. 25 avr. · 8 h
  - Ligne 2 : 19 km · 900 m de dénivelé
  - Photo : `medias/item-4-le-belvedere-de-la-roche.jpg` — un randonneur au sommet d’un rocher
- **Balade nocturne aux flambeaux**
  - Étiquette : Facile
  - Ligne 1 : Ven. 7 mai · 21 h
  - Ligne 2 : 5 km · 60 m de dénivelé
  - Photo : `medias/item-5-balade-nocturne.jpg` — des lampes frontales dans une forêt, la nuit
- **Les gorges du Doubs**
  - Étiquette : Sportif
  - Ligne 1 : Dim. 23 mai · 8 h
  - Ligne 2 : 17 km · 750 m de dénivelé
  - Photo : `medias/item-6-les-gorges-du-doubs.jpg` — une rivière encaissée entre des falaises

## Fiche 1 — `cretes-du-lomont.html`

- Fil d’Ariane : Accueil  /  Les sorties  /  Les crêtes du Lomont
- Étiquette : Moyen
- Titre : Les crêtes du Lomont
- Chapô : Une boucle sur la ligne de crête qui domine la vallée du Doubs, avec la vue sur les Alpes par temps clair. Un classique du club, magnifique au printemps, quand la forêt reverdit.
- Photo : `medias/item-1-les-cretes-du-lomont.jpg` — une crête boisée, vue sur une vallée
  - Légende : Sur la crête, à mi-parcours : la vallée du Doubs en contrebas.

**Infos pratiques**
- Date : dimanche 7 mars 2027, départ 9 h
- Distance : 14 km
- Dénivelé : 520 m
- Durée : 5 h, pause comprise
- Niveau : moyen : bonne condition physique
- Bouton : S’inscrire à cette sortie

**Le parcours**
- Départ de Pont-de-Roide par le sentier des carrières
- Montée régulière vers la crête : 300 m sur 3 km
- Pique-nique au belvédère, à l’abri du vent
- Retour par la forêt, en descente douce

**À prévoir**

Chaussures de randonnée montantes, deux litres d’eau, un pique-nique, un coupe-vent et une couche chaude pour les pauses : en mars, la crête reste fraîche.

**En images**
- Photo : `medias/fiche-1-galerie-1.jpg` — un groupe de randonneurs sur un sentier forestier
- Photo : `medias/fiche-1-galerie-2.jpg` — une pause pique-nique face à la vue

**Une autre sortie ?**
- **Raquettes au Ballon d’Alsace**
  - Étiquette : Moyen
  - Ligne 1 : Dim. 14 mars · 8 h 30
  - Ligne 2 : 9 km · 350 m de dénivelé
  - Photo : `medias/item-2-raquettes.jpg` — des randonneurs en raquettes dans la neige

## Fiche 2 — `raquettes-ballon-alsace.html`

- Fil d’Ariane : Accueil  /  Les sorties  /  Raquettes au Ballon d’Alsace
- Étiquette : Moyen
- Titre : Raquettes au Ballon d’Alsace
- Chapô : La dernière sortie en raquettes de la saison, au départ du col, dans la forêt puis sur les sommets enneigés. Les raquettes sont prêtées par le club.
- Photo : `medias/item-2-raquettes.jpg` — des randonneurs en raquettes dans la neige
  - Légende : Sur les hauteurs du Ballon, après la forêt.

**Infos pratiques**
- Date : dimanche 14 mars 2027, départ 8 h 30
- Distance : 9 km
- Dénivelé : 350 m
- Durée : 4 h
- Niveau : moyen : une première expérience en raquettes est la bienvenue
- Bouton : S’inscrire à cette sortie

**Le parcours**
- Covoiturage depuis Pont-de-Roide, une heure de route
- Départ du col, échauffement sur le plat
- Montée en forêt jusqu’aux sommets dégagés
- Boucle au sommet si la météo le permet

**À prévoir**

Des chaussures de randonnée imperméables, des guêtres si vous en avez, des gants, un bonnet et une boisson chaude. Si la neige manque ou si la météo est mauvaise, la sortie est annulée : vous êtes prévenu la veille.

**En images**
- Photo : `medias/fiche-2-galerie-1.jpg` — des traces de raquettes dans une forêt enneigée
- Photo : `medias/fiche-2-galerie-2.jpg` — un thermos et des gants posés sur la neige

**Une autre sortie ?**
- **Les crêtes du Lomont**
  - Étiquette : Moyen
  - Ligne 1 : Dim. 7 mars · 9 h
  - Ligne 2 : 14 km · 520 m de dénivelé
  - Photo : `medias/item-1-les-cretes-du-lomont.jpg` — une crête boisée, vue sur une vallée

## Le club — `le-club.html`

- Fil d’Ariane : Accueil  /  Le club
- Titre : Le club
- Chapô : Fondé en 1987, le club compte 180 adhérents de 16 à 82 ans et propose une soixantaine de sorties par an, de la balade du samedi au séjour en montagne.
- Vidéo : Une sortie sur les crêtes — 1 min 30, sous-titrée (à trouver sur Pexels, recherche : « hiking group mountain ridge »)

**Notre histoire**

Le club est né d’un groupe de collègues de l’usine qui marchaient le dimanche matin sur le Lomont. Ils ont balisé leurs premiers sentiers avec des pots de peinture achetés en commun.

Aujourd’hui, douze animateurs bénévoles encadrent les sorties, le club entretient 40 km de sentiers balisés et organise chaque été une semaine de randonnée en montagne.

**Citation**
- « On ne vient pas pour aller vite. On vient pour arriver ensemble. »
- — Pierre Jacquot, animateur depuis 1995

**L’équipe**
- Fatou Diallo — Présidente
- Pierre Jacquot — Animateur
- Romain Bobillier — Responsable des sentiers

**Nos partenaires** (des partenaires fictifs : leurs logos sont à dessiner)
- Sports Montagne 25
- Les Gîtes des Crêtes
- Pharmacie de la Vallée
- Office de tourisme du Lomont

## Contact et adhésion — `contact.html`

- Fil d’Ariane : Accueil  /  Contact et adhésion
- Titre : Contact et adhésion
- Intro : Une question sur une sortie, le niveau demandé, l’adhésion ? Écrivez-nous, ou passez à la permanence du vendredi soir.

**Le formulaire**
- Nom
- Courriel — aide : Pour vous répondre — jamais transmis.
- Téléphone (facultatif)
- Objet ▾ : Inscription à une sortie · Adhésion · Prêt de matériel · Autre
- Message
- Case à cocher : J’accepte que mes données servent uniquement à traiter ma demande.
- Bouton : Envoyer le message

**Nous trouver**
- Maison des associations, 12 rue des Forges, 25150 Pont-de-Roide-Vermondans
- permanence le vendredi, 18 h – 20 h
- contact@semelles-lomont.fr
- 03 53 01 00 44
- Plan d’accès : une image à fournir

## Mentions légales — `mentions-legales.html`

- Fil d’Ariane : Accueil  /  Mentions légales
- Titre : Mentions légales

**Éditeur du site**

Association Les Semelles du Lomont, loi 1901, Maison des associations, 12 rue des Forges, 25150 Pont-de-Roide-Vermondans. Directrice de la publication : Fatou Diallo.

**Hébergement**

[À compléter : l’hébergeur réel de votre site, son adresse.]

**Données personnelles**

Les données du formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni cédées ni conservées au-delà d’un an. Vous pouvez demander leur suppression à contact@semelles-lomont.fr.

**Crédits**

Site réalisé par [prénom et nom], étudiant·e en BUT MMI, dans le cadre d’une SAÉ — client fictif. Photographies : [auteurs, Unsplash]. Vidéo : [auteur, Pexels]. Polices : [noms et licence]. Icônes : Lucide (licence ISC).
