import type { DominoStrings } from "./strings.ts";

/** Domino's words in French: the same names as the English table in `strings.ts`. */
export const FR: DominoStrings = {
  set9: "Double-neuf",
  set12: "Double-douze",
  set15: "Double-quinze",
  lengthFull: "Tous les doubles",
  lengthShort: "Courte",
  doublesOne: "Couvrir un double",
  doublesChain: "Enchaîner",
  mexicanAny: "Tous, en tout temps",
  mexicanOwnFirst: "Après votre propre train",
  you: "Vous",
  computer: "Ordinateur {n}",
  player: "Joueur {n}",
  mexican: "Train mexicain",
  trainYours: "Votre train",
  trainOf: "Train\u00a0: {who}",
  open: "ouvert",
  closed: "fermé",
  tilesLeft: "En main\u00a0: {n}",
  boneyard: "Pioche\u00a0: {n}",
  round: "Manche {n} sur {total}, double central {engine}",
  needs: "Suivant\u00a0: {n}",
  hub: "Centre",
  total: "Total",
  pips: "Points\u00a0: {n}",
  layHere: "Poser ici",
  draw: "Piocher un domino",
  pass: "Passer",
  nextRound: "Manche suivante",
  again: "Rejouer",
  yourTurn: "À vous. Touchez un domino pour le poser.",
  yourTurnCover: "À vous. Couvrez le double.",
  yourTurnDraw: "Aucun domino ne peut être posé. Piochez un domino.",
  yourTurnPass: "Aucun domino ne peut être posé. Passez.",
  yourTurnChoose: "Choisissez un train pour ce domino.",
  thinking: "À jouer\u00a0: {who}.",
  roundOver: "Fin de la manche. {why}",
  outBy: "Main vide\u00a0: {who}.",
  blocked: "Personne ne peut jouer.",
  gameOver: "Partie terminée. Victoire\u00a0: {who}. Points\u00a0: {pips}.",
  laid: "{who}\u00a0: {tile} sur «\u00a0{train}\u00a0».",
  drew: "{who}\u00a0: un domino pioché.",
  passed: "{who}\u00a0: tour passé.",
  dealt: "Manche {n} distribuée\u00a0: le double central est {engine}.",
  cliUsage: `Utilisation : domino <commande> [options]

Les dominos et le Train mexicain : la même donne pour la même graine, sur
toutes les machines.

  domino deal --seed 2026 --players 4      la donne d'une graine : chaque main et le double central
  domino play --seed 2026 --players 4      une partie jouée par des ordinateurs, avec le total des points
  domino play --seed 2026 --moves          ...avec chaque coup, en mots
  domino play --seed 2026 --save           ...et la partie enregistrée, en texte
  domino check "<partie enregistrée>"     relire une partie selon les règles et dire où elle en est
  domino replay "<partie enregistrée>"    chaque coup d'une partie enregistrée, en mots

Options :
      --set <9|12|15>        le jeu, par son plus haut double (12 par défaut)
      --players <2..8>       nombre de joueurs à la table (4 par défaut)
  -s, --seed <n>             un nombre entier (sinon, une graine est tirée et
                             écrite sur la sortie d'erreur)
      --length <full|short>  toutes les manches, ou la moitié (full par défaut)
      --doubles <one|chain>  couvrir chaque double tout de suite, ou enchaîner
                             les doubles (one par défaut)
      --mexican <any|own-first>
                             le train mexicain ouvert à tous, ou seulement
                             après avoir posé sur votre propre train
      --moves                play : écrire chaque coup
      --save                 play : écrire la partie enregistrée à la fin
      --stdin                check, replay : lire la partie sur l'entrée standard
  -j, --json                 écrire en JSON (format 1) pour deal, play et check
      --lang <en|ja|fr>      anglais, japonais ou français (par défaut : celle du système)
  -h, --help                 cette aide
  -v, --version              la version

Codes de sortie : 0 réussite, 1 demande impossible (une partie enregistrée que
les règles refusent), 2 commande incorrecte.
`,
  cliUnknown: "option inconnue {part}",
  cliNeeds: "{part} exige une valeur",
  cliTryHelp: "Essayez `domino --help`.",
  cliLangBad: "--lang attend en, ja ou fr",
  cliNoCommand: "indiquez une commande : deal, play, check ou replay",
  cliCommandBad: "« {part} » n'est pas une commande : deal, play, check ou replay",
  cliSetBad: "--set attend 9, 12 ou 15",
  cliPlayersBad: "--players attend un nombre entier de 2 à 8",
  cliSeedBad: "--seed attend un nombre entier de 0 à 4294967295",
  cliValueBad: "{part} attend l'une de ces valeurs : {choices}",
  cliNoSaved: "aucune partie enregistrée à lire : donnez-la après la commande, ou avec --stdin",
  cliSavedBad: "ce n'est pas une partie que ces règles peuvent rejouer",
  cliFresh: "graine {seed} (ajoutez --seed {seed} pour refaire cette donne)",
  cliDeal: "{set}, {players} joueurs, graine {seed}",
  cliSeat: "{who} : {tiles}",
  cliBoneyard: "Pioche : {n}",
  cliPlayed: "{set}, {players} joueurs, graine {seed}, {rounds} manches; coups joués : {moves}",
  cliWinner: "Gagnant : {who}. Points : {pips}.",
  cliWinners: "Gagnants : {who}. Points de chacun : {pips}.",
  cliSaved: "Partie enregistrée :",
  cliPhasePlaying: "La manche {n} sur {total} est en cours; à jouer : {who}.",
  cliPhaseRoundOver: "La manche {n} sur {total} est terminée; la suivante reste à distribuer.",
  cliPhaseFinished: "La partie est terminée.",
};
