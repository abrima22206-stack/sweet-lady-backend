
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

async function envoyerConfirmationRdv({
  nom,
  courriel,
  service,
  dateISO,
  heure
}) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    throw new Error('Configuration Gmail manquante.');
  }

  await transporter.sendMail({
    from: `"Sweet Lady" <${process.env.GMAIL_USER}>`,
    to: courriel,
    subject: 'Confirmation de votre rendez-vous - Sweet Lady',
    text: `Bonjour ${nom},

Votre rendez-vous chez Sweet Lady est confirmé !

Service : ${service}
Date : ${dateISO}
Heure : ${heure}

Merci pour votre confiance !

Sweet Lady`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:550px;margin:auto;padding:25px;color:#444;background:#fffaf7;">
        <h1 style="color:#bd8b91;text-align:center;">Sweet Lady</h1>
        <h2>Votre rendez-vous est confirmé !</h2>
        <p>Bonjour ${echapperHTML(nom)},</p>
        <p>Nous avons le plaisir de confirmer votre réservation.</p>
        <div style="background:#f8eeee;padding:18px;border-radius:10px;">
          <p><strong>Service :</strong> ${echapperHTML(service)}</p>
          <p><strong>Date :</strong> ${echapperHTML(dateISO)}</p>
          <p><strong>Heure :</strong> ${echapperHTML(heure)}</p>
        </div>
        <p>Merci pour votre confiance !</p>
        <p style="color:#bd8b91;">À bientôt chez Sweet Lady 💗</p>
      </div>
    `
  });
}

function echapperHTML(texte) {
  return String(texte).replace(/[&<>"']/g, caractere => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[caractere]);
}

module.exports = { envoyerConfirmationRdv };
