import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        about: "About",
        literacy: "Literacy",
        program: "Program",
        projects: "Projects",
        contact: "Contact",
        donate: "Donate",
        org: "Organisation",
        goals: "Goals",
        team: "Team",
        sponsors: "Sponsors",
        definition: "Definition",
        causes: "Causes",
        consequences: "Consequences",
        school: "School Program",
        job: "Job Training",
        other: "Other"
      },
      home: {
        heroTitle: "Learning to read and write is a human right",
        heroSubtitle: "Our mission is to empower every individual with the fundamental tools of literacy and education for a life of dignity and opportunity.",
        learnMore: "Learn More",
        missionTitle: "Our Mission",
        missionDesc: "To provide quality education and literacy programs that empower individuals and strengthen communities in Brussels and beyond.",
        stats: {
          members: "Active Members",
          students: "Students Helped",
          programs: "Active Programs",
          countries: "Regional Reach"
        }
      },
      contact: {
        title: "Get in Touch",
        subtitle: "We would love to hear from you. Reach out for any inquiries or to get involved.",
        address: "Address",
        email: "Email",
        phone: "Phone",
        followUs: "Follow Us",
        form: {
          name: "Name",
          email: "Email",
          subject: "Subject",
          message: "Message",
          human: "I am human",
          submit: "Send Message",
          charsLeft: "characters remaining"
        }
      }
    }
  },
  fr: {
    translation: {
      nav: {
        about: "À propos",
        literacy: "Alphabétisation",
        program: "Programme",
        projects: "Projets",
        contact: "Contact",
        donate: "Faire un don",
        org: "Organisation",
        goals: "Objectifs",
        team: "Équipe",
        sponsors: "Sponsors",
        definition: "Définition",
        causes: "Causes",
        consequences: "Conséquences",
        school: "Programme Scolaire",
        job: "Formation Professionnelle",
        other: "Autre"
      },
      home: {
        heroTitle: "Apprendre à lire et à écrire est un droit humain",
        heroSubtitle: "Notre mission est de donner à chaque individu les outils fondamentaux de l'alphabétisation et de l'éducation pour une vie de dignité et d'opportunités.",
        learnMore: "En savoir plus",
        missionTitle: "Notre Mission",
        missionDesc: "Fournir des programmes d'éducation et d'alphabétisation de qualité qui autonomisent les individus et renforcent les communautés à Bruxelles et au-delà.",
        stats: {
          members: "Membres Actifs",
          students: "Étudiants Aidés",
          programs: "Programmes Actifs",
          countries: "Portée Régionale"
        }
      },
      contact: {
        title: "Contactez-nous",
        subtitle: "Nous serions ravis de vous entendre. Contactez-nous pour toute demande de renseignements ou pour vous impliquer.",
        address: "Adresse",
        email: "Email",
        phone: "Téléphone",
        followUs: "Suivez-nous",
        form: {
          name: "Nom",
          email: "Email",
          subject: "Sujet",
          message: "Message",
          human: "Je suis un humain",
          submit: "Envoyer le message",
          charsLeft: "caractères restants"
        }
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;