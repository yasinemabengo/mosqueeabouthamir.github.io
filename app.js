/* ============================================
   APP.JS - INTERACTIVITÉ DU SITE
   ============================================ */

// Configuration de l'application
const config = {
    animationDuration: 3000,
    livres: [
        {
            nom: 'Al-Anqidah',
            fichier: 'Akeedah 1.pdf',
            categorie: 'Croyance'
        },
        {
            nom: 'Jurisprudence',
            fichier: 'fiqh.pdf',
            categorie: 'Fiqh'
        },
        {
            nom: 'Sciences du Coran',
            fichier: 'ulumu.pdf',
            categorie: 'Coran'
        },
        {
            nom: 'Langue Arabe',
            fichier: 'arabe 1.pdf',
            categorie: 'Langue'
        }
    ],
    horaires: {
        samedi: [
            { cours: 'Al-Anqidah', heure: '10:00 - 12:00' },
            { cours: 'Sciences du Coran', heure: '14:00 - 16:00' }
        ],
        dimanche: [
            { cours: 'Langue Arabe', heure: '10:00 - 12:00' },
            { cours: 'Jurisprudence', heure: '14:00 - 16:00' }
        ]
    }
};

/* ============================================
   FONCTION DE TÉLÉCHARGEMENT
   ============================================ */

function telecharger(nomFichier, nomLivre) {
    // Afficher la notification
    afficherNotification(`Téléchargement de "${nomLivre}" en cours...`, 'info');
    
    // Simuler le délai de téléchargement
    setTimeout(() => {
        // Créer un élément <a> temporaire
        const lien = document.createElement('a');
        lien.href = nomFichier;
        lien.download = nomFichier;
        lien.style.display = 'none';
        
        // Ajouter au DOM et cliquer
        document.body.appendChild(lien);
        lien.click();
        
        // Nettoyer
        document.body.removeChild(lien);
        
        // Afficher la notification de succès
        afficherNotification(`<i class="bi bi-check-circle"></i> "${nomLivre}" téléchargé avec succès !`, 'success');
        
        // Enregistrer le téléchargement
        enregistrerTelecharge(nomLivre);
    }, 500);
}

/* ============================================
   SYSTÈME DE NOTIFICATION
   ============================================ */

function afficherNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    
    // Définir le contenu et la classe
    notification.innerHTML = message;
    notification.className = `notification show ${type}`;
    
    // Ajouter les styles de couleur selon le type
    if (type === 'success') {
        notification.style.backgroundColor = '#22c55e';
    } else if (type === 'info') {
        notification.style.backgroundColor = '#3b82f6';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#ef4444';
    }
    
    // Masquer après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
    }, config.animationDuration);
}

/* ============================================
   ENREGISTREMENT DES TÉLÉCHARGEMENTS
   ============================================ */

function enregistrerTelecharge(nomLivre) {
    try {
        // Récupérer les téléchargements précédents
        let telechargements = JSON.parse(localStorage.getItem('telechargements')) || [];
        
        // Trouver si le livre existe déjà
        const livre = telechargements.find(l => l.nom === nomLivre);
        
        if (livre) {
            livre.nombre += 1;
            livre.dernierTelecharge = new Date().toLocaleString('fr-FR');
        } else {
            telechargements.push({
                nom: nomLivre,
                nombre: 1,
                dateTelecharge: new Date().toLocaleString('fr-FR'),
                dernierTelecharge: new Date().toLocaleString('fr-FR')
            });
        }
        
        // Sauvegarder dans localStorage
        localStorage.setItem('telechargements', JSON.stringify(telechargements));
        
        console.log('Téléchargement enregistré:', nomLivre);
    } catch (error) {
        console.error('Erreur lors de l\'enregistrement:', error);
    }
}

/* ============================================
   AFFICHAGE DES STATISTIQUES
   ============================================ */

function afficherStatistiques() {
    try {
        const telechargements = JSON.parse(localStorage.getItem('telechargements')) || [];
        
        if (telechargements.length > 0) {
            console.log('Statistiques de téléchargement:');
            console.table(telechargements);
        }
    } catch (error) {
        console.error('Erreur de lecture des stats:', error);
    }
}

/* ============================================
   ANIMATIONS AU CHARGEMENT
   ============================================ */

