# Proposition de refonte du site FMMAF

**Document destiné à la FMMAF**  
Proposition pour moderniser et refaire entièrement le site afin de le rendre plus attractif et professionnel.

---

## 1. Objectif : Moderniser la FMMAF

Le site actuel de la FMMAF diffuse déjà les bonnes informations. L’enjeu n’est pas le contenu, mais **l’image** que le site renvoie : une vitrine vieillissante ne reflète pas la dynamique du MMA en France ni la crédibilité de la fédération.

Le MMA en France est en plein essor. Depuis la délégation de 2020 et la reconnaissance « haut niveau » en 2024, la structuration s'accélère — mais la France accuse encore une dizaine d'années de retard sur l'Italie ou le Royaume-Uni en termes d'institutionnalisation. Malgré un succès public (l'UFC remplit l'Accor Arena, l'appétit de marché est réel), les sponsors restent prudents et l'image de la discipline pèse sur les décisions. Pour rendre le MMA plus attractif et accessible aux jeunes, il faut moderniser ses institutions, y compris leur vitrine numérique. Aujourd'hui, la FMMAF affiche des scores faibles sur Internet malgré un contenu qualitatif — le potentiel existe, il manque une vitrine à la hauteur.

**Proposition** : une refonte complète du site, avec une équipe dédiée — développement technique d’un côté, rédaction et communication de l’autre — pour un résultat cohérent et professionnel.

---

## 2. Démonstration : ce qui change visuellement

Des maquettes de démonstration ont été réalisées à partir des contenus actuels du site. L’objectif : montrer concrètement **à quoi pourrait ressembler** un site FMMAF modernisé, sans toucher aux textes ni à la structure des informations.

### Avant / Après (résumé)

| Aspect | Site actuel | Proposition |
|--------|-------------|-------------|
| **Ambiance** | Thème sombre, austère | Thème clair, institutionnel et sportif |
| **Lisibilité** | Contrastes faibles | Texte lisible, hiérarchie claire |
| **Identité** | Design générique | Textures, octogone, univers MMA affirmé |
| **Cartes / sections** | Plates, peu de relief | Relief discret, effet professionnel |
| **Image d’ensemble** | Datée | Moderne, soignée |

Ces maquettes servent de **base de discussion** : la FMMAF peut les parcourir, les comparer et orienter les choix avant le développement final.

---

## 2bis. Direction artistique « Neo-Fight UI » — Noir / Vert néon / Blanc

Une seconde variante propose une **direction artistique consolidée**, pensée pour être à la fois forte visuellement et simple à implémenter. Interface sombre, nerveuse et premium, pensée pour un univers MMA moderne.

### Positionnement visuel

Le design mélange :
- la **rigueur sportive** d’un site de ligue
- la **dramatisation visuelle** du gaming UI
- une touche **cyber-minimale** sans tomber dans le kitsch

Le site doit donner l’impression d’être :
- plus premium qu’un simple site de club
- plus propre qu’un site gaming classique
- plus agressif qu’un site corporate sport

**Équilibre cible** : UFC dans la structure, ARES dans l’identité française, gaming premium dans les finitions.

### Palette recommandée

| Usage | Couleur | Code |
|-------|---------|------|
| Noir profond | Fond principal | `#0b0b0b` |
| Noir secondaire | Surfaces | `#111111` |
| Surface sombre | Cartes, panneaux | `#161616` |
| Vert néon froid | Accent principal | `#00ff9c` |
| Vert halo | Glow, états actifs | `#6dffbf` |
| Blanc principal | Titres, hiérarchie | `#ffffff` |
| Gris texte | Corps de texte | `#cfcfcf` |
| Gris secondaire | Texte secondaire | `#8a8a8a` |

**Répartition** : 80 % noir / gris foncé — 15 % blanc / gris clair — 5 % vert néon. Le vert reste **rare et stratégique** : CTA, mot-clé, contour actif, hover, indicateur de sélection.

### Philosophie d’interface

- **Le noir structure** : densité, sérieux, combat — pas juste un fond.
- **Le vert signale** : attirer l’œil sur les éléments clés uniquement.
- **Le blanc affirme** : titres, noms, données importantes, hiérarchie éditoriale.

**Mot-clé** : **maîtrise**. Pas de surcharge, pas d’interface « bling », pas d’effets verts partout. Le néon apparaît comme une récompense visuelle, pas comme un bruit permanent.

### Hero section

- Fond sombre texturé (grain, fumée légère)
- Grand **octogone filaire** ou semi-lumineux en arrière-plan
- Image des gants assombrie et fondue dans le décor
- Gros titre typographique très dense
- Accent vert sur un mot-clé (**France**)
- CTA principal néon, CTA secondaire outline blanc
- Glow léger autour du mot accentué

### Octogone comme motif de marque

Élément identitaire récurrent : grand motif dans le hero, mini contour sur cartes/badges, séparateurs de sections, cadre de photo. Toujours **sobre et géométrique**.

### Glassmorphism contrôlé

Version **très légère** : translucide faible, blur modéré, bordure fine, reflet discret. Une carte doit sembler **plaque sombre premium avec reflet froid**, pas « verre Apple ».

### Cartes

- Fond sombre semi-transparent, bordure fine gris foncé ou vert désaturé
- Coins légèrement arrondis, ombre douce
- **Hover** : montée de quelques pixels, contour plus visible, glow vert très fin, image légèrement zoomée — transition fluide

### Boutons

- **Principal** : fond vert néon, texte noir, glow léger, hover = intensification du halo + lift
- **Secondaire** : transparent, bordure vert néon ou blanc, texte blanc, hover = remplissage sombre + contour lumineux
- **Tertiaire** : minimal, texte blanc/gris, petite ligne ou icône verte

### Typographie

- **Titres** : condensée, forte, sportive (Bebas Neue, Anton, Oswald, Teko)
- **Texte** : sans-serif propre (Inter, Manrope, Sora)
- Duo conseillé : impact sportif + lisibilité premium

### Langage visuel

- Angles maîtrisés, blocs puissants, respiration généreuse
- Accent lumineux rare, grands titres, contraste fort
- Animations lentes et précises — **classe combative**, pas boîte de nuit

---

## 2ter. Texte de synthèse — Design Neo-Fight UI

Le design repose sur une interface sombre et premium, construite autour d’un noir profond (`#0b0b0b`) et d’un vert néon froid (`#00ff9c`) utilisé comme accent visuel. L’objectif est de transmettre la puissance, la tension et la modernité propres à l’univers du MMA, en puisant dans les codes des plateformes sportives haut de gamme, des interfaces gaming contemporaines et d’un cyber-minimalisme maîtrisé.

La palette privilégie un fond noir dense, des surfaces gris anthracite, un texte blanc très lisible et quelques touches de gris clair pour la hiérarchie secondaire. Le vert néon intervient avec parcimonie sur les éléments clés : appels à l’action, états actifs, détails de navigation, halos et contours d’accent.

L’interface adopte un glassmorphism subtil : panneaux semi-transparents, léger flou d’arrière-plan, bordures fines et profondeur discrète. Les cartes bénéficient d’un contour précis, d’ombres douces et d’un effet de lift au survol, avec une montée légère et un halo vert contenu. Les boutons alternent entre versions pleines et outlines, avec glow progressif et feedback tactile minimal.

Le hero met en scène l’octogone comme motif central, traité de manière sobre et graphique. Une image de gants assombrie s’intègre dans le fond, tandis que certains mots clés — comme « France » — sont mis en avant en vert néon avec un halo diffus. L’ensemble évoque une ambiance de salle de combat contemporaine : froide, dense, tendue, élégante.

La philosophie générale reste volontairement retenue : peu d’effets, mais des effets soignés. Noir, blanc et vert néon composent une identité visuelle puissante, moderne et immédiatement reconnaissable.

### Tokens UI de référence

```css
:root {
  --bg: #0b0b0b;
  --bg-soft: #111111;
  --surface: #161616;
  --surface-glass: rgba(255, 255, 255, 0.04);

  --text: #ffffff;
  --text-soft: #cfcfcf;
  --text-muted: #8a8a8a;

  --accent: #00ff9c;
  --accent-soft: #6dffbf;
  --accent-border: rgba(0, 255, 156, 0.22);
  --accent-glow: rgba(0, 255, 156, 0.28);

  --border: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);

  --shadow-soft: 0 10px 30px rgba(0, 0, 0, 0.35);
  --shadow-glow: 0 0 24px rgba(0, 255, 156, 0.14);

  --radius-sm: 12px;
  --radius-md: 18px;
  --radius-lg: 24px;

  --transition: 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

## 3. Changements techniques (pour les décideurs)

Cette section décrit ce qui change « sous le capot » pour rassurer sur la solidité et la pérennité du projet.

### Palette et ambiance

- **Passage au thème clair** : fond beige/béton, cartes claires — image plus institutionnelle et accessible.
- **Nouvelle couleur d’accent** : jaune doré à la place du rouge, pour une identité plus distinctive tout en restant sportive.
- **Textures** : motif brique discret et léger relief pour rappeler l’univers du ring et des salles.

### Cartes et sections

- **Effet de relief** sur les cartes (ombres, bordures) pour un rendu plus soigné.
- **Octogone en arrière-plan** dans la section Fédération pour ancrer l’identité MMA.
- **Hero** : nouvelle image de fond (gants) pour renforcer l’impact visuel de la page d’accueil.

### Technique et performance

- **Stack moderne** : Next.js 15, React 19, TypeScript — base solide, maintenable et évolutive.
- **Responsive** : adaptation mobile, tablette et desktop.
- **Performance** : images optimisées, chargement prioritaire des éléments visibles.
- **Accessibilité** : contrastes et structure pensés pour une meilleure accessibilité.

---

## 4. Pourquoi faire confiance à cette proposition

1. **Démonstration concrète** : les maquettes montrent le rendu réel, pas seulement des idées.
2. **Contenu inchangé** : les textes et la structure viennent du site actuel — seule la présentation change.
3. **Équipe structurée** : développement technique + copywriter pour la communication, pour un site cohérent de bout en bout.
4. **Base technique solide** : technologies récentes, code maintenable, évolution possible (nouvelles pages, fonctionnalités).

---

## 5. Prochaines étapes proposées

1. **Validation de la direction visuelle** : parcourir les maquettes, choisir la variante (thème clair, thème sombre, ou ajustements).
2. **Cadrage du projet** : périmètre (pages, fonctionnalités), planning, modalités.
3. **Refonte complète** : développement du nouveau site, intégration des contenus finaux, coordination avec la communication.

---

*Proposition de refonte — mars 2025*
