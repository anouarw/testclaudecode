# Sun Rise - Site Web Maison d'Hôtes Éco-Luxe

Site web moderne et élégant pour **Sun Rise**, une maison d'hôtes éco-luxe située dans la vallée de l'Ourika, près de Marrakech, Maroc.

## 🌟 Caractéristiques

### Design
- Interface moderne et immersive avec palette de couleurs naturelles
- Design 100% responsive (mobile, tablette, desktop)
- Animations fluides au scroll
- Effet parallax sur la section hero
- Typographie élégante (Cormorant Garamond + Montserrat)

### Sections du Site
1. **Navigation** - Menu fixe avec scroll transparent
2. **Hero** - Section d'accueil immersive avec call-to-action
3. **Introduction** - Présentation de la philosophie Sun Rise
4. **Hébergements** - 3 types d'hébergements avec détails et tarifs
5. **Activités** - 6 expériences proposées aux visiteurs
6. **Philosophie** - Engagement éco-responsable et valeurs
7. **Témoignages** - Avis clients authentiques
8. **Contact & Réservation** - Formulaire de demande de réservation
9. **Footer** - Informations complètes et newsletter

### Fonctionnalités Interactives
- Menu hamburger responsive pour mobile
- Smooth scroll entre les sections
- Animations au scroll (fade, zoom, slide)
- Formulaire de contact avec validation
- Calcul automatique du prix du séjour
- Validation des dates (check-in/check-out)
- Notifications de succès
- Newsletter
- Easter egg sur le logo

## 🎨 Palette de Couleurs

```css
--color-primary: #D4A574    /* Terre d'ocre */
--color-secondary: #8B9556  /* Vert olive */
--color-tertiary: #E8DCC4   /* Beige sable */
--color-accent: #C77B58     /* Terracotta */
--color-light: #FAF8F3      /* Blanc cassé */
--color-dark: #2C2416       /* Brun foncé */
```

## 📁 Structure des Fichiers

```
sun-rise/
│
├── index.html          # Structure HTML du site
├── styles.css          # Styles CSS avec design moderne
├── script.js           # Interactions JavaScript
└── README.md           # Documentation du projet
```

## 🚀 Installation & Utilisation

### Méthode 1 : Ouverture Directe
1. Téléchargez tous les fichiers dans un même dossier
2. Ouvrez `index.html` dans votre navigateur

### Méthode 2 : Serveur Local
```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (http-server)
npx http-server

# Avec PHP
php -S localhost:8000
```

Puis ouvrez : `http://localhost:8000`

## 📱 Responsive Design

Le site est entièrement responsive avec 3 breakpoints :

- **Desktop** : > 1024px
- **Tablette** : 768px - 1024px
- **Mobile** : < 768px

## 🔧 Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes (Grid, Flexbox, animations)
- **JavaScript ES6+** - Interactions dynamiques
- **Google Fonts** - Typographies Cormorant Garamond & Montserrat

## ✨ Fonctionnalités JavaScript

### Navigation
- Menu hamburger animé pour mobile
- Scroll smooth vers les sections
- Navbar transparente en haut de page

### Animations
- Intersection Observer pour animations au scroll
- Effet parallax sur le hero
- Animation des compteurs de stats

### Formulaire
- Validation des dates de réservation
- Calcul automatique du prix du séjour
- Messages de confirmation
- Validation des champs requis

### Expérience Utilisateur
- Notifications de succès/info
- Lazy loading des images (prêt)
- Easter egg interactif

## 🌐 Compatibilité Navigateurs

- Chrome/Edge (dernières versions)
- Firefox (dernières versions)
- Safari (dernières versions)
- Opera (dernières versions)

## 📝 Personnalisation

### Modifier les Couleurs
Éditez les variables CSS dans `styles.css` :
```css
:root {
    --color-primary: #VotreCouleur;
    /* ... */
}
```

### Modifier le Contenu
Éditez directement le HTML dans `index.html`

### Ajouter des Images Réelles
Remplacez les placeholders par vos images :
```html
<img src="votre-image.jpg" alt="Description">
```

## 🔄 Intégration Backend

Pour rendre le formulaire fonctionnel, connectez-le à votre backend :

```javascript
// Dans script.js, remplacer la fonction d'envoi du formulaire
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);

    const response = await fetch('/api/reservations', {
        method: 'POST',
        body: formData
    });

    // Traiter la réponse...
});
```

## 📧 Contact

Pour plus d'informations sur le projet :
- Email : contact@sunrise-ourika.com
- Site fictif créé à des fins de démonstration

## 📄 Licence

Ce projet est un exemple de site web créé pour démonstration.
Les contenus et images sont fictifs.

---

**Créé avec passion** pour un tourisme responsable et durable 🌿

*Vallée de l'Ourika, Marrakech, Maroc*
