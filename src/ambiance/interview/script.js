/* ------------------------------------------------------------------
   Entretien : Max & Eleni (Opération Lygos)
   Scène de dialogue autonome, sur le modèle de l'ambiance Élysium.
   Deux persos, trois états de sprite chacun : neutre / parle / pensive.
   Fichiers attendus dans /img/lygos/ :
     eleni-neutre.png  eleni-parle.png  eleni-pensive.png
     max-neutre.png    max-parle.png    max-pensive.png

   Note : une même personne peut tenir la parole sur plusieurs lignes
   d'affilée. Chaque ligne = un clic. Découper un long propos en
   plusieurs entrées du même locuteur donne le rythme « posé » voulu.

   CONTRÔLE DU SPRITE
   Par défaut, celui qui parle est en "parle" et l'autre en "neutre".
   Pour forcer un état sur une réplique, ajoute "etat" à la ligne :
     { speaker: "Eleni", text: "...", etat: "pensive" }
   Valeurs possibles : "neutre", "parle", "pensive". Aucune restriction,
   tu peux taguer "pensive" (ou autre) où tu veux.
------------------------------------------------------------------ */

const CONVERSATION = [
  { speaker: "Narrateur", text: "Un coin tranquille a été aménagé au rez-de-chaussée de l'Élysium. Quelques fauteuils entourent une table basse." },
  { speaker: "Narrateur", text: "Max est déjà installée, un carnet de cuir posé sur les genoux." },
  { speaker: "Narrateur", text: "Eleni arrive quelques instants plus tard, une brassée de fleurs au creux du bras. Elle confie son bouquet à quelqu'un de l'assistance et rejoint la journaliste." },
  { speaker: "Narrateur", text: "Elle s'assoit en face, et glisse quelques mots à Max avant que celle-ci ne débute." },
  { speaker: "Max", text: "Mesdames mesdemoiselles messieurs, Goules et Descendants,", etat: "camera" },
  { speaker: "Max", text: "Amis de la Camarilla et Espions très habiles,", etat: "camera" },
  { speaker: "Max", text: "Gens de qualité qui nous suivent en chaque instant,", etat: "camera" },
  { speaker: "Max", text: "Curieux de bon goût,", etat: "camera" },
  { speaker: "Max", text: "Hôtes charmants et spectateurs lointains ;", etat: "camera" },
  { speaker: "Max", text: "En un mot comme en cent, mon public toujours chéri...", etat: "camera" },
  { speaker: "Max", text: "BONSOIR !", etat: "camera" },
  { speaker: "Max", text: "Nous nous retrouvons ce soir en compagnie de Eleni Pschalia, Tremere et infante de notre Héraut.", etat: "camera" },
  { speaker: "Max", text: "Eleni, ravie de vous voir enfin à nos côtés.", etat: "camera" },
  { speaker: "Eleni", text: "Je suis désolée pour le retard. J'étais au Jardin, et j'ai perdu la notion du temps." },
  { speaker: "Max", text: "On m'avait prévenue que vous aimiez vous faire attendre." },
  { speaker: "Eleni", text: "J'avais quelques plants à rentrer avant la nuit, et j'ai tendance à oublier l'heure quand je m'y mets." },
  { speaker: "Max", text: "Ou ça vous laisse le temps de décider de ce que vous allez me dire." },
  { speaker: "Narrateur", text: "Eleni sourit, sans se démonter." },
  { speaker: "Eleni", text: "Vous commencez fort." },
  { speaker: "Narrateur", text: "Max rit légèrement." },
  { speaker: "Max", text: "C'est mon métier. Vous savez pourquoi je voulais vous voir." },
  { speaker: "Eleni", text: "Je m'en doute. Mais je vous laisse le plaisir de poser la question." },
  { speaker: "Max", text: "L'université. J'y passe beaucoup de temps depuis quelques mois. Les étudiants, les professeurs... Votre nom revient. Souvent." },
  { speaker: "Max", text: "Celui de Gabriel aussi." },
  { speaker: "Eleni", text: "Je m'en doutais." },
  { speaker: "Max", text: "Il est convaincu que vous êtes mêlée à son arrestation. Et à force de l'entendre, je me demande pourquoi, lui, en est si sûr." },
  { speaker: "Eleni", text: "Je comprends pourquoi il peut le penser." },
  { speaker: "Eleni", text: "J'étais là, il me connaissait de vue, je fréquentais certaines des personnes impliquées. De son point de vue, ça suffit peut-être à faire un lien." },
  { speaker: "Max", text: "De son point de vue, mais pas du vôtre." },
  { speaker: "Eleni", text: "Non. Je n'ai rien fait contre Gabriel. Je ne lui ai pas tendu de piège, je n'ai pas cherché à le faire arrêter." },
  { speaker: "Eleni", text: "Je n'aurais rien à gagner à ce que les choses se passent de cette manière." },
  { speaker: "Max", text: "Personne ne vient jamais à une interview pour s'accuser, ça ne me dit pas grand-chose." },
  { speaker: "Eleni", text: "C'est juste. Mais vous m'avez posé la question, et je vous réponds." },
  { speaker: "Max", text: "Vous le connaissiez, pourtant." },
  { speaker: "Eleni", text: "Pas très bien. Je savais qu'il avait ses propres objectifs, des projets qu'il voulait mener à bien." },
  { speaker: "Eleni", text: "Il était déterminé. Je trouvais ça courageux, même si je lui aurais conseillé de prendre son temps.", etat: "pensive" },
  { speaker: "Max", text: "Vous ne lui en voulez pas de vous avoir accusée ?" },
  { speaker: "Eleni", text: "Non. Il a perdu beaucoup de choses en peu de temps. Je peux comprendre qu'il cherche quelqu'un à qui poser des questions." },
  { speaker: "Max", text: "C'est très généreux. Presque trop, pour quelqu'un qu'on traîne dans la boue depuis des mois." },
  { speaker: "Eleni", text: "Lui en vouloir ne me rendrait rien. À sa place, je voudrais aussi savoir ce qui s'est passé." },
  { speaker: "Max", text: "Vous n'avez pourtant rien répondu à ses accusations. Voilà plusieurs mois que personne n'a entendu parler de vous." },
  { speaker: "Max", text: "Cela a dû donner un coup à votre réputation." },
  { speaker: "Eleni", text: "Sophia m'a conseillé de ne pas le faire. Une réponse aurait donné encore plus d'importance à cette histoire." },
  { speaker: "Max", text: "Le silence vous arrange aussi. On ne peut pas vous reprendre sur ce que vous ne dites pas." },
  { speaker: "Eleni", text: "...", etat: "pensive" },
  { speaker: "Eleni", text: "Ce n'est pas faux. Mais Gabriel venait déjà de perdre assez de choses, et je n'avais pas envie d'en rajouter." },
  { speaker: "Narrateur", text: "Max fait tourner son carnet entre ses doigts, sans la quitter des yeux." },
  { speaker: "Max", text: "On raconte pourtant que vous avez bougé, juste avant son arrestation. Que vous tentiez de faire quelque chose." },
  { speaker: "Eleni", text: "C'est vrai. Je connaissais des gens des deux côtés, alors j'ai essayé de leur parler." },
  { speaker: "Eleni", text: "Je suis comme vous, je cherchais à comprendre ce qui se passait, et quels résultats pourraient ressortir de cette affaire." },
  { speaker: "Max", text: "Donc vous étiez très active, juste avant qu'il tombe." },
  { speaker: "Eleni", text: "J'ai surtout fait passer des messages. Demandé à certains de patienter, de ne pas prendre chaque remarque pour une provocation." },
  { speaker: "Eleni", text: "Je voulais éviter que les désaccords entre Brujah et Tremere retombent sur Gabriel ou sur moi. Ça n'a pas suffi." },
  { speaker: "Max", text: "Ou vous étiez au bon endroit, au bon moment. C'est peut-être ça qui le ronge." },
  { speaker: "Eleni", text: "Je ne peux pas l'empêcher de le lire ainsi. Je sais seulement ce que, moi, j'ai essayé de faire." },
  { speaker: "Max", text: "Il y avait donc bien des tensions à EGE." },
  { speaker: "Eleni", text: "Oui. La Fondation y a eu des intérêts pendant longtemps. Nous avons réduit notre présence après 2008, mais ça ne veut pas dire que nous ne connaissons plus personne là-bas." },
  { speaker: "Max", text: "Donc vous gardez un œil, sans jamais être responsables de rien. C'est une position confortable." },
  { speaker: "Eleni", text: "C'est surtout la vérité. EGE reste une institution importante, et nous y avons encore des relations, des raisons de suivre ce qui s'y passe." },
  { speaker: "Max", text: "Parlons un peu d'histoire, alors. La vôtre, dans cette ville. La Fondation n'est pas là depuis si longtemps : 1919, si je ne me trompe pas." },
  { speaker: "Max", text: "À l'échelle de la Camarilla, c'est presque hier." },
  { speaker: "Max", text: "Et dès votre arrivée, une première chantry. On me l'a d'abord racontée comme une rumeur, mais à force de recouper, je suis presque certaine qu'elle a bel et bien existé." },
  { speaker: "Max", text: "Montée juste après votre installation, et perdue du temps du grand incendie." },
  { speaker: "Eleni", text: "C'est une vieille histoire. Les débuts de la Fondation à İzmir ont été difficiles, et cette première chantry n'a pas duré. Je n'en connais que ce qu'on m'en a raconté ; c'était bien avant moi." },
  { speaker: "Max", text: "Bien avant vous. Reste à savoir ce qu'il en est aujourd'hui." },
  { speaker: "Narrateur", text: "Eleni ne répond pas tout de suite." },
  { speaker: "Eleni", text: "Là, je ne peux rien vous dire.", etat: "pensive" },
  { speaker: "Max", text: "Vous ne pouvez pas, ou vous ne voulez pas ?" },
  { speaker: "Eleni", text: "Il y a des choses dont ce n'est pas à moi de parler. Celle-là en fait partie." },
  { speaker: "Max", text: "Gabriel s'est donc retrouvé au milieu d'intérêts qui le dépassaient. Les vôtres, entre autres." },
  { speaker: "Eleni", text: "C'est possible. Mais je ne sais pas ce qu'il avait trouvé, ni qui a décidé de l'arrêter." },
  { speaker: "Max", text: "Vous êtes prudente." },
  { speaker: "Eleni", text: "J'essaie surtout de ne pas raconter de bêtises." },
  { speaker: "Narrateur", text: "Max esquisse un sourire, puis referme un instant son carnet." },
  { speaker: "Max", text: "Et en dehors de l'université ? On vous voit souvent au Jardin, ces derniers temps." },
  { speaker: "Eleni", text: "C'est là que je passe le plus clair de mon temps, à vrai dire." },
  { speaker: "Max", text: "Le Jardin a pourtant connu des jours meilleurs." },
  { speaker: "Eleni", text: "Oh, c'est certain. L'incendie remonte à près de quatre-vingt-dix ans, mais il a laissé des traces." },
  { speaker: "Eleni", text: "Des arbres abîmés, la terre qui a bougé par endroits. Certaines parcelles portent encore les marques du feu.", etat: "pensive" },
  { speaker: "Max", text: "Après tout ce temps ?" },
  { speaker: "Eleni", text: "Le Jardin est très ancien. Les premiers Toréadors qui l'ont aménagé connaissaient remarquablement bien les plantes et les sols, et avaient créé un équilibre qui s'est transmis pendant des siècles." },
  { speaker: "Eleni", text: "D'autant qu'on y produit du vin et des olives : la composition de la terre influence directement leur goût. On ne peut pas se permettre de tout bouleverser." },
  { speaker: "Max", text: "Et c'est à vous de remettre tout ça en état." },
  { speaker: "Eleni", text: "J'y contribue. Je m'occupe des arbres, des plantations, des sols." },
  { speaker: "Eleni", text: "J'essaie surtout de comprendre ce qui peut être sauvé, et ce qui demande encore du temps. C'est un travail patient.", etat: "pensive" },
  { speaker: "Max", text: "Vous avez donc trouvé votre place auprès des Soteristes." },
  { speaker: "Eleni", text: "Ils m'ont fait confiance, et j'en suis très heureuse. J'ai même pu aider à préserver certaines de leurs collections de plantes." },
  { speaker: "Max", text: "La confiance des Toréadors, l'accès au Jardin... Vous récoltez beaucoup, pour quelqu'un qui ne fait que jardiner." },
  { speaker: "Eleni", text: "Je passe mes nuits là-bas. Je considère que j'ai donné de moi pour cette confiance." },
  { speaker: "Max", text: "Et votre magie, dans tout ça ?" },
  { speaker: "Eleni", text: "Elle aide, mais elle ne remplace pas le travail. Je ne peux pas faire repousser un arbre centenaire ni retrouver la composition d'un sol en quelques minutes." },
  { speaker: "Max", text: "Je vais vous avouer quelque chose : je n'en ai jamais vu. On en parle sans arrêt, on me raconte des histoires, mais de mes propres yeux, jamais rien." },
  { speaker: "Narrateur", text: "Eleni l'observe un instant. Quelque chose, dans la façon dont Max le dit, semble la toucher." },
  { speaker: "Eleni", text: "Vous n'avez jamais vu de thaumaturgie ?" },
  { speaker: "Eleni", text: "Vous voulez que je vous montre ? Rien de dangereux, je vous le promets." },
  { speaker: "Max", text: "...Allez-y." },
  { speaker: "Narrateur", text: "Eleni se penche vers le bouquet et en retire une fleur dont la tige commence à plier. Elle l'effleure du bout des doigts, et peu à peu la tige se redresse, les pétales reprennent leur tenue." },
  { speaker: "Eleni", text: "Pour une fleur comme celle-ci, je peux faire quelque chose. Pour le reste, il faut apprendre à connaître le Jardin." },
  { speaker: "Narrateur", text: "Elle tend la fleur à Max, qui la fait tourner entre ses doigts sans la quitter des yeux." },
  { speaker: "Eleni", text: "Je ne vous montre pas ça pour vous impressionner. Juste pour que vous sachiez à quoi ça ressemble vraiment, la prochaine fois qu'on vous en racontera des horreurs." },
  { speaker: "Max", text: "C'est... moins visuel que ce que j'imaginais." },
  { speaker: "Narrateur", text: "Max fait encore tourner la fleur entre ses doigts, puis se reprend, comme gênée de s'être laissée surprendre." },
  { speaker: "Max", text: "Cela dit, c'est tombé pile au moment où je commençais à poser les mauvaises questions." },
  { speaker: "Narrateur", text: "Eleni rit doucement." },
  { speaker: "Eleni", text: "Vous voyez des plans partout. Cette fois-ci, il n'y en avait pas." },
  { speaker: "Max", text: "Une simple déformation professionnelle. Vous faites aussi ce genre de choses pour d'autres Clans ?" },
  { speaker: "Eleni", text: "Bien sûr. Je travaille avec Kejal sur un projet au palais d'hiver : nous essayons d'y réunir les bonnes conditions pour des plantes de l'Est. Il reste la température et l'humidité à régler, mais ça avance." },
  { speaker: "Max", text: "Des services aux Toréadors, du travail avec les Lasombra... Des amis un peu partout. C'est un très joli réseau, pour une apprentie." },
  { speaker: "Narrateur", text: "Eleni a un très bref temps d'arrêt." },
  { speaker: "Eleni", text: "Et bien, vous vous y connaissez." },
  { speaker: "Max", text: "Je me renseigne, ici et ailleurs, c'est à peu près tout ce que je sais faire. Ailleurs, les apprentis des Fondations sont moins visibles, ça se remarque." },
  { speaker: "Eleni", text: "J'ai eu la chance de rencontrer beaucoup de gens. Maliha passe souvent me voir au Jardin, et Nour aussi, de temps en temps." },
  { speaker: "Eleni", text: "Elle aime surtout avoir un endroit où rester tranquille, sans qu'on lui pose trop de questions. C'est une amie. Si elle veut être seule, je la laisse ; je lui garde une place quand elle passe, c'est tout." },
  { speaker: "Max", text: "Et ça tombe bien, pour les Tremere, qu'elle ait une amie comme vous." },
  { speaker: "Eleni", text: "Peut-être. Mais je ne choisis pas mes amis pour ce qu'ils rapportent. Ma Sire m'a toujours encouragée à entretenir de bonnes relations, c'est vrai ; ça ne les rend pas moins chers à mes yeux.", etat: "pensive" },
  { speaker: "Max", text: "Vous voyez, c'est justement ce qui me gêne : tout ce que vous me racontez tombe trop bien. Vous êtes exactement là où les Tremere rêveraient de vous voir, et vous le dites avec le sourire." },
  { speaker: "Narrateur", text: "Eleni rit doucement." },
  { speaker: "Eleni", text: "Sophia m'a préparée à cette conversation, je ne vais pas vous mentir. Elle m'a dit ce que vous risquiez de me demander." },
  { speaker: "Max", text: "Donc vous avez répété vos réponses." },
  { speaker: "Eleni", text: "J'ai réfléchi à ce que je voulais vous dire. Ça ne les rend pas moins vraies pour autant." },
  { speaker: "Max", text: "Ou ça les rend juste plus vides de sens." },
  { speaker: "Eleni", text: "...", etat: "pensive" },
  { speaker: "Eleni", text: "Vous ne me croirez pas, quoi que je réponde. C'est de bonne guerre." },
  { speaker: "Narrateur", text: "Max l'observe un long moment, puis rouvre son carnet." },
  { speaker: "Max", text: "Revenons à Gabriel. Si ce n'était pas vous, qui aurait voulu le faire arrêter ?" },
  { speaker: "Eleni", text: "Je ne sais pas." },
  { speaker: "Max", text: "Vraiment aucune idée ?" },
  { speaker: "Eleni", text: "J'ai entendu plusieurs versions, comme tout le monde. Mais rien qui me permette de dire que l'une est plus vraie qu'une autre, et je ne voudrais accuser personne à tort." },
  { speaker: "Max", text: "Toute la cour parle des Serpents. Les rumeurs sur leur présence à l'université, elles sont vraies ?" },
  { speaker: "Eleni", text: "Je les ai entendues aussi. Mais je ne connais pas assez leurs affaires pour vous dire ce qu'ils y chercheraient." },
  { speaker: "Max", text: "Mais vous ne démentez pas." },
  { speaker: "Eleni", text: "C'est possible, oui. Je ne vois pas pourquoi ils seraient les seuls à ne jamais s'intéresser à ce qui se passe à l'université." },
  { speaker: "Max", text: "Et puis il y a cette première chantry, celle dont vous me disiez qu'elle n'avait pas duré. Certains la placent justement sous l'université." },
  { speaker: "Max", text: "Une possession Tremere que vous auriez dû abandonner sous les pieds de tout le monde, ça éveillerait bien des curiosités. Peut-être celle de Serpents qui rôdent sur le même campus." },
  { speaker: "Narrateur", text: "Eleni fait lentement tourner le pied de son verre entre ses doigts." },
  { speaker: "Eleni", text: "On raconte beaucoup de choses sur ce qui dormirait sous cette université. Je serais bien incapable de vous dire ce qui est vrai.", etat: "pensive" },
  { speaker: "Eleni", text: "Et ce que les Serpents pourraient y chercher... c'est à eux qu'il faut le demander. Pas à moi." },
  { speaker: "Max", text: "Vous voyez, ça aussi, c'est habile. Vous ne les accusez pas, mais vous laissez la porte ouverte. Juste assez pour que je regarde ailleurs que vers vous." },
  { speaker: "Narrateur", text: "Eleni marque un bref silence." },
  { speaker: "Eleni", text: "Vous me prêtez beaucoup de calcul, pour une jardinière." },
  { speaker: "Max", text: "Je ne crois pas une seconde que vous ne soyez qu'une jardinière." },
  { speaker: "Narrateur", text: "Eleni reprend son verre. Max attend un instant, mais rien ne vient." },
  { speaker: "Max", text: "Et vous n'avez rien remarqué de particulier, là-bas ?" },
  { speaker: "Eleni", text: "Rien que je puisse vous rapporter avec certitude." },
  { speaker: "Narrateur", text: "Max note quelques mots, longuement, avant de refermer son carnet." },
  { speaker: "Max", text: "Je crois que j'ai de quoi vous laisser tranquille pour ce soir." },
  { speaker: "Eleni", text: "Vous ne me dérangez pas. Et vous devriez passer au Jardin, un de ces jours : Maliha m'a dit que vous lui manquiez." },
  { speaker: "Max", text: "Habile, encore. Vous finissez sur quelque chose que je ne peux pas refuser." },
  { speaker: "Narrateur", text: "Eleni sourit." },
  { speaker: "Eleni", text: "Ou alors je le pense vraiment. Les deux sont possibles.", etat: "pensive" },
  { speaker: "Max", text: "C'est bien ce qui m'ennuie, avec vous." },
  { speaker: "Eleni", text: "Les serres valent le détour, même en hiver. Et je pourrais vous montrer le palais d'hiver, avec Kejal." },
  { speaker: "Max", text: "Je vous prendrai au mot." },
  { speaker: "Eleni", text: "J'espère bien !" },
  { speaker: "Narrateur", text: "Eleni glisse une fleur entre celles de Max, puis retourne auprès des invités, déjà happée par une conversation sur les fleurs." },
  { speaker: "Narrateur", text: "Max la regarde faire un instant." },
  { speaker: "Max", text: "C'est maintenant la fin de notre émission.", etat: "camera" },
  { speaker: "Max", text: "Merci beaucoup de nous avoir écoutés, chers auditeurs et bien-aimé public.", etat: "camera" },
  { speaker: "Max", text: "Nous nous retrouverons d'ici peu. Prenez soin de vous en attendant.", etat: "camera" },
  { speaker: "Max", text: "Je ne vous laisse pas sans rien, cependant, car la prochaine fois, je recevrai sans aucun doute un invité rare et exceptionnel, un certain Giovanni que l'on dit médium.", etat: "camera" },
  { speaker: "Max", text: "Je laisse votre imagination vagabonder quant à l'identité de ce personnage d'ici là.", etat: "camera" },
  { speaker: "Max", text: "Encore merci pour votre présence, et que votre nuit soit belle.", etat: "camera" },
];

