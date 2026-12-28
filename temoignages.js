/*
  TÉMOIGNAGES DU SITE — fichier à modifier
  ------------------------------------------
  Chaque témoignage est un bloc entre { } séparé par une virgule.

  texte      : le témoignage en français (entre guillemets droits ")
  texte_en   : la version anglaise (facultatif)
  traduit    : true si la version anglaise est une traduction (affiche "(translated)")
  auteur     : ce qui s'affiche sous la citation, en français
  auteur_en  : la même chose en anglais (facultatif)
  accueil    : true pour l'afficher sur la page d'accueil, false sinon
  page       : l'étude de cas où l'afficher : "copilot", "bnp-paribas", "sanofi",
               "ugap", "valeo", "deloitte", ou "" pour aucune

  RÈGLES
  - Ne publiez que ce que le client a autorisé dans le formulaire
    (avec son nom, sans son nom, ou anonyme).
  - Si le texte contient un guillemet droit ", écrivez \" à la place.
  - Pour ajouter un témoignage : copiez un bloc { ... }, collez-le en dessous,
    mettez une virgule entre les deux, modifiez le texte.
  - Puis déposez ce fichier sur GitHub, à la racine du site.
*/
window.TEMOIGNAGES = [
  {
    texte: "Elle a su rapidement appréhender un écosystème projet complexe, comprendre les rôles de chaque acteur et adapter sa communication et sa posture en fonction des interlocuteurs. Personne créative et débordante d'idées, très à l'écoute des retours.",
    texte_en: "She quickly grasped a complex project ecosystem, understood each stakeholder's role and adapted her communication and stance to each audience. Creative and full of ideas, very receptive to feedback.",
    traduit: true,
    auteur: "Product Owner · Valeo · recommandation, décembre 2026",
    auteur_en: "Product Owner · Valeo · recommendation, December 2026",
    accueil: true,
    page: "valeo"
  },
  {
    texte: "Un véritable atout pour stabiliser la mission et rassurer le client. Thecha a rapidement pris en main des sujets complexes dans un contexte exigeant, apportant autonomie, rigueur et stabilité à l'équipe projet.",
    texte_en: "A real asset in stabilising the assignment and reassuring the client. Thecha quickly took ownership of complex topics in a demanding context, bringing autonomy, rigour and stability to the project team.",
    traduit: true,
    auteur: "Transformation Digitale · BNP Paribas",
    auteur_en: "Digital Transformation · BNP Paribas",
    accueil: true,
    page: "bnp-paribas"
  },
  {
    texte: "Un engagement fort et une montée en puissance remarquable. Dans un programme international à forte intensité, Thecha s'est intégrée rapidement et a contribué avec leadership et sens du delivery.",
    texte_en: "Strong commitment and a remarkable ramp-up. In a high-intensity international programme, Thecha integrated quickly and contributed with leadership and a strong sense of delivery.",
    traduit: true,
    auteur: "PMO Programme · Sanofi",
    auteur_en: "Programme PMO · Sanofi",
    accueil: true,
    page: "sanofi"
  }
];
