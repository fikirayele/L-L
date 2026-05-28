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
        heroSubtitle:
          "Our mission is to empower every individual with literacy and education for a better life.",
        learnMore: "Learn More",

        missionTitle: "Our Mission",
        missionDesc:
          "To provide quality education and literacy programs that empower individuals and strengthen communities.",

        stats: {
          members: "Active Members",
          students: "Students Helped",
          programs: "Programs",
          countries: "Reach"
        },

        programs: {
          title: "Our Featured Programs",
          desc:
            "We offer diverse programs tailored to meet community needs and empower individuals."
        },

        projects: {
          title: "Latest Projects",
          desc:
            "Discover how we are making a difference through education and development initiatives."
        },

        testimonials: {
          title: "Voices of Change"
        }
      },

      contact: {
        title: "Get in Touch",
        subtitle: "We would love to hear from you.",

        address: "Address",
        email: "Email",
        phone: "Phone",

        form: {
          name: "Full Name",
          email: "Email Address",
          subject: "Subject",
          message: "Message",
          human: "I am human",
          submit: "Send Message",
          charsLeft: "characters remaining"
        }
      },

      about: {
        organisation:
          "Likro & Lihtov is a school for illiterate women in the Democratic Republic of Congo with centers in Barumbu and Matete.",

        goals: {
          title: "Our Goals",
          list: [
            "Reduce illiteracy among women",
            "Improve self-confidence",
            "Support economic independence",
            "Promote education rights"
          ]
        },

        team: {
          title: "Our Team"
        },

        sponsors: {
          title: "Our Sponsors"
        }
      },

      literacy: {
        intro:
          "Literacy is a fundamental human right and essential for personal development.",

        definition: {
          illiterate:
            "A person who cannot read or write because they never learned.",
          illiteracy: "The condition of being unable to read and write.",
          unlettered:
            "A person with limited reading and writing skills.",
          literacy:
            "The ability to read, write, and understand basic information."
        },

        causes: {
          title: "Causes of Illiteracy",
          list: [
            "Low income",
            "Low education background",
            "Limited practice",
            "School dropout"
          ]
        },

        consequences: {
          title: "Consequences of Illiteracy",
          list: [
            "Difficulty finding jobs",
            "Financial insecurity",
            "Social isolation",
            "Low economic participation"
          ]
        }
      },

      program: {
        title: "Our Programs",

        school: {
          title: "School Program",
          desc: "Basic education for children and youth."
        },

        literacy: {
          title: "Literacy Program",
          desc: "Reading and writing training for adults."
        },

        job: {
          title: "Job Training",
          desc: "Skills development and entrepreneurship support."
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
        school: "Programme scolaire",
        job: "Formation professionnelle",
        other: "Autre"
      },

      home: {
        heroTitle: "Apprendre à lire et à écrire est un droit humain",
        heroSubtitle:
          "Notre mission est de donner à chaque individu les outils de l’éducation.",
        learnMore: "En savoir plus",

        missionTitle: "Notre mission",
        missionDesc:
          "Fournir une éducation de qualité pour renforcer les communautés.",

        stats: {
          members: "Membres actifs",
          students: "Étudiants aidés",
          programs: "Programmes",
          countries: "Portée"
        },

        programs: {
          title: "Nos programmes",
          desc:
            "Nous offrons différents programmes pour répondre aux besoins de la communauté."
        },

        projects: {
          title: "Derniers projets",
          desc:
            "Découvrez nos actions sur le terrain."
        },

        testimonials: {
          title: "Témoignages"
        }
      },

      contact: {
        title: "Contactez-nous",
        subtitle: "Nous serions ravis de vous entendre.",

        address: "Adresse",
        email: "Email",
        phone: "Téléphone",

        form: {
          name: "Nom complet",
          email: "Adresse email",
          subject: "Sujet",
          message: "Message",
          human: "Je suis un humain",
          submit: "Envoyer",
          charsLeft: "caractères restants"
        }
      },

      literacy: {
        intro:
          "L’alphabétisation est un droit humain fondamental.",

        definition: {
          illiterate: "Personne ne sachant ni lire ni écrire.",
          illiteracy: "État d’analphabétisme.",
          unlettered: "Personne avec compétences limitées.",
          literacy: "Capacité de lire et écrire."
        },

        causes: {
          title: "Causes de l’analphabétisme",
          list: [
            "Faible revenu",
            "Manque d’éducation",
            "Peu de pratique",
            "Abandon scolaire"
          ]
        },

        consequences: {
          title: "Conséquences",
          list: [
            "Difficulté à trouver un emploi",
            "Précarité financière",
            "Isolement social",
            "Faible participation économique"
          ]
        }
      },

      program: {
        title: "Programmes",

        school: {
          title: "Programme scolaire",
          desc: "Éducation de base pour enfants."
        },

        literacy: {
          title: "Alphabétisation",
          desc: "Apprentissage de la lecture et écriture."
        },

        job: {
          title: "Formation professionnelle",
          desc: "Compétences pour l’emploi."
        }
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  interpolation: {
    escapeValue: false
  }
});

export default i18n;