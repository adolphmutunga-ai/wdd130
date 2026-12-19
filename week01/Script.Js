
/* =================================================
   PENIEL DECOR - SCRIPT PRINCIPAL
================================================= */

/ 1. CONFIGURATION /

const CONFIG = {
  whatsapp: "243989043536",
  email: "adolphmutunga@gmail.com",

  address: "Adresse exacte de Peniel Decor, Kinshasa Gombe ref/Lycée Shaumba",
  coordinates: "",

  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: ""
  }
};


/* 2. MENU MOBILE */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}


/* 3. GALERIE PHOTOS */

const photos = [
  { title: "Mariage civil 1", category: "civil", image: "images/mariage1 .jpg" },
  { title: "Mariage civil 2", category: "civil", image: "images/mariage2.jpg" },

  { title: "Mariage coutumier 1", category: "coutumier", image: "images/coutumier1.jpg" },
  { title: "Mariage coutumier 2", category: "coutumier", image: "images/coutumier2.jpg" },

  { title: "Demande en mariage 1", category: "demande", image: "images/demande1.jpg" },
  { title: "Demande en mariage 2", category: "demande", image: "images/demande2.jpg" },

  { title: "Anniversaire 1", category: "anniversaire", image: "images/anniversaire1.jpg" },
  { title: "Anniversaire 2", category: "anniversaire", image: "images/anniversaire2.jpg" },

  { title: "Décoration de deuil 1", category: "deuil", image: "images/deuil1.jpg" },
  { title: "Décoration de deuil 2", category: "deuil", image: "images/deuil2.jpg" }
];

const gallery = document.getElementById("gallery");

function displayPhotos(filter = "all") {
  if (!gallery) return;

  gallery.innerHTML = "";
ss
  const filteredPhotos = photos.filter(photo =>
    filter === "all" || photo.category === filter
  );

  filteredPhotos.forEach(photo => {
    const card = document.createElement("article");
    card.className = "gallery-card";

    const img = document.createElement("img");
    img.src = photo.image;
    img.alt = photo.title;
    img.loading = "lazy";

    img.onerror = () => {
      img.style.display = "none";
      card.style.background = "linear-gradient(135deg,#171717,#80632e)";
    };

    const caption = document.createElement("p");
    caption.textContent = photo.title;

    card.append(img, caption);
    gallery.appendChild(card);
  });
}

displayPhotos();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    displayPhotos(button.dataset.filter);
  });
});


/* 4. CATALOGUE DE LOCATION */

const materials = [
  { name: "Chaises événementielles", image: "images/materiel1.jpg" },
  { name: "Tables de réception", image: "images/materiel2.jpg" },
  { name: "Décorations florales", image: "images/materiel3.jpg" },
  { name: "Accessoires décoratifs", image: "images/materiel4.jpg" }
];

const rentalGrid = document.getElementById("rentalGrid");
const materialSelect = document.getElementById("material");
const serviceSelect = document.getElementById("service");
const materialField = document.getElementById("materialField");

materials.forEach(item => {

  if (rentalGrid) {
    const card = document.createElement("article");
    card.className = "rental-card";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.loading = "lazy";

    img.onerror = () => {
      img.style.display = "none";
    };

    const content = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = item.name;

    const button = document.createElement("button");
    button.className = "btn";
    button.type = "button";
    button.textContent = "Choisir ce matériel";

    button.addEventListener("click", () => {
      if (serviceSelect) {
        serviceSelect.value = "Location de matériels";
      }

      if (materialSelect) {
        materialSelect.value = item.name;
      }

      if (materialField) {
        materialField.hidden = false;
      }

      document.getElementById("reservation")?.scrollIntoView({
        behavior: "smooth"
      });
    });

    content.append(title, button);
    card.append(img, content);
    rentalGrid.appendChild(card);
  }

  if (materialSelect) {
    const option = document.createElement("option");
    option.value = item.name;
    option.textContent = item.name;
    materialSelect.appendChild(option);
  }
});


