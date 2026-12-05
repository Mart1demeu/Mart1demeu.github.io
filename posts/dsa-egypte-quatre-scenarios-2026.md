> **Note de recherche personnelle — données arrêtées au 5 décembre 2026.** Cette note remplace la version du 19 octobre 2026. Elle s'appuie sur un modèle simplifié de dynamique de la dette, calé sur la trajectoire publiée par le FMI. Ce n'est pas la DSA du FMI. Plusieurs paramètres sont des approximations de l'auteur ; la section « Limites » les détaille.

## L'essentiel

- **La sortie du programme FMI se fait sans successeur annoncé.** Les deux facilités expirent le 15 décembre 2026. Le gouvernement affirme ne pas avoir besoin d'un nouveau programme. L'ancrage extérieur des cinq dernières années disparaît donc au moment où le risque régional est au plus haut.
- **Recalé sur les données observées, le modèle ne voit plus la dette baisser cette année.** Elle se stabilise à 85,7 % du PIB en FY2026/27, contre 82,8 % dans la base du FMI. Elle descend ensuite à 74,3 % en FY2030/31, soit 3,5 points au-dessus de la base. Cette trajectoire est proche du scénario défavorable du FMI. Elle reste loin du scénario de choc militaire, qui atteignait 80,4 %.
- **Le premier facteur de l'écart est la désinflation, avant le change.** L'inflation reflue plus vite que prévu, ce qui érode moins le stock de dette : l'effet est d'environ +1,5 point de PIB en FY2026/27. La dépréciation de la livre ajoute environ +0,8 point. La hausse des taux et le coût du déploiement militaire ajoutent chacun environ +0,3 à +0,4 point.
- **Le risque principal reste le refinancement, pas le stock.** Les besoins de financement bruts atteignent environ 38 % du PIB en FY2026/27. Le Trésor emprunte à un an autour de 26 %. Les non-résidents ont vendu environ 2 Md$ de titres en une semaine fin octobre.
- **Le point de bascule est budgétaire.** Si l'excédent primaire retombe à 4 % du PIB une fois la tutelle du FMI levée, et si la livre glisse vers 58 pour un dollar, la dette finit à 80,8 % en FY2030/31. C'est le niveau du scénario de choc militaire, sans qu'aucune guerre supplémentaire soit nécessaire.

![Dette publique de l'Égypte en % du PIB : quatre scénarios d'octobre et trajectoire recalée au 5 décembre 2026](posts/media/dsa-egypte-quatre-scenarios-2026/trajectoires-dette.svg)

## Ce qui a changé depuis octobre

La version d'octobre testait quatre scénarios. Sept semaines plus tard, la réalité ne correspond à aucun des quatre. Elle les recoupe en partie.

| Variable | Hypothèse d'octobre | Observé au 5 décembre | Lecture |
| --- | --- | --- | --- |
| Engagement militaire | Scénario 3 : engagement aux côtés de Riyad | Parlement favorable en octobre ; présence militaire confirmée le 10 novembre, mission « défensive » | Réalisé, mais sous forme défensive |
| Livre (EGP pour 1 $) | Base : +6 % sur l'exercice ; choc militaire : +26 % | 49,13 au 30 juin, plus bas historique à 56,39 fin octobre, 53,92 le 4 décembre | +9,7 % depuis juillet : entre la base et le scénario défavorable |
| Taux directeur | Choc : +300 pb sur les émissions | +100 pb le 29 octobre (dépôt à 20 %, prêt à 21 %) | Resserrement préventif, plus modéré que le choc |
| Inflation urbaine | FMI : environ 16,7 % en moyenne au S2 2026 | 12,7 % en octobre (13,9 % en septembre) | Plus basse que prévu |
| Canal de Suez | Défavorable FMI : recettes figées | 724 M$ en octobre (+94 % sur un an), 780 M$ en novembre (+105 %) | Contredit le scénario défavorable |
| Soutien du Golfe | Scénario 4 : 15 Md$ affectés au désendettement | Aucun paquet annoncé ; prolongation du dépôt saoudien de 5,3 Md$ rapportée par une seule source | Le scénario 4 ne s'est pas matérialisé |
| Pétrole (Brent) | Défavorable FMI : 103 $ | Environ 90–96 $ fin novembre, −19 % sur le mois | Moins pénalisant que prévu |
| Réserves de change | — | 57,5 Md$ fin octobre, un record | Coussin de liquidité solide |