/* Quel sprite pour quel locuteur */
const ROLE_BY_SPEAKER = { Eleni: "eleni", Max: "max" };
const SPRITE_EL = {
  eleni: document.getElementById("sprite-eleni"),
  max: document.getElementById("sprite-max")
};
const SLOT_EL = {
  eleni: document.querySelector('.character-slot[data-role="eleni"]'),
  max: document.querySelector('.character-slot[data-role="max"]')
};

/* Départ d'Eleni : après la narration où elle « retourne auprès des invités »,
   elle a quitté le plateau. Pour l'outro de Max (face caméra), on la retire. */
const ELENI_EXIT = CONVERSATION.findIndex(
  (l) => l.speaker === "Narrateur" && /retourne aupr[eè]s des invit/i.test(l.text)
);

const speakerEl = document.getElementById("speaker");
const textEl = document.getElementById("dialogue-text");
const boxEl = document.getElementById("dialogue-box");
const continueEl = document.getElementById("continue");

const TYPE_SPEED = 30; // ms par caractère (plus bas = plus rapide)

let index = 0;
let typing = false;
let rafId = null;

const ETATS_VALIDES = ["neutre", "parle", "pensive", "camera"];

/* Poses alternatives par rôle. Quand un personnage enchaîne les répliques
   (parle) ou reste à écouter (neutre) sur plusieurs lignes d'affilée, on
   fait tourner ces listes pour éviter de rejouer le même geste à chaque
   clic (le va-et-vient de la main de Max, par ex.). Un seul élément = pose
   figée. L'alternance se réinitialise à chaque ligne de narration. */