/* 5. CHOIX DU SERVICE */

if (serviceSelect && materialField) {

  serviceSelect.addEventListener("change", () => {

    materialField.hidden =
      serviceSelect.value !== "Location de matériels";

    if (materialField.hidden && materialSelect) {
      materialSelect.value = "";
    }

  });

}


/* 6. FORMULAIRE DE RESERVATION */

const bookingForm = document.getElementById("bookingForm");
const sendOptions = document.getElementById("sendOptions");

let bookingMessage = "";

if (bookingForm) {

  bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    const data = new FormData(bookingForm);

    const name = String(data.get("clientName") || "").trim();
    const phone = String(data.get("clientPhone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const material = String(data.get("material") || "").trim();
    const date = String(data.get("eventDate") || "").trim();
    const time = String(data.get("eventTime") || "").trim();
    const place = String(data.get("eventPlace") || "").trim();
    const details = String(data.get("details") || "").trim();

    if (!name || !phone || !service || !date || !time || !place) {
      alert("Veuillez compléter tous les champs obligatoires.");
      return;
    }

    if (
      service === "Location de matériels" &&
      !material
    ) {
      alert("Veuillez choisir le matériel à louer.");
      return;
    }

    bookingMessage =
`BONJOUR PENIELLE DÉCOR !

Je souhaite effectuer une réservation.

Nom : ${name}
Téléphone : ${phone}
Service : ${service}
Matériel : ${material || "Non concerné"}
Date : ${date}
Heure : ${time}
Lieu : ${place}

Précisions :
${details || "Aucune précision supplémentaire."}

Merci de me contacter pour discuter des détails et du prix.

Cordialement.`;

    if (sendOptions) {
      sendOptions.hidden = false;

      sendOptions.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }

  });

}


/* 7. ENVOI PAR WHATSAPP */

const sendWhatsApp = document.getElementById("sendWhatsApp");

if (sendWhatsApp) {

  sendWhatsApp.addEventListener("click", () => {

    if (!bookingMessage) {
      alert("Veuillez d'abord remplir et valider le formulaire.");
      return;
    }

    const number = CONFIG.whatsapp.replace(/\D/g, "");

    if (!number) {
      alert("Le numéro WhatsApp n'est pas configuré.");
      return;
    }

    const url =
      `https://wa.me/${number}?text=${encodeURIComponent(bookingMessage)}`;

    // Ouvre WhatsApp dans l'onglet actuel.
    window.location.assign(url);

  });

}


/* 8. ENVOI PAR EMAIL - GMAIL */

const sendEmail = document.getElementById("sendEmail");

if (sendEmail) {

  sendEmail.addEventListener("click", () => {

    if (!bookingMessage) {
      alert("Veuillez d'abord remplir et valider le formulaire.");
      return;
    }

    const subject =
      "Nouvelle demande de réservation - Penielle Décor";

    const gmailURL =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + encodeURIComponent(CONFIG.email) +
      "&su=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(bookingMessage);

    window.open(gmailURL, "_blank");

  });

}


/* 9. LOCALISATION GOOGLE MAPS */

const mapLink = document.getElementById("mapLink");
const addressElement = document.getElementById("businessAddress");

if (addressElement) {
  addressElement.textContent = CONFIG.address;
}

if (mapLink) {

  const destination = CONFIG.coordinates.trim()
    ? CONFIG.coordinates
    : CONFIG.address;

  mapLink.href =
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;

  mapLink.target = "_blank";
  mapLink.rel = "noopener noreferrer";

}


/* 10. RESEAUX SOCIAUX */

Object.entries(CONFIG.social).forEach(([network, url]) => {

  const link = document.getElementById(network);

  if (!link) return;

  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.style.opacity = "0.5";
    link.title = "Lien à configurer";
  }

});
S

/* 11. ANNEE AUTOMATIQUE */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