Deux points méritent d'être soulignés.

**Le soutien du Golfe a pris la forme d'un roulement, pas d'un apport.** Prolonger un dépôt évite un pic de remboursement en devises. Cela ne réduit pas le stock de dette. Le canal de désendettement direct du scénario 4, d'environ 2,7 points de PIB, ne joue donc pas.

**La hausse de taux du 29 octobre visait d'abord les capitaux étrangers.** La banque centrale l'a qualifiée de « préventive », pour contenir l'inflation importée. Elle est intervenue au moment où la livre passait 56 et où les non-résidents vendaient massivement des bons du Trésor. L'inflation, elle, baissait. C'est le canal de transmission que la version d'octobre identifiait : le refinancement domestique dépend de la confiance des investisseurs étrangers.

## Le modèle recalé

### Méthode

Le modèle suit l'équation standard d'accumulation de la dette, en pourcentage du PIB :

```
d(t) = d(t−1) × (1 + i + α·ε) / (1 + g) − solde primaire + ajustement stock-flux
```

Dans cette équation :
- *i* est le taux d'intérêt effectif nominal ;
- *α* est la part de la dette libellée en devises (28 %) ;
- *ε* est la dépréciation de la livre face au dollar ;
- *g* est la croissance nominale du PIB.

Les besoins de financement bruts (BFB) se calculent ainsi : intérêts + amortissements − solde primaire. Le scénario de base reproduit la trajectoire de la 7e revue du FMI (rapport pays 26/224, juillet 2026). Les autres scénarios sont saisis comme des écarts par rapport à cette base.

### Ce qui change dans les paramètres

Le recalage ne modifie que les paramètres pour lesquels une donnée observée existe. Les années suivantes restent celles de la base, sauf mention contraire.

| Paramètre (FY2026/27) | Base FMI | Recalé | Justification |
| --- | --- | --- | --- |
| Dépréciation (hausse du cours EGP pour 1 $) | 6,0 % | 9,7 % | 49,13 au 30 juin, 53,92 le 4 décembre ; cours supposé stable jusqu'en juin 2027 |
| Déflateur du PIB | 15,0 % | 13,0 % | Inflation de 12,7 % en octobre, contre environ 16,7 % attendus par le FMI |
| Taux d'intérêt effectif | 16,5 % | 17,0 % | Hausse de 100 pb, transmise par le refinancement ; +0,3 point en FY27/28 |
| Solde primaire | 5,0 % | 4,7 % | Hypothèse : coût du déploiement, en partie compensé par Suez ; 4,8 % en FY27/28 |
| Amortissements | 30,2 % | 30,7 % | Hypothèse : maturités raccourcies après les sorties d'octobre |
| Croissance réelle | 4,4 % | 4,4 % | Pas de signal de ralentissement ; la croissance a atteint 5,1 % en FY2025/26 |
| Ajustement stock-flux | 3,5 % | 3,5 % | Un roulement de dépôt n'a pas d'effet sur le stock |

### Résultats

| Scénario | FY26/27 | FY27/28 | FY30/31 | BFB FY26/27 |
| --- | --- | --- | --- | --- |
| Base FMI | 82,8 % | 80,9 % | 70,8 % | 37,0 % |
| Défavorable FMI | 84,1 % | 83,1 % | 73,4 % | 39,3 % |
| Mer Rouge + engagement militaire | 88,1 % | 89,0 % | 80,4 % | 43,2 % |
| Choc + soutien saoudien (15 Md$) | 83,4 % | 83,4 % | 74,1 % | 40,6 % |
| **Recalé au 5 décembre** | **85,7 %** | **84,3 %** | **74,3 %** | **38,4 %** |