const TALK_POSES = { max: ["parle", "parle2"], eleni: ["parle"] };
const IDLE_POSES = { max: ["neutre", "neutre2"], eleni: ["neutre"] };

function spriteSrc(role, state) {
  return "img/lygos/" + role + "-" + state + ".png";
}

function setSprite(role, state) {
  const img = SPRITE_EL[role];
  if (!img) return;
  const next = spriteSrc(role, state);
  if (img.getAttribute("src") !== next) img.setAttribute("src", next);
}

/* Début du bloc de dialogue courant : on remonte jusqu'à la dernière
   narration (exclue) ou le début de la scène. */
function blockStart(i) {
  let j = i;
  while (j > 0 && ROLE_BY_SPEAKER[CONVERSATION[j - 1].speaker]) j--;
  return j;
}

/* Pose du locuteur à l'indice i : fait tourner TALK_POSES[role] selon le
   nombre de prises de parole « libres » (sans etat forcé) déjà faites par
   ce rôle depuis le début du bloc. */
function pickTalkPose(role, i) {
  const poses = TALK_POSES[role] || ["parle"];
  if (poses.length < 2) return poses[0];
  let count = 0;
  for (let j = blockStart(i); j < i; j++) {
    const l = CONVERSATION[j];
    if (ROLE_BY_SPEAKER[l.speaker] === role && !ETATS_VALIDES.includes(l.etat)) count++;
  }
  return poses[count % poses.length];
}

