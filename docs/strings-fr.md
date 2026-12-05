# Domino's words, in English and French

Made from `src/strings.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{who}` and the other braces are filled in when shown.
Names that begin `cli` are the command line's; the others are the table's.

| Name | English | French |
| --- | --- | --- |
| `set9` | Double-nine | Double-neuf |
| `set12` | Double-twelve | Double-douze |
| `set15` | Double-fifteen | Double-quinze |
| `lengthFull` | Every double | Tous les doubles |
| `lengthShort` | Short | Courte |
| `doublesOne` | Cover one | Couvrir un double |
| `doublesChain` | Chain | Enchaîner |
| `mexicanAny` | Anyone, any time | Tous, en tout temps |
| `mexicanOwnFirst` | After your own | Après votre propre train |
| `you` | You | Vous |
| `computer` | Computer {n} | Ordinateur {n} |
| `player` | Player {n} | Joueur {n} |
| `mexican` | Mexican Train | Train mexicain |
| `trainYours` | Your train | Votre train |
| `trainOf` | {who}'s train | Train : {who} |
| `open` | open | ouvert |
| `closed` | closed | fermé |
| `tilesLeft` | {n} left | En main : {n} |
| `boneyard` | Boneyard: {n} | Pioche : {n} |
| `round` | Round {n} of {total}, hub double {engine} | Manche {n} sur {total}, double central {engine} |
| `needs` | Next: {n} | Suivant : {n} |
| `hub` | Hub | Centre |
| `total` | Total | Total |
| `pips` | {n} pips | Points : {n} |
| `layHere` | Lay here | Poser ici |
| `draw` | Draw a tile | Piocher un domino |
| `pass` | Pass | Passer |
| `nextRound` | Next round | Manche suivante |
| `again` | Play again | Rejouer |
| `yourTurn` | Your turn. Tap a tile to lay it. | À vous. Touchez un domino pour le poser. |
| `yourTurnCover` | Your turn. Cover the double. | À vous. Couvrez le double. |
| `yourTurnDraw` | Nothing fits. Draw a tile. | Aucun domino ne peut être posé. Piochez un domino. |
| `yourTurnPass` | Nothing fits. Pass. | Aucun domino ne peut être posé. Passez. |
| `yourTurnChoose` | Choose a train for the tile. | Choisissez un train pour ce domino. |
| `thinking` | {who} to play. | À jouer : {who}. |
| `roundOver` | Round over. {why} | Fin de la manche. {why} |
| `outBy` | {who} played out. | Main vide : {who}. |
| `blocked` | Nobody can play. | Personne ne peut jouer. |
| `gameOver` | Game over. {who} won with {pips} pips. | Partie terminée. Victoire : {who}. Points : {pips}. |
| `laid` | {who} laid {tile} on {train}. | {who} : {tile} sur « {train} ». |
| `drew` | {who} drew a tile. | {who} : un domino pioché. |
| `passed` | {who} passed. | {who} : tour passé. |
| `dealt` | Round {n} dealt: the hub double is {engine}. | Manche {n} distribuée : le double central est {engine}. |
| `cliUnknown` | unknown option {part} | option inconnue {part} |
| `cliNeeds` | {part} needs a value | {part} exige une valeur |
| `cliTryHelp` | Try `domino --help`. | Essayez `domino --help`. |
| `cliLangBad` | --lang takes en, ja or fr | --lang attend en, ja ou fr |
| `cliNoCommand` | say what to do: deal, play, check or replay | indiquez une commande : deal, play, check ou replay |
| `cliCommandBad` | “{part}” is not a command: deal, play, check or replay | « {part} » n'est pas une commande : deal, play, check ou replay |
| `cliSetBad` | --set takes 9, 12 or 15 | --set attend 9, 12 ou 15 |
| `cliPlayersBad` | --players takes a whole number from 2 to 8 | --players attend un nombre entier de 2 à 8 |
| `cliSeedBad` | --seed takes a whole number from 0 to 4294967295 | --seed attend un nombre entier de 0 à 4294967295 |
| `cliValueBad` | {part} takes one of: {choices} | {part} attend l'une de ces valeurs : {choices} |
| `cliNoSaved` | there is no saved game to read: give it after the command, or with --stdin | aucune partie enregistrée à lire : donnez-la après la commande, ou avec --stdin |
| `cliSavedBad` | that is not a game these rules can play out again | ce n'est pas une partie que ces règles peuvent rejouer |
| `cliFresh` | seed {seed} (pass --seed {seed} to repeat this) | graine {seed} (ajoutez --seed {seed} pour refaire cette donne) |
| `cliDeal` | {set}, {players} players, seed {seed} | {set}, {players} joueurs, graine {seed} |
| `cliSeat` | {who}: {tiles} | {who} : {tiles} |
| `cliBoneyard` | Boneyard: {n} tiles | Pioche : {n} |
| `cliPlayed` | {set}, {players} players, seed {seed}, {rounds} rounds; moves made: {moves} | {set}, {players} joueurs, graine {seed}, {rounds} manches; coups joués : {moves} |
| `cliWinner` | Winner: {who} with {pips} pips. | Gagnant : {who}. Points : {pips}. |
| `cliWinners` | Winners: {who}, each with {pips} pips. | Gagnants : {who}. Points de chacun : {pips}. |
| `cliSaved` | Saved game: | Partie enregistrée : |
| `cliPhasePlaying` | Round {n} of {total} is being played; {who} is to play. | La manche {n} sur {total} est en cours; à jouer : {who}. |
| `cliPhaseRoundOver` | Round {n} of {total} is over; the next is to be dealt. | La manche {n} sur {total} est terminée; la suivante reste à distribuer. |
| `cliPhaseFinished` | The game is over. | La partie est terminée. |

## The command line's help

`cliUsage`, in English:

```
Usage: domino <command> [options]

Dominoes and Mexican Train: the same deal for the same seed, on every machine.

  domino deal --seed 2026 --players 4      the deal a seed makes: every hand, and the hub double
  domino play --seed 2026 --players 4      a game played out by computers, with its scores
  domino play --seed 2026 --moves          ...and every move, in words
  domino play --seed 2026 --save           ...and the saved game, as text
  domino check "<saved game>"              read a saved game back through the rules, and say where it stands
  domino replay "<saved game>"             every move of a saved game, in words

Options:
      --set <9|12|15>        the set, by its highest double (12 unless said)
      --players <2..8>       how many sit at the table (4 unless said)
  -s, --seed <n>             a whole number (one is drawn, and named on standard error, unless given)
      --length <full|short>  every round, or half of them (full unless said)
      --doubles <one|chain>  cover each double at once, or chain doubles (one unless said)
      --mexican <any|own-first>
                             the Mexican Train open to all, or only once you have laid on your own
      --moves                play: print every move
      --save                 play: print the saved game on the last line
      --stdin                check, replay: read the saved game from standard input
  -j, --json                 print JSON (format 1) for deal, play and check
      --lang <en|ja|fr>      English, Japanese or French (default: your system's)
  -h, --help                 this help
  -v, --version              the version

Exit codes: 0 done, 1 what was asked for could not be done (a saved game the
rules refuse), 2 the command was wrong.
```

and in French:

```
Utilisation : domino <commande> [options]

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
```
