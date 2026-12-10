const CONVERSATION = [
  { speaker: "Narrateur", text: "Un coin tranquille a été aménagé au rez-de-chaussée de l'Élysium. Quelques fauteuils entourent une table basse." },
  { speaker: "Narrateur", text: "Max est déjà installée, un carnet de cuir posé sur les genoux." },
  { speaker: "Narrateur", text: "Eleni arrive quelques instants plus tard, une brassée de fleurs au creux du bras. Elle confie son bouquet à quelqu'un de l'assistance et rejoint la journaliste." },
  { speaker: "Narrateur", text: "Elle s'assoit en face, et glisse quelques mots à Max avant que celle-ci ne débute." },

  { speaker: "Max", text: "Mesdames, mesdemoiselles, messieurs, Goules et Descendants,", etat: "camera" },
  { speaker: "Max", text: "Amis de la Camarilla et espions très habiles,", etat: "camera" },
  { speaker: "Max", text: "Gens de qualité qui nous suivent en chaque instant,", etat: "camera" },
  { speaker: "Max", text: "Curieux de bon goût, hôtes charmants et spectateurs lointains...", etat: "camera" },
  { speaker: "Max", text: "En un mot comme en cent, mon public toujours chéri...", etat: "camera" },
  { speaker: "Max", text: "BONSOIR !", etat: "camera" },
  { speaker: "Max", text: "Nous nous retrouvons ce soir en compagnie d'Eleni Paschalia, Tremere et infante de notre Héraut.", etat: "camera" },
  { speaker: "Max", text: "Vous tous qui nous écoutez, vous la connaissez déjà un peu. De nom, de réputation, ou via les bruits de couloirs récents.", etat: "camera" },
  { speaker: "Max", text: "Mais ce soir, je ne veux pas me contenter des rumeurs et des grandes manœuvres. Je veux vous parler d'elle. De ce qu'elle fait de ses nuits, de qui elle est vraiment, pour que vous appreniez enfin à la connaître.", etat: "camera" },
  { speaker: "Max", text: "Eleni, ravie de vous voir enfin à nos côtés.", etat: "camera" },

  { speaker: "Eleni", text: "Bonsoir Max, je suis ravie de pouvoir enfin etre ici avec vous." },
  { speaker: "Eleni", text: "Je suis désolée pour le retard. J'étais au Jardin, et j'ai perdu la notion du temps." },
  { speaker: "Max", text: "On m'avait prévenue que vous aimiez vous faire désirer." },
  { speaker: "Eleni", text: "J'avais quelques plants à rentrer avant la nuit, rien de bien grave, mais rien qui puisse etre négligé." },
  { speaker: "Max", text: "Ou alors ça vous laisse le temps de choisir ce que vous allez bien vouloir me dire." },
  { speaker: "Narrateur", text: "Eleni sourit, sans se démonter." },
  { speaker: "Eleni", text: "Vous commencez fort." },
  { speaker: "Narrateur", text: "Max rit légèrement." },
  { speaker: "Max", text: "C'est mon métier, je n'y peux rien. Vous savez pourquoi je voulais vous voir." },
  { speaker: "Eleni", text: "Je m'en doute. Mais je vous laisse le plaisir de poser la question." },

  { speaker: "Max", text: "Je vous avais promis qu'on parlerait de vous. On y vient, promis. Mais votre nom traîne beaucoup à l'université depuis quelques mois. Et celui de Gabriel aussi." },
  { speaker: "Eleni", text: "C'est correct." },
  { speaker: "Max", text: "Il est convaincu que vous êtes mêlée à son arrestation. Et à force de l'entendre, je me demande pourquoi, lui, en est si sûr." },
  { speaker: "Eleni", text: "A vrai dire, je comprends pourquoi il peut le penser." },
  { speaker: "Eleni", text: "J'étais là, il me connaissait de vue, je fréquentais certaines des personnes impliquées. De son point de vue, ça suffit peut-être à faire un lien." },
  { speaker: "Max", text: "De son point de vue, mais pas du vôtre." },
  { speaker: "Eleni", text: "Non. Je n'ai rien fait contre Gabriel. Je ne lui ai pas tendu de piège, je n'ai pas cherché à le faire arrêter." },
  { speaker: "Eleni", text: "Je n'aurais rien à gagner à ce que les choses se passent de cette manière." },
  { speaker: "Max", text: "Remarquez, personne ne vient jamais sur ce fauteuil pour s'accuser. Vous me pardonnerez d'en espérer un peu plus." },
  { speaker: "Eleni", text: "C'est juste. Mais vous m'avez posé la question, et je vous réponds." },
  { speaker: "Max", text: "Vous le connaissiez, pourtant." },
  { speaker: "Eleni", text: "Pas très bien. Je savais qu'il avait ses propres objectifs, des projets qu'il voulait mener à bien." },
  { speaker: "Eleni", text: "Il était déterminé. Je trouvais ça courageux, même si je lui aurais conseillé de prendre son temps.", etat: "pensive" },
  { speaker: "Max", text: "Vous ne lui en voulez pas de vous avoir accusée ?" },
  { speaker: "Eleni", text: "Non. Il a tout perdu en si peu de temps. Quand je pense à lui, j'ai surtout de la peine. Je comprends qu'il cherche quelqu'un à qui en vouloir." },
  { speaker: "Max", text: "C'est assez généreux, après plusieurs mois à entendre votre nom traîner dans cette histoire." },
  { speaker: "Eleni", text: "Lui en vouloir ne me rendrait rien. À sa place, je voudrais aussi savoir ce qui s'est passé." },

  { speaker: "Max", text: "Vous n'avez pourtant rien répondu à ses accusations. Voilà plusieurs mois que personne n'a entendu parler de vous." },
  { speaker: "Max", text: "Cela a dû donner un coup à votre réputation." },
  { speaker: "Eleni", text: "Sophia m'a conseillé de ne pas le faire. Une réponse aurait donné encore plus d'importance à cette histoire." },
  { speaker: "Max", text: "Le silence vous arrange aussi, un peu. On ne peut pas vous reprendre sur ce que vous ne dites pas." },
  { speaker: "Eleni", text: "...", etat: "pensive" },
  { speaker: "Eleni", text: "Ce n'est pas faux. Mais Gabriel venait déjà de perdre assez de choses, et je n'avais pas envie d'en rajouter." },
  { speaker: "Eleni", text: "Ça m'arrangeait, je ne vais pas le nier. Seulement, cette fois, me taire ne faisait de mal à personne." },
  { speaker: "Narrateur", text: "Max fait tourner son carnet entre ses doigts, sans la quitter des yeux." },
  { speaker: "Max", text: "On raconte pourtant que vous avez bougé, juste avant son arrestation. Que vous tentiez de faire quelque chose." },
  { speaker: "Eleni", text: "C'est vrai. Je connaissais des gens des deux côtés, alors j'ai essayé de leur parler." },
  { speaker: "Max", text: "Qui ça ?" },
  { speaker: "Eleni", text: "Des étudiants, principalement. La science et l'art, beaucoup de ceux là viennent au jardin." },
  { speaker: "Max", text: "Vos contacts ne sont pas ceux des Tremere ?" },
  { speaker: "Eleni", text: "Pas entièrement non ! J'ai souvent besoin de travailler avec eux pour des projets personels également." },
  { speaker: "Max", text: "Et vous leur avez demandé de surveiller l'affaire ?" },
  { speaker: "Eleni", text: "J'étais comme vous, je cherchais à comprendre ce qui se passait." },
  { speaker: "Max", text: "Qu'est-ce que vous avez fait, concrètement ?" },
  { speaker: "Eleni", text: "J'ai surtout fait passer des messages. Demandé à certains de patienter, de ne pas prendre chaque remarque pour une provocation." },
  { speaker: "Eleni", text: "Je voulais éviter que les désaccords entre Brujah et Tremere retombent sur Gabriel ou sur moi. Ça n'a pas suffi." },
  { speaker: "Max", text: "Ou vous étiez au bon endroit, au bon moment. C'est peut-être ça qui le ronge." },
  { speaker: "Eleni", text: "Je ne peux pas l'empêcher de le lire ainsi. Je sais seulement ce que, moi, j'ai essayé de faire." },

  { speaker: "Max", text: "Il y avait donc bien des tensions à EGE." },
  { speaker: "Eleni", text: "Oui. La Fondation y a eu des intérêts pendant longtemps. Nous avons réduit notre présence après 2008, mais ça ne veut pas dire que nous ne connaissons plus personne là-bas." },
  { speaker: "Max", text: "Donc vous gardez un œil, sans jamais être responsables de rien." },
  { speaker: "Eleni", text: "C'est surtout la vérité. EGE reste une institution importante, et nous y avons encore des relations, des raisons de suivre ce qui s'y passe." },
  { speaker: "Max", text: "À propos de la Fondation, justement. Elle est arrivée à İzmir en 1919, si je ne me trompe pas." },
  { speaker: "Eleni", text: "C'est exact." },
  { speaker: "Max", text: "Et plusieurs rumeurs veulent qu'à l'époque, les Tremere y aient monté une chantry. Perdue, depuis, dans le grand incendie." },
  { speaker: "Eleni", text: "Ça ne m'étonne pas que cette histoire-là vous intéresse, Max." },
  { speaker: "Max", text: "On la situe sous l'université actuelle. Ça, vous le saviez ?" },
  { speaker: "Eleni", text: "EGE a un passé compliqué. Le terrain, les bâtiments, tout a changé dix fois. Qu'est-ce qui vous fait croire qu'elle était là ?" },
  { speaker: "Max", text: "Des bouts de documents, des mentions qui se recoupent. Rien de net. Juste assez pour que l'endroit m'intrigue." },
  { speaker: "Eleni", text: "Et vous avez trouvé ça dans les archives de l'université ?" },
  { speaker: "Max", text: "Pas vraiment. Disons que j'ai cherché ailleurs." },
  { speaker: "Eleni", text: "Je vois. Vous avez vos petites sources." },
  { speaker: "Max", text: "J'en ai quelques-unes. Et elles me disent que les Serpents aussi rôdent autour d'EGE. Drôle de hasard, non ?" },
  { speaker: "Eleni", text: "Les Setites ?" },
  { speaker: "Eleni", text: "Si c'en est un, de hasard, il est joli. Mais je ne connais pas leurs intentions. Vous croyez qu'ils ont trouvé la même chose que vous ?" },
  { speaker: "Max", text: "Peut-être. Et si quelque chose avait survécu à l'incendie ?" },
  { speaker: "Eleni", text: "Après tout ce temps, ce serait remarquable, après tout un incendie ne fait pas toujours table rase.", etat: "pensive" },
  { speaker: "Max", text: "Vous avez l'air de trouver l'idée plutôt séduisante." },
  { speaker: "Eleni", text: "Je suis Tremere, Max. Vous me parlez de travaux oubliés sous une université. Difficile de prétendre que ça me laisse froide." },
  { speaker: "Max", text: "Je vais finir par croire que vous voulez venir creuser avec moi." },
  { speaker: "Eleni", text: "Je n'ai pas dit ça. Mais j'aimerais bien voir ce que vous allez déterrer." },
  { speaker: "Narrateur", text: "Max la fixe un instant, un demi-sourire aux lèvres, puis tourne la page de son carnet." },

  
  { speaker: "Max", text: "Et en dehors de l'université ? On vous voit souvent au Jardin, depuis quelques temps." },
  { speaker: "Eleni", text: "C'est là que je passe le plus clair de mon temps. Et de loin l'endroit que je préfère au monde." },
  { speaker: "Max", text: "Le Jardin a pourtant connu des jours meilleurs." },
  { speaker: "Eleni", text: "Oh, c'est certain. L'incendie remonte à près de quatre-vingt-dix ans, et il a laissé des traces partout. Des arbres brûlés jusqu'au cœur, des parcelles où la terre ne tient plus.", etat: "pensive" },
  { speaker: "Max", text: "Et c'est à vous de remettre tout ça en état ?" },
  { speaker: "Eleni", text: "J'y contribue. Je m'occupe des arbres, des sols, de tout ce qui peut encore être sauvé. C'est un travail lent, mais quand une parcelle reprend vie sous mes mains, j'en oublie tout le reste." },
  { speaker: "Max", text: "Vous avez donc trouvé votre place auprès des Soteristes." },
  { speaker: "Eleni", text: "Ils m'ont fait confiance, et j'en suis très heureuse. J'ai même pu aider à préserver certaines de leurs collections de plantes." },
  { speaker: "Max", text: "La confiance des Toréadors, l'accès au Jardin... Vous récoltez beaucoup, pour quelqu'un qui dit ne faire que jardiner." },
  { speaker: "Eleni", text: "Je passe mes nuits là-bas. J'estime avoir donné de moi en échange de cette confiance." },
  { speaker: "Max", text: "Qu'est-ce qui vous plaît tant dans cet endroit ?" },
  { speaker: "Eleni", text: "Qu'on n'en ait jamais fini. Il y a toujours quelque chose à comprendre, à réparer, à faire pousser. Et ce qu'on plante ce soir sera peut-être encore là dans cinquante ans." },
  { speaker: "Max", text: "C'est un travail noble, et je dois avouer avoir entendu quelques-de mes collègues parler de vous." },
  { speaker: "Eleni", text: "Est-ce eux de eux que vous tirez autant de rumeur sur moi ?" },
  { speaker: "Narrateur", text: "Max rends un sourire complice a Eleni, tapotant son crayon sur son cahier." },
  { speaker: "Max", text: "Tous le monde peut avoir une conscience de clan." },

  { speaker: "Max", text: "Et votre magie, dans tout ça ?" },
  { speaker: "Narrateur", text: "Eleni à un petit rire surpris, et replace une mèche derrière son oreille." },
  { speaker: "Eleni", text: "Elle aide, mais elle ne remplace pas le travail. On ne fait pas repousser un arbre centenaire d'un geste, je pourrais tout reconstruire mais ce ne serait pas la même chose." },
  { speaker: "Eleni", text: "Néanmoins, si je ne l'utilise pas pour reconstruire, je vous assure que le jardin est en train d'innover." },
  { speaker: "Eleni", text: "L'on fait beaucoup de choses avec la voie Verte." },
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
  { speaker: "Max", text: "Une simple déformation professionnelle." },
  { speaker: "Max", text: "Néanmoins, je pense commencer à vous comprendre." },
  { speaker: "Narrateur", text: "Eleni hausse un sourcil, et se penche vers Max, comme pour lire son cahier." },
  { speaker: "Narrateur", text: "La Toreador se recule avec un sourire malicieux, rapprochant son cahier de sa poitrine." },
  
  { speaker: "Max", text: "Vous faites aussi ce genre de choses pour d'autres Clans ?" },
  { speaker: "Eleni", text: "Bien sûr, le clan dans son ensemble propose ses services à toute la ville. " },
{ speaker: "Eleni", text: "Meme si moi, je suis le plus utiles aux Toreador. En ce moment, on essaie d'y acclimater des plantes de l'Est. Reste la température et l'humidité à régler, mais ça avance." },
  { speaker: "Max", text: "Des services aux Toréadors, du travail avec les Lasombra... Des amis un peu partout. C'est un joli carnet d'adresses, pour une apprentie." },
  { speaker: "Narrateur", text: "Eleni a un très bref temps d'arrêt." },
  { speaker: "Eleni", text: "Eh bien, vous vous y connaissez." },
  { speaker: "Max", text: "Je me renseigne, ici et ailleurs, c'est à peu près tout ce que je sais faire. Et ailleurs, justement, les apprentis des Fondations se font beaucoup plus discrets. Ça se remarque." },
  { speaker: "Eleni", text: "J'ai eu la chance de rencontrer beaucoup de gens. Maliha passe souvent me voir au Jardin. Nour aussi, de temps en temps." },
  { speaker: "Max", text: "Et Nour, elle vient pour quoi ?" },
  { speaker: "Eleni", text: "Pour être tranquille, surtout. Qu'on ne lui pose pas de questions. C'est une amie : si elle veut le silence, je lui garde une place et je la laisse. C'est tout." },
  { speaker: "Max", text: "Et ça tombe bien, pour les Tremere, qu'elle ait une amie comme vous." },
  { speaker: "Eleni", text: "Peut-être. Mais je ne choisis pas mes amis pour ce qu'ils rapportent. Ma Sire m'a appris à soigner mes relations, c'est vrai. Ça ne les rend pas moins chères à mes yeux.", etat: "pensive" },
  { speaker: "Max", text: "Vous savez ce qui me chiffonne, avec vous ? Tout tombe toujours juste. Les bonnes personnes, les bons endroits, et vous au milieu, parfaitement à l'aise." },
  { speaker: "Narrateur", text: "Eleni rit doucement." },
  { speaker: "Eleni", text: "Sophia m'a préparée à cette conversation, je ne vais pas vous mentir. Elle m'a dit ce que vous risquiez de me demander." },
  { speaker: "Max", text: "Donc vous avez révisé." },
  { speaker: "Eleni", text: "J'ai réfléchi à ce que je voulais vous dire. Ça ne le rend pas moins vrai." },
  { speaker: "Max", text: "Non, bien sûr." },
  { speaker: "Eleni", text: "Vous ne me croirez pas, quoi que je réponde. C'est de bonne guerre." },
  { speaker: "Max", text: "C'est une drôle de façon de faire de la politique." },
  { speaker: "Eleni", text: "Je ne pensais pas parler de politique." },
  { speaker: "Max", text: "Vous voyez ? C'est exactement pour ça que je pose les questions." },
  { speaker: "Max", text: "Gabriel disait la même chose. Qu'il ne faisait pas de politique, lui non plus." },
  { speaker: "Eleni", text: ". . .", etat: "pensive" },
  { speaker: "Eleni", text: "J'Peut-être qu'on se ressemble, sur ce point.", etat: "pensive" },

  { speaker: "Narrateur", text: "Max rouvre son carnet et en parcourt quelques lignes." },
  { speaker: "Max", text: "Pour rester sur Gabriel. Si ce n'était pas vous, qui aurait voulu le faire arrêter ?" },
  { speaker: "Eleni", text: "Je ne sais pas." },
  { speaker: "Max", text: "Vraiment aucune idée ?" },
  { speaker: "Max", text: "Ça m'étonne de vous. Vous auriez pourtant tout intérêt à ce que je regarde ailleurs." },
  { speaker: "Eleni", text: "Peut-être. La Fondation m'a fait la même remarque, que ce serait plus simple pour tous le monde." },
  { speaker: "Eleni", text: "Mais je ne vais pas désigner quelqu'un juste pour vous détourner la ville de moi." },
  { speaker: "Eleni", text: "J'ai entendu plusieurs versions, comme tout le monde. Mais rien d'assez solide pour pointer quelqu'un, et je ne voudrais accuser personne à tort." },
  { speaker: "Max", text: "La cour parle de Setite, pourtant." },
  { speaker: "Max", text: "Vos Serpents, votre vieille chantry, Gabriel... Vous voyez bien que tout me ramène au même endroit." },
  { speaker: "Eleni", text: "Je le vois. Mais ce n'est pas moi qui vous y conduis." },
  { speaker: "Max", text: "Et vous n'avez rien remarqué de particulier, là-bas ?" },
  { speaker: "Eleni", text: "Rien que je puisse vous rapporter avec certitude." },
  { speaker: "Eleni", text: "Je sais qu'il s'est passé des choses, là-bas. Seulement je n'étais pas dans la pièce, et je ne raconte pas ce que je n'ai pas vu." },
  { speaker: "Max", text: "Et vous ne me dites rien de plus ?" },
  { speaker: "Eleni", text: "Aha, je pensais que vous auriez trouvé plus que moi, je dois l'avouer." },
  { speaker: "Max", text: "Vous me prenez de court, j'ai bien trouvé des choses." },
  { speaker: "Max", text: "Cependant, rien que je puisse partager pour l'instant, cela ruinerait la surprise d'une prochaine émission." },
  { speaker: "Narrateur", text: "Eleni hausse un sourcil, un nuage d'inquiétude passant dans ses yeux." },
  { speaker: "Eleni", text: "Nous voila donc dans la meme situation." },
  { speaker: "Max", text: "Il est vrai, et j'ai déjà pris beaucoup de votre temps." },
  { speaker: "Max", text: "Je crois que j'ai de quoi vous laisser tranquille pour ce soir." },
  { speaker: "Eleni", text: "Vous ne me dérangez pas. Et vous devriez passer au Jardin, un de ces jours : Maliha m'a dit que vous lui manquiez." },
  { speaker: "Max", text: "Vous finissez sur une invitation que je ne peux pas vraiment refuser." },
  { speaker: "Narrateur", text: "Eleni sourit." },
  { speaker: "Eleni", text: "Ou alors je le pense vraiment. Les deux sont possibles.", etat: "pensive" },
  { speaker: "Max", text: "C'est bien ce qui m'ennuie, avec vous." },
  { speaker: "Eleni", text: "Les serres valent le détour, même en hiver. Et je pourrais vous montrer le palais d'hiver, avec Kejal." },
  { speaker: "Max", text: "Je vous prendrai au mot." },
  { speaker: "Eleni", text: "J'espère bien !" },
  { speaker: "Narrateur", text: "Eleni passe rapidement devant Max, puis retourne auprès des invités, déjà happée par une conversation sur les fleurs." },
  { speaker: "Narrateur", text: "Max la regarde faire un instant, avant de reprendre." },

  { speaker: "Max", text: "C'est maintenant la fin de notre émission.", etat: "camera" },
  { speaker: "Max", text: "Merci beaucoup de nous avoir écoutés, chers auditeurs et bien-aimé public.", etat: "camera" },
  { speaker: "Max", text: "Nous nous retrouverons d'ici peu. Prenez soin de vous en attendant.", etat: "camera" },
  { speaker: "Max", text: "Je ne vous laisse pas sans rien, cependant, car la prochaine fois, je recevrai sans aucun doute un invité rare et exceptionnel, un certain Giovanni que l'on dit médium.", etat: "camera" },
  { speaker: "Max", text: "Je laisse votre imagination vagabonder quant à l'identité de ce personnage d'ici là.", etat: "camera" },
  { speaker: "Max", text: "Encore merci pour votre présence, et que votre nuit soit belle.", etat: "camera" },
];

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

const TYPE_SPEED = 18; // ms par caractère (plus bas = plus rapide)

let index = 0;
let typing = false;
let rafId = null;

const ETATS_VALIDES = ["neutre", "parle", "pensive", "camera"];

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
    continueEl.classList.add("hidden");
    endScene();
  }
}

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

function startBed() {
  if (!bedMusic) return;
  bedMusic.volume = 0;
  bedMusic.muted = musicMuted;
  bedMusic.play().then(() => fadeAudio(bedMusic, BED_VOL)).catch(() => {});
}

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