/* Pose de l'auditeur à l'indice i : la pose ne change QUE d'un tour de
   parole à l'autre, jamais entre deux répliques du même locuteur. Ainsi,
   quand Eleni enchaîne plusieurs phrases, Max garde la même pose. On fait
   donc tourner IDLE_POSES selon le nombre de changements de locuteur depuis
   le début du bloc. */
function pickIdlePose(role, i) {
  const poses = IDLE_POSES[role] || ["neutre"];
  if (poses.length < 2) return poses[0];
  let turns = 0;
  for (let j = blockStart(i) + 1; j <= i; j++) {
    if (CONVERSATION[j].speaker !== CONVERSATION[j - 1].speaker) turns++;
  }
  return poses[turns % poses.length];
}

function updateStage(line) {
  const role = ROLE_BY_SPEAKER[line.speaker];

  // Une fois Eleni partie, son fauteuil est vide (outro de Max).
  const eleniGone = ELENI_EXIT >= 0 && index > ELENI_EXIT;
  SLOT_EL.eleni.classList.toggle("gone", eleniGone);

  if (!role) {
    // Ligne de narration : personne ne parle, les deux restent neutres
    boxEl.classList.add("narration");
    setSprite("eleni", "neutre");
    setSprite("max", "neutre");
    SLOT_EL.eleni.classList.remove("active");
    SLOT_EL.max.classList.remove("active");
    SLOT_EL.eleni.classList.add("idle");
    SLOT_EL.max.classList.add("idle");
    return;
  }

  boxEl.classList.remove("narration");
  const other = role === "eleni" ? "max" : "eleni";

  // Locuteur : "etat" forcé de la ligne (pensive...) sinon pose de parole
  // en alternance. Auditeur : pose d'écoute en alternance.
  const etat = ETATS_VALIDES.includes(line.etat) ? line.etat : pickTalkPose(role, index);
  setSprite(role, etat);
  setSprite(other, pickIdlePose(other, index));

  SLOT_EL[role].classList.add("active");
  SLOT_EL[role].classList.remove("idle");
  SLOT_EL[other].classList.remove("active");
  SLOT_EL[other].classList.add("idle");
}

