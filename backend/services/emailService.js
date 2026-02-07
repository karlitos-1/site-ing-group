import nodemailer from 'nodemailer';

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // Envoyer un email d'accusé de réception pour les devis
  async sendQuoteAcknowledgment(quoteData) {
    try {
      const mailOptions = {
        from: `"ING-GROUPE Congo" <${process.env.SMTP_USER}>`,
        to: quoteData.email,
        subject: 'Accusé de réception de votre demande de devis - ING-GROUPE Congo',
        html: this.getQuoteAcknowledgmentTemplate(quoteData)
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('📧 Email d\'accusé de réception envoyé:', info.messageId);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('❌ Erreur envoi email accusé de réception:', error);
      return { success: false, error: error.message };
    }
  }

  // Envoyer un email de suivi personnalisé
  async sendQuoteFollowUp(quoteData, customMessage = null) {
    try {
      const mailOptions = {
        from: `"ING-GROUPE Congo" <${process.env.SMTP_USER}>`,
        to: quoteData.email,
        subject: 'Suivi de votre demande de devis - ING-GROUPE Congo',
        html: customMessage || this.getQuoteFollowUpTemplate(quoteData)
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('📧 Email de suivi envoyé:', info.messageId);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('❌ Erreur envoi email de suivi:', error);
      return { success: false, error: error.message };
    }
  }

  // Envoyer une réponse à un message de contact
  async sendMessageReply(messageData, replyText) {
    try {
      const mailOptions = {
        from: `"ING-GROUPE Congo" <${process.env.SMTP_USER}>`,
        to: messageData.email,
        subject: `Re: ${messageData.subject || 'Votre message'}`,
        html: this.getMessageReplyTemplate(messageData, replyText)
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('📧 Réponse au message envoyée:', info.messageId);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('❌ Erreur envoi réponse message:', error);
      return { success: false, error: error.message };
    }
  }

  // Template pour l'accusé de réception des devis
  getQuoteAcknowledgmentTemplate(quoteData) {
    return `
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Accusé de réception - ING-GROUPE Congo</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #0F172A 0%, #F97316 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <img src="https://ing-groupe.cg/INGLOGO.jpg" alt="ING-GROUPE Congo" style="max-width: 150px; height: auto;">
          <h1 style="color: white; margin: 20px 0 0 0; font-size: 24px;">Accusé de réception</h1>
        </div>

        <div style="background: white; border: 1px solid #e5e7eb; border-radius: 0 0 10px 10px; padding: 30px;">
          <p style="font-size: 18px; margin-bottom: 20px;">Cher(e) <strong>${quoteData.full_name}</strong>,</p>

          <p>Nous avons bien reçu votre demande de devis pour <strong>${quoteData.service_type || 'nos services'}</strong>.</p>

          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #0F172A;">Détails de votre demande :</h3>
            <ul style="margin: 10px 0;">
              <li><strong>Service demandé :</strong> ${quoteData.service_type || 'Non spécifié'}</li>
              <li><strong>Budget estimé :</strong> ${quoteData.budget_range || 'Non spécifié'}</li>
              <li><strong>Entreprise :</strong> ${quoteData.company || 'Non spécifiée'}</li>
              <li><strong>Date de réception :</strong> ${new Date().toLocaleDateString('fr-FR')}</li>
            </ul>
          </div>

          <p><strong>Votre demande est actuellement en cours d'examen.</strong> Notre équipe technique va analyser votre projet et vous contactera dans les plus brefs délais pour vous fournir une proposition détaillée.</p>

          <p>Nous vous remercions de votre confiance et restons à votre disposition pour toute information complémentaire.</p>

          <div style="border-top: 1px solid #e5e7eb; margin: 30px 0; padding-top: 20px;">
            <p style="margin: 5px 0;"><strong>Contact :</strong> contact@ing-groupe.cg</p>
            <p style="margin: 5px 0;"><strong>Téléphone :</strong> +242 XX XXX XX XX</p>
            <p style="margin: 5px 0;"><strong>Site web :</strong> <a href="https://ing-groupe.cg" style="color: #F97316;">ing-groupe.cg</a></p>
          </div>

          <p style="color: #6b7280; font-size: 14px; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
            Cet email a été envoyé automatiquement. Merci de ne pas y répondre directement.
          </p>
        </div>
      </body>
      </html>
    `;
  }

  // Template pour le suivi des devis
  getQuoteFollowUpTemplate(quoteData) {
    return `
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Suivi de votre demande - ING-GROUPE Congo</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #0F172A 0%, #F97316 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <img src="https://ing-groupe.cg/INGLOGO.jpg" alt="ING-GROUPE Congo" style="max-width: 150px; height: auto;">
          <h1 style="color: white; margin: 20px 0 0 0; font-size: 24px;">Suivi de votre demande</h1>
        </div>

        <div style="background: white; border: 1px solid #e5e7eb; border-radius: 0 0 10px 10px; padding: 30px;">
          <p style="font-size: 18px; margin-bottom: 20px;">Cher(e) <strong>${quoteData.full_name}</strong>,</p>

          <p>Nous espérons que vous allez bien. Nous souhaitons vous informer que <strong>votre demande de devis est actuellement en cours d'examen</strong> par notre équipe technique.</p>

          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #0F172A;">Prochaines étapes :</h3>
            <ol style="margin: 10px 0;">
              <li>Analyse technique de votre projet</li>
              <li>Évaluation des ressources nécessaires</li>
              <li>Préparation d'une proposition détaillée</li>
              <li>Contact téléphonique pour finaliser les détails</li>
            </ol>
          </div>

          <p>Nous nous engageons à vous recontacter <strong>dans un délai maximum de 48 heures</strong> pour vous présenter notre offre personnalisée.</p>

          <p>N'hésitez pas à nous contacter directement si vous avez des questions urgentes.</p>

          <div style="border-top: 1px solid #e5e7eb; margin: 30px 0; padding-top: 20px;">
            <p style="margin: 5px 0;"><strong>Contact :</strong> contact@ing-groupe.cg</p>
            <p style="margin: 5px 0;"><strong>Téléphone :</strong> +242 XX XXX XX XX</p>
            <p style="margin: 5px 0;"><strong>Site web :</strong> <a href="https://ing-groupe.cg" style="color: #F97316;">ing-groupe.cg</a></p>
          </div>

          <p style="color: #6b7280; font-size: 14px; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
            Cet email a été envoyé automatiquement. Pour toute urgence, contactez-nous directement.
          </p>
        </div>
      </body>
      </html>
    `;
  }

  // Template pour les réponses aux messages
  getMessageReplyTemplate(messageData, replyText) {
    return `
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Réponse à votre message - ING-GROUPE Congo</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #0F172A 0%, #F97316 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <img src="https://ing-groupe.cg/INGLOGO.jpg" alt="ING-GROUPE Congo" style="max-width: 150px; height: auto;">
          <h1 style="color: white; margin: 20px 0 0 0; font-size: 24px;">Réponse à votre message</h1>
        </div>

        <div style="background: white; border: 1px solid #e5e7eb; border-radius: 0 0 10px 10px; padding: 30px;">
          <p style="font-size: 18px; margin-bottom: 20px;">Cher(e) <strong>${messageData.name}</strong>,</p>

          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #F97316;">
            <h3 style="margin-top: 0; color: #0F172A;">Votre message original :</h3>
            <p style="margin: 10px 0; font-style: italic; color: #6b7280;">"${messageData.message}"</p>
          </div>

          <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0ea5e9;">
            <h3 style="margin-top: 0; color: #0F172A;">Notre réponse :</h3>
            <div style="margin: 10px 0; white-space: pre-wrap;">${replyText}</div>
          </div>

          <p>Nous restons à votre disposition pour toute information complémentaire.</p>

          <div style="border-top: 1px solid #e5e7eb; margin: 30px 0; padding-top: 20px;">
            <p style="margin: 5px 0;"><strong>Contact :</strong> contact@ing-groupe.cg</p>
            <p style="margin: 5px 0;"><strong>Téléphone :</strong> +242 XX XXX XX XX</p>
            <p style="margin: 5px 0;"><strong>Site web :</strong> <a href="https://ing-groupe.cg" style="color: #F97316;">ing-groupe.cg</a></p>
          </div>

          <p style="color: #6b7280; font-size: 14px; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
            Cordialement,<br>
            L'équipe ING-GROUPE Congo
          </p>
        </div>
      </body>
      </html>
    `;
  }
}

export const emailService = new EmailService();