Pour FY2026/27, la dette recalée se situe 2,9 points au-dessus de la base. Le tableau suivant isole la contribution de chaque paramètre, en faisant varier un seul paramètre à la fois.

| Facteur | Effet sur la dette FY26/27 (pts de PIB) | Effet en FY30/31 |
| --- | --- | --- |
| Inflation plus basse (déflateur −2 pts) | +1,5 | +1,6 |
| Dépréciation plus forte (+3,7 pts) | +0,8 | +0,8 |
| Taux plus élevés | +0,4 | +0,6 |
| Excédent primaire plus faible | +0,3 | +0,5 |
| **Total** | **+2,9** | **+3,5** |

Les effets pris un par un ne s'additionnent pas exactement au total, à cause des interactions entre paramètres et des arrondis.

Ce résultat va à l'encontre de l'intuition. Pour un pays endetté en monnaie locale, une désinflation rapide est une bonne nouvelle pour la stabilité, mais une mauvaise nouvelle pour le ratio dette/PIB : le PIB nominal croît moins vite, et la dette est moins érodée. Le modèle ne capte pas l'effet inverse, qui viendra plus tard : une inflation plus basse finit par faire baisser les taux auxquels l'État se refinance.

En FY2026/27, l'excédent primaire qui stabiliserait la dette est d'environ 4,8 % du PIB. L'excédent recalé est de 4,7 %. La dette fait donc du sur-place cette année : elle ne baisse plus, mais elle ne s'emballe pas.

## Sensibilités : ce qui ferait basculer la trajectoire