function typeText(text) {
  typing = true;
  continueEl.classList.add("hidden");
  textEl.textContent = "";
  const total = text.length;
  let start = null;
  let shown = -1;
  cancelAnimationFrame(rafId);

  function step(ts) {
    if (start === null) start = ts;
    // Nombre de caractères attendus selon le temps réellement écoulé :
    // reste régulier même si une frame est sautée (pas de à-coups).
    let n = Math.floor((ts - start) / TYPE_SPEED);
    if (n > total) n = total;
    if (n !== shown) {
      textEl.textContent = text.slice(0, n);
      shown = n;
    }
    if (n >= total) {
      typing = false;
      continueEl.classList.remove("hidden");
      return;
    }
    rafId = requestAnimationFrame(step);
  }
  rafId = requestAnimationFrame(step);
}

function showLine() {
  const line = CONVERSATION[index];
  // La pièce reste dans le noir pendant l'intro de narration. Dès qu'un
  // personnage prend la parole (Max qui commence sa présentation), on
  // révèle la scène et on lance la musique d'intro, en même temps.
  if (!revealed && ROLE_BY_SPEAKER[line.speaker]) reveal();
  speakerEl.textContent = ROLE_BY_SPEAKER[line.speaker] ? line.speaker : "";
  updateStage(line);
  typeText(line.text);

  // Dernière réplique : on retire la flèche, la scène reste à l'écran
  const isLast = index >= CONVERSATION.length - 1;
  boxEl.dataset.last = isLast ? "1" : "0";
}