function animerAlChargement() {
    // Animer les cartes de livres avec staggering amélioré
    const bookCards = document.querySelectorAll('.book-card');
    bookCards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.15}s both`;
        card.style.transformOrigin = 'center bottom';
        
        // Ajouter un effet de glow subtle
        card.addEventListener('mouseenter', function() {
            this.style.animation = 'glow 0.6s ease infinite';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
    
    // Animer les cartes d'horaires avec staggering
    const horaireCards = document.querySelectorAll('.horaire-card');
    horaireCards.forEach((card, index) => {
        card.style.animation = `scaleIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.15}s both`;
        card.style.transformOrigin = 'center center';
    });
}

/* ============================================
   GESTION DU SCROLL
   ============================================ */

function gererScroll() {
    const elements = document.querySelectorAll('.book-card, .horaire-card');
    
    const observateur = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease';
        observateur.observe(element);
    });
}

/* ============================================
   AMÉLIORATION DES BOUTONS
   ============================================ */

function ameliorerBoutons() {
    const boutons = document.querySelectorAll('.btn-download');
    
    boutons.forEach((bouton, index) => {
        // Animation au chargement
        bouton.style.animation = `slideIn ${0.6 + index * 0.1}s ease`;
        
        // Ajouter un effet de ripple au clic
        bouton.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '0';
            ripple.style.height = '0';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'ripple 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
            ripple.style.zIndex = '0';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 800);
        });
        
        // Ajouter un effet de pulse
        bouton.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.6s ease infinite';
        });
        
        bouton.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
}

/* ============================================
   INITIALISATION DE LA PAGE
   ============================================ */

function ameliorerCartes() {
    // Améliorer les cartes de livres
    const bookCards = document.querySelectorAll('.book-card');
    bookCards.forEach((card, index) => {
        // Ajouter un effet de glow au survol
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 20px 40px rgba(34, 197, 94, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'var(--shadow)';
        });
        
        // Ajouter un effet de tilt léger sur la souris
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
    
    // Améliorer les cartes d'horaires
    const horaireCards = document.querySelectorAll('.horaire-card');
    horaireCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 20px 40px rgba(22, 163, 74, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'var(--shadow)';
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Application chargée avec succès!');
    
    // Animer les éléments
    animerAlChargement();
    
    // Gérer le scroll
    gererScroll();
    
    // Améliorer les boutons
    ameliorerBoutons();
    
    // Améliorer les cartes
    ameliorerCartes();
    
    // Afficher les statistiques
    afficherStatistiques();
    
    // Ajouter un style pour l'animation ripple
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                width: 400px;
                height: 400px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

/* ============================================
   GESTION DES ÉVÉNEMENTS DE CLAVIER
   ============================================ */

document.addEventListener('keydown', function(event) {
    // Raccourci clavier: Maj + D pour afficher les statistiques
    if (event.shiftKey && event.key === 'D') {
        afficherStatistiques();
        afficherNotification('<i class="bi bi-graph-up"></i> Statistiques affichées dans la console', 'info');
    }
    
    // Raccourci clavier: Maj + C pour effacer les statistiques
    if (event.shiftKey && event.key === 'C') {
        if (confirm('Êtes-vous sûr de vouloir effacer l\'historique des téléchargements?')) {
            localStorage.removeItem('telechargements');
            afficherNotification('<i class="bi bi-trash"></i> Historique supprimé', 'success');
        }
    }
});

/* ============================================
   GESTION DE LA PERFORMANCE
   ============================================ */

// Optimiser les images et ressources
window.addEventListener('load', function() {
    console.log('Toutes les ressources sont chargées');
});

// Détecter la qualité de la connexion
if ('connection' in navigator) {
    const connexion = navigator.connection;
    
    connexion.addEventListener('change', function() {
        const vitesse = connexion.effectiveType;
        
        if (vitesse === '4g') {
            console.log('Connexion rapide détectée');
        } else if (vitesse === '3g') {
            console.log('Connexion modérée');
        } else {
            console.log('Connexion lente');
        }
    });
}

/* ============================================
   FONCTIONS UTILITAIRES
   ============================================ */

// Effacer le cache local
function effacerCache() {
    localStorage.clear();
    sessionStorage.clear();
    afficherNotification('<i class="bi bi-lightning-fill"></i> Cache effacé avec succès', 'success');
}

// Obtenir les informations du navigateur
function infoBrowserNavigateur() {
    const infos = {
        navigateur: navigator.userAgent,
        plateforme: navigator.platform,
        langue: navigator.language,
        online: navigator.onLine,
        ram: navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'Non disponible',
        cpu: navigator.hardwareConcurrency ? navigator.hardwareConcurrency + ' coeurs' : 'Non disponible'
    };
    
    console.table(infos);
    return infos;
}

/* ============================================
   SERVICE WORKER (OPTIONNEL)
   ============================================ */

// Enregistrer un service worker pour le mode hors ligne (si disponible)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Vous pourriez enregistrer un service worker ici
        // navigator.serviceWorker.register('sw.js');
        console.log('Application prête pour le mode hors ligne');
    });
}

/* ============================================
   VÉRIFICATION DE LA CONNEXION
   ============================================ */

window.addEventListener('online', function() {
    afficherNotification('<i class="bi bi-wifi"></i> Connexion Internet rétablie', 'success');
});

window.addEventListener('offline', function() {
    afficherNotification('<i class="bi bi-exclamation-triangle"></i> Connexion Internet perdue', 'error');
});

/* ============================================
   EXPORT DES FONCTIONS GLOBALES
   ============================================ */

// Rendre les fonctions disponibles globalement
window.telecharger = telecharger;
window.afficherStatistiques = afficherStatistiques;
window.effacerCache = effacerCache;
window.infoBrowserNavigateur = infoBrowserNavigateur;