| Variante (à partir du scénario recalé) | FY26/27 | FY30/31 |
| --- | --- | --- |
| Recalé au 5 décembre | 85,7 % | 74,3 % |
| Livre à 58 pour 1 $ en juin 2027 (+18 % sur l'exercice) | 87,4 % | 76,0 % |
| Excédent primaire ramené à 4 % à partir de FY27/28 | 85,7 % | 78,3 % |
| Les deux, plus +50 pb de taux supplémentaires | 87,8 % | 80,8 % |

Le change pèse sur le niveau à court terme. La discipline budgétaire pèse sur la trajectoire à moyen terme. Un point d'excédent primaire en moins pendant quatre ans coûte 4 points de dette à l'horizon 2030/31. C'est davantage qu'une dépréciation supplémentaire d'environ 8 %, qui en coûte 1,7.

C'est le vrai test de l'après-programme. L'objectif de 5 % du PIB a été tenu sous la conditionnalité du FMI. Rien ne garantit qu'il le sera sans elle.

## Refinancement : le risque de court terme

Le stock de dette évolue lentement. Les besoins de financement, eux, se renouvellent chaque année. Trois indicateurs résument la situation.

1. **Des besoins de financement autour de 38 % du PIB.** Le gouvernement vise une baisse de 5 points en FY2026/27, grâce à l'allongement des maturités, à des opérations de gestion de passif et aux produits de cessions d'actifs. Le modèle recalé n'intègre qu'une partie de cette baisse.
2. **Un coût de marché élevé.** Le 29 octobre, le bon du Trésor à un an s'est placé à 26,08 % et le six mois à 25,46 %. Rapporté à l'inflation d'octobre, le taux réel dépasse 13 points.
3. **Une base d'investisseurs volatile.** Pendant la semaine du 18 au 22 octobre, les étrangers ont vendu pour environ 115 Md EGP de titres d'État, soit environ 2 Md$. L'épisode rappelle la sortie de mars 2026.

En face, les réserves de change nettes atteignent 57,5 Md$ fin octobre, un niveau record. Elles laissent à la banque centrale de quoi absorber un épisode de sorties. Elles ne règlent pas la question du coût de refinancement en monnaie locale.

## Calendrier et signaux à suivre

| Date | Événement | Ce qu'il faut regarder |
| --- | --- | --- |
| Vers le 10 déc. 2026 | Inflation de novembre (CAPMAS) | La dépréciation d'octobre se transmet-elle aux prix ? |
| 11 déc. 2026 (selon la presse) | Conseil d'administration du FMI : revue finale de l'EFF et 3e revue de la RSF | Décaissement d'environ 2,3 Md$ ; total d'environ 9,6 Md$ sur le programme |
| 15 déc. 2026 | Expiration des deux facilités | Annonce d'un instrument de suivi, ou non |
| 17 déc. 2026 | Comité de politique monétaire | Pause ou nouvelle hausse ; une hausse signalerait de nouvelles tensions sur la livre |
| Décembre 2026 | Programme national de transformation économique 2027–2030 | Engagements chiffrés sur le solde primaire et la dette |
| Juin 2027 | Clôture de FY2026/27 | Dette réalisée face aux 82,8 % du FMI et aux 85,7 % recalés |
| Octobre 2027 | Échéance du dépôt saoudien, si la prolongation d'un an se confirme | Roulement, conversion en investissements ou remboursement |

Je n'ai pas de calendrier vérifié des échéances d'euro-obligations en 2027. Il faut le reconstituer à partir d'une base de données obligataire avant de conclure sur le mur de refinancement en devises.

## Lecture à douze mois

Les probabilités ci-dessous sont mes estimations subjectives. Elles n'ont pas de précision statistique. Elles servent à hiérarchiser les risques.

- **Central (environ 50 %) : sortie ordonnée du programme.** La discipline budgétaire est maintenue à un niveau proche de 5 %, éventuellement avec un instrument de suivi du FMI sans financement. La livre évolue entre 53 et 58. Suez se maintient entre 700 et 850 M$ par mois. La dette suit la trajectoire recalée.
- **Favorable (environ 15 %) : désescalade en mer Rouge et dans le Golfe.** Les recettes de Suez reviennent à leur niveau d'avant-crise et les investisseurs étrangers reviennent sur le portage. La trajectoire converge vers la base du FMI.
- **Défavorable (environ 30 %) : reprise des attaques houthies et relâchement budgétaire.** La livre dépasse 60 et la banque centrale remonte ses taux. Les non-résidents sortent de nouveau. La trajectoire rejoint le scénario de choc militaire, autour de 80 % en 2030/31.
- **Extrême (environ 5 %) : crise de liquidité.** Aucun soutien du FMI, un choc dans le détroit d'Ormuz et un refus saoudien de rouler le dépôt en 2027 se cumulent. Un reprofilage de la dette devient alors probable.

**Ce qui me ferait réviser ce jugement :**
- un apport du Golfe en fonds propres ou en conversion de dépôts supérieur à 10 Md$, qui rapprocherait la trajectoire du scénario 4 ;
- une nouvelle hausse des taux le 17 décembre, qui signalerait le basculement vers le scénario défavorable ;
- un budget FY2027/28 dont l'excédent primaire est inférieur à 4,5 % du PIB.

## Limites

- Ce n'est pas la DSA du FMI (SRDSF). Il n'y a ni fan chart, ni module probabiliste de besoins de financement, et toutes les devises sont agrégées en une seule.
- Le taux effectif, le déflateur, la part en devises, le PIB en dollars et les amortissements sont des approximations calibrées par l'auteur.
- Le recalage traduit l'inflation des prix à la consommation en déflateur du PIB, alors que les deux peuvent diverger. Il suppose aussi une livre stable jusqu'en juin 2027. Ce sont les deux hypothèses les plus fragiles de la note.
- Le résiduel stock-flux de la base, d'environ 3,5 points en FY2026/27 puis d'environ 1 point, absorbe tout ce que le modèle ne capte pas : garanties, arriérés de l'EGPC, effets de valorisation.
- Le rapport du FMI cite une dette de 91,1 % du PIB en FY2025/26 dans son texte, contre 85,6 % dans son tableau. L'écart vient probablement d'une différence de couverture. Le modèle part de 85,6 %.
- L'ampleur du déploiement militaire n'est pas connue publiquement. Le ministre des Affaires étrangères n'a donné ni effectifs ni équipements. Les détails rapportés (Rafale, hélicoptères, défense aérienne) viennent de sources militaires anonymes citées par Middle East Eye.
- La prolongation du dépôt saoudien n'est rapportée que par une source, Arab Finance, et n'a pas été confirmée officiellement.

## Sources

**Modèle**
- FMI, *Egypt — Seventh Review under the Extended Fund Facility*, Country Report No. 26/224 (juillet 2026) : Text Table 2, Encadré 1, §4.
- FMI, *Arab Republic of Egypt — 2025 Article IV Consultation*, Country Report No. 25/186 : Table 1, Table 3a.

**Données et faits récents**
- Banque centrale d'Égypte, décision du Comité de politique monétaire du 29 octobre 2026, rapportée par [Enterprise](https://enterpriseam.com/egypt/2026/11/01/cbe-hikes-for-the-first-time-since-march-2024-raising-rates-100-bps-and-moving-its-inflation-target-to-4q-2027/). Ce même article donne les flux de portefeuille de la Bourse égyptienne et les adjudications du 29 octobre.
- Banque centrale d'Égypte, réserves internationales fin octobre 2026 (provisoires), rapportées par [The Rio Times](https://www.riotimesonline.com/egypt-reserves-record-57-5-billion-october-2026/).
- CAPMAS et banque centrale, inflation d'octobre 2026, rapportées par [Enterprise](https://enterpriseam.com/egypt/2026/11/10/egypts-urban-inflation-slowed-to-12-7-in-october-despite-non-food-momentum/).
- Autorité du canal de Suez : recettes d'octobre ([Al-Ahram](https://english.ahram.org.eg/News/583266.aspx)) et de novembre 2026 ([Xinhua](https://english.news.cn/20261203/19c53464a6e44875865104cf6faaca1a/c.html)).
- FMI, accord au niveau des services sur la revue finale (19 novembre 2026), rapporté par [The National](https://www.thenationalnews.com/business/economy/2026/11/19/imf-reaches-final-deal-with-egypt-as-loan-programme-nears-end/). La date du conseil du 11 décembre est donnée par [Arab Finance](https://www.arabfinance.com/en/news/newdetails/imf-board-to-discuss-final-review-of-egypt-program-on-december-11).
- Après-programme et objectif de BFB : [Al-Ahram Weekly, 25 novembre 2026](https://english.ahram.org.eg/News/583261.aspx).
- Déploiement militaire : [The National, 11 novembre 2026](https://thenationalnews.com/news/mena/2026/11/11/egypts-foreign-minister-says-countrys-military-is-helping-saudi-arabia-defend-sensitive-sites) ; [Middle East Eye, 11 novembre 2026](https://www.middleeasteye.net/news/egypt-deployed-forces-saudi-arabia-before-sisi-pledge-military-support), sources anonymes.
- Dépôt saoudien : [The New Arab, 22 septembre 2026](https://www.newarab.com/news/egypt-races-secure-54bn-saudi-deposit-amid-regional-wars) pour les montants ; [Arab Finance](https://arabfinance.com/ar/news/newdetails/%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9-%D8%AA%D9%88%D8%A7%D9%81%D9%82-%D8%B9%D9%84%D9%89-%D8%AA%D9%85%D8%AF%D9%8A%D8%AF-%D9%88%D8%AF%D9%8A%D8%B9%D8%A9), en arabe, pour la prolongation.
- Pétrole : clôture du 30 novembre 2026, rapportée par [The Nation](https://www.nationthailand.com/news/world/40074120).
- Taux de change : cours de marché quotidiens USD/EGP compilés par [Pound Sterling Live](https://www.poundsterlinglive.com/history/USD-EGP-2026).