function revealFull() {
  cancelAnimationFrame(rafId);
  typing = false;
  textEl.textContent = CONVERSATION[index].text;
  continueEl.classList.remove("hidden");
}

function advance() {
  if (!started) return; // la scène n'a pas encore commencé
  if (typing) {
    revealFull();
    return;
  }
  if (index < CONVERSATION.length - 1) {
    index++;
    showLine();
  } else {
    // Fin : plus rien à avancer, on ferme sur un fondu au noir.
    continueEl.classList.add("hidden");
    endScene();
  }
}

/* Fin de l'émission : fondu au noir et extinction du son. */
let ended = false;
function endScene() {
  if (ended) return;
  ended = true;
  const fb = document.getElementById("fade-black");
  if (fb) fb.classList.add("on");
  fadeAudio(bedMusic, 0);
  fadeAudio(introMusic, 0);
}

boxEl.addEventListener("click", advance);
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    advance();
  }
});

/* --- Démarrage, musique, et petit habillage --- */
const startScreen = document.getElementById("start-screen");
const charactersEl = document.getElementById("characters");
const roomEl = document.getElementById("room");
const introMusic = document.getElementById("intro-music");
const bedMusic = document.getElementById("bed-music");

const INTRO_VOL = 0.5;  // volume de la musique d'intro (jingle)
const BED_VOL = 0.28;   // volume du BED en boucle

