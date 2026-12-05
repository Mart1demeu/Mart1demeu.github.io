> **Exercice personnel, octobre 2026.** Un modèle simplifié de dynamique de la dette publique égyptienne, construit pour comprendre ce qui pourrait faire dérailler la trajectoire du FMI. Ce n'est pas la DSA du FMI : plusieurs paramètres sont des approximations calibrées par l'auteur (voir « Limites »).

## L'essentiel

- **Dans le scénario de base du FMI, la dette baisse de 85,6 % à 70,8 % du PIB entre FY2025/26 et FY2030/31.** Le moteur de cette baisse est un excédent primaire de 5 % du PIB par an, combiné à une forte croissance nominale.
- **Un choc mer Rouge avec engagement militaire inverse la trajectoire pendant deux ans.** La dette monte à 89,0 % en FY2027/28, puis finit 9,6 points au-dessus de la base en FY2030/31. Sur ces deux premières années, l'excédent primaire prévu ne suffit plus à stabiliser la dette.
- **Un soutien financier du Golfe de 15 Md$ absorbe environ les deux tiers de l'écart.** C'est une hypothèse illustrative : aucun paquet n'avait été annoncé au 19 octobre 2026.
- **Les besoins de financement bruts restent le vrai point faible.** Ils représentent entre 37 % et 43 % du PIB en FY2026/27 selon le scénario, soit plus du double du repère de 15 % de l'ancien cadre du FMI.

![Dette publique de l'Égypte en % du PIB, quatre scénarios](posts/media/dsa-egypte-quatre-scenarios-2026/trajectoires-dette.svg)

## La méthode

Le modèle suit l'équation standard d'accumulation de la dette, en pourcentage du PIB :

```
d(t) = d(t−1) × (1 + i + α·ε) / (1 + g) − solde primaire + ajustement stock-flux
```

Dans cette équation :
- *i* est le taux d'intérêt effectif nominal ;
- *α* est la part de la dette libellée en devises (28 %) ;
- *ε* est la dépréciation de la livre face au dollar ;
- *g* est la croissance nominale du PIB.

Les besoins de financement bruts (BFB) se calculent ainsi : intérêts + amortissements − solde primaire.

Le scénario de base est calé pour reproduire la trajectoire publiée par le FMI lors de la 7e revue du programme (rapport pays 26/224, juillet 2026). Un résiduel stock-flux absorbe ce que le modèle ne capte pas. Les trois autres scénarios sont saisis comme des écarts par rapport à cette base.

## Les quatre scénarios

| Scénario | Hypothèses principales | Dette FY26/27 | Dette FY30/31 | BFB FY26/27 |
| --- | --- | --- | --- | --- |
| Base FMI | Trajectoire de la 7e revue | 82,8 % | 70,8 % | 37,0 % |
| Défavorable FMI | Pétrole à 103 $, Suez figé, tourisme −5 %, spreads +150 pb | 84,1 % | 73,4 % | 39,3 % |
| Mer Rouge + engagement militaire | Pic à 89,0 % en FY27/28. Croissance −2 pts, livre −20 %, taux +300 pb, solde primaire −1,5 pt | 88,1 % | 80,4 % | 43,2 % |
| Choc + soutien saoudien | Choc atténué, 15 Md$ affectés au désendettement | 83,4 % | 74,1 % | 40,6 % |

## Ce qui fait bouger la dette

Décomposition de la variation de la dette en FY2026/27, en points de PIB :

| Effet | Base FMI | Mer Rouge + engagement militaire |
| --- | --- | --- |
| Taux d'intérêt | +11,8 | +13,5 |
| Croissance nominale | −14,3 | −16,5 |
| Change (dette en devises) | +1,2 | +5,0 |
| Solde primaire | −5,0 | −3,5 |
| Ajustement stock-flux | +3,5 | +4,0 |
| **Variation totale** | **−2,8** | **+2,5** |

L'inflation aide la dette égyptienne : une croissance nominale de 20 à 24 % érode le stock plus vite que les intérêts ne l'alourdissent. Le choc agit surtout par deux canaux. Le premier est le change : une dépréciation de 26 % sur une dette libellée à 28 % en devises coûte environ 5 points de PIB. Le second est la baisse de l'excédent primaire. Le surcroît d'inflation compense en partie, ce qui explique que la dette ne s'envole pas davantage.

En FY2026/27, il faudrait un excédent primaire d'environ 6,0 % du PIB pour stabiliser la dette dans le scénario de choc. Le scénario n'en prévoit que 3,5 %.

## Ce que j'en retiens

1. **Le stock de dette n'est pas le problème de court terme.** Le problème, c'est le refinancement. Avec des BFB autour de 40 % du PIB, une fuite des non-résidents comme celle de mars 2026 se transmet immédiatement aux taux et au change.
2. **Le soutien du Golfe agit par deux canaux de poids comparable.** Le premier est le désendettement direct, qui représente environ 2,7 points de PIB. Le second est une dépréciation moindre, qui retire environ 1,9 point d'effet de change la première année.
3. **Tous les scénarios restent au-dessus des repères de 70 % de dette et de 15 % de BFB.** Ces repères viennent de l'ancien cadre du FMI pour les pays émergents. Le cadre actuel, le SRDSF, n'utilise plus de seuils fixes.

## Limites

- Ce n'est pas la DSA du FMI (SRDSF) : il n'y a ni fan chart, ni module probabiliste de besoins de financement, et toutes les devises étrangères sont agrégées en une seule.
- Le taux d'intérêt effectif, le déflateur, la part en devises, le PIB en dollars et les amortissements sont des approximations calibrées par l'auteur, pas des chiffres publiés.
- Le résiduel stock-flux de la base (environ 3,5 points en FY26/27, puis environ 1 point) absorbe tout ce que le modèle ne capte pas : autorités économiques, garanties, arriérés de l'EGPC, effets de valorisation.
- Le texte du rapport FMI cite une dette de 91,1 % du PIB pour FY2025/26, alors que son tableau indique 85,6 %. Cet écart vient probablement d'une différence de couverture. Le modèle part de 85,6 %.
- Les scénarios 3 et 4 reposent sur mes propres hypothèses, construites sur le contexte d'octobre 2026. Ce ne sont pas des prévisions.

## Sources

- FMI, *Egypt — Seventh Review under the Extended Fund Facility*, Country Report No. 26/224 (juillet 2026) : Text Table 2, Encadré 1, §4.
- FMI, *Arab Republic of Egypt — 2025 Article IV Consultation*, Country Report No. 25/186 : Table 1 (dette publique et dette externe), Table 3a (intérêts).
- Presse des 17 au 19 octobre 2026 (AFP, Mada Masr, The National, Fortune) pour le contexte.