let started = false;
let revealed = false;
let musicMuted = false;

/* Fondu de volume générique sur un élément <audio>. */
function fadeAudio(aud, target, stepMs) {
  if (!aud) return;
  stepMs = stepMs || 120;
  const up = target >= aud.volume;
  const fade = setInterval(() => {
    let v = aud.volume + (up ? 0.03 : -0.03);
    v = Math.max(0, Math.min(1, v));
    aud.volume = v;
    if ((up && v >= target) || (!up && v <= target)) {
      aud.volume = target;
      clearInterval(fade);
    }
  }, stepMs);
}

/* Lance le BED en boucle (après la fin de la musique d'intro). */
function startBed() {
  if (!bedMusic) return;
  bedMusic.volume = 0;
  bedMusic.muted = musicMuted;
  bedMusic.play().then(() => fadeAudio(bedMusic, BED_VOL)).catch(() => {});
}

/* Révélation de la scène : au moment où Max commence à présenter, les
   sprites apparaissent, la pièce s'allume et la musique d'intro démarre,
   le tout en même temps. À la fin de l'intro, on enchaîne sur le BED. */
function reveal() {
  if (revealed) return;
  revealed = true;

  roomEl.classList.remove("intro");     // la pièce s'allume
  charactersEl.classList.add("enter");  // les sprites entrent en fondu

  if (introMusic) {
    introMusic.volume = INTRO_VOL;
    introMusic.muted = musicMuted;
    introMusic.play().catch(() => {});
    introMusic.addEventListener("ended", startBed, { once: true });
  } else {
    startBed();
  }
}

function startScene() {
  if (started) return;
  started = true;

  // Pendant toute l'intro de narration, la pièce reste dans le noir et
  // silencieuse. Pas de musique ici : elle démarre à la révélation.
  startScreen.classList.add("hidden");
  roomEl.classList.add("intro");

  setTimeout(() => {
    boxEl.classList.add("active");
    showLine();
  }, 900);
}

startScreen.addEventListener("click", startScene);
document.addEventListener("keydown", (e) => {
  if (!started && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    startScene();
  }
});

window.addEventListener("load", () => {
  setSprite("eleni", "neutre");
  setSprite("max", "neutre");
});
