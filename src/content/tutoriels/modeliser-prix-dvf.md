---
title: "Prédire le prix d’un appartement avec DVF et scikit-learn"
description: "Construire, évaluer honnêtement et interpréter un premier modèle de prix immobilier sur les Demandes de valeurs foncières : référence simple, régression, gradient boosting, et ce que l’erreur veut dire."
pubDate: 2026-11-06
tags: [scikit-learn, machine-learning, immobilier]
niveau: intermediaire
langage: python
datasets: [dvf]
notebook: notebooks/modeliser-prix-dvf.ipynb
draft: true
---
## Objectif

Dans [Premiers pas avec DVF](/tutoriels/premiers-pas-dvf), on a calculé des prix médians par
commune. Ici, on va plus loin : estimer le prix d’un logement précis à partir de ses
caractéristiques, et surtout **mesurer ce que vaut cette estimation**. Le tutoriel suit la
démarche décrite dans [qu’est-ce que le machine learning](/articles/machine-learning-definition) :
une référence simple, un jeu de test jamais vu, une métrique qui a un sens, et une lecture
critique du résultat.

Il suppose pandas, scikit-learn et matplotlib installés.

## Préparer les données

On reprend le nettoyage du premier tutoriel dans une fonction, en gardant cette fois
appartements et maisons, et on garde les colonnes utiles au modèle.


```python
import numpy as np
import pandas as pd

pd.set_option("display.notebook_repr_html", False)
pd.set_option("display.width", 110)

DEPARTEMENT = "69"
ANNEES = [2023, 2024, 2025]
URL = "https://files.data.gouv.fr/geo-dvf/latest/csv/{annee}/departements/{dep}.csv.gz"


def charger_ventes(departement, annees):
    """Ventes d'un seul logement (appartement ou maison), prix et surface renseignés."""
    dvf = pd.concat(
        [pd.read_csv(URL.format(annee=a, dep=departement), low_memory=False) for a in annees],
        ignore_index=True,
    )
    logements = dvf[dvf["type_local"].isin(["Appartement", "Maison"])]
    par_mutation = logements.groupby("id_mutation").size()
    simples = par_mutation[par_mutation == 1].index
    ventes = logements[
        logements["id_mutation"].isin(simples)
        & (logements["nature_mutation"] == "Vente")
        & logements["surface_reelle_bati"].ge(9)
        & logements["valeur_fonciere"].gt(0)
    ].copy()
    ventes["prix_m2"] = ventes["valeur_fonciere"] / ventes["surface_reelle_bati"]
    bas, haut = ventes["prix_m2"].quantile([0.01, 0.99])
    ventes = ventes[ventes["prix_m2"].between(bas, haut)]
    dates = pd.to_datetime(ventes["date_mutation"])
    ventes["annee"] = dates.dt.year
    ventes["mois"] = dates.dt.month
    return ventes


ventes = charger_ventes(DEPARTEMENT, ANNEES)
colonnes = ["valeur_fonciere", "surface_reelle_bati", "nombre_pieces_principales", "surface_terrain",
            "type_local", "code_commune", "nom_commune", "longitude", "latitude", "annee", "mois"]
ventes = ventes[colonnes].dropna(subset=["longitude", "latitude", "nombre_pieces_principales"])
ventes["surface_terrain"] = ventes["surface_terrain"].fillna(0)
ventes["type_local"].value_counts()
```




    type_local
    Appartement    42912
    Maison         12410
    Name: count, dtype: int64



## Séparer entraînement et test, dans le temps

Un modèle de prix sert à estimer des ventes **futures**. La façon honnête de l’évaluer est donc
de l’entraîner sur le passé et de le tester sur la période suivante : ici, entraînement sur
2023 et 2024, test sur 2025. Un découpage aléatoire donnerait de meilleurs chiffres, mais ils
seraient trompeurs : le modèle aurait vu des ventes de 2025 voisines de celles qu’on lui demande.


```python
train = ventes[ventes["annee"] < 2025]
test = ventes[ventes["annee"] == 2025]
cible = "valeur_fonciere"
print(f"Entraînement : {len(train)} ventes, test : {len(test)} ventes")
```

    Entraînement : 35530 ventes, test : 19792 ventes


## Une métrique qui a un sens

Les prix vont d’environ 50 000 € à plus de deux millions : une erreur de 20 000 € est énorme sur un
studio et négligeable sur une villa. On utilise donc des mesures relatives. La **MdAPE** (erreur
absolue relative médiane) se lit directement : « la moitié des estimations sont à moins de X % du
prix réel ». On garde aussi l’erreur absolue moyenne en euros, parlante pour un acheteur, et le R²,
classique mais moins intuitif.


```python
from sklearn.metrics import mean_absolute_error, r2_score


def evaluer(nom, y_vrai, y_pred):
    erreur_rel = np.abs(y_pred - y_vrai) / y_vrai
    return pd.Series({
        "MdAPE (%)": round(100 * np.median(erreur_rel), 1),
        "Part à moins de 10 % (%)": round(100 * np.mean(erreur_rel < 0.10), 1),
        "MAE (€)": round(mean_absolute_error(y_vrai, y_pred)),
        "R²": round(r2_score(y_vrai, y_pred), 3),
    }, name=nom)
```

## La référence simple

Avant tout apprentissage, une règle de trois : le prix moyen au mètre carré de la commune et du
type de bien (total des prix rapporté au total des surfaces), observé sur la période
d’entraînement, multiplié par la surface. Si le modèle ne
bat pas cela, il ne sert à rien.


```python
ref = train.groupby(["code_commune", "type_local"])["valeur_fonciere"].sum() / \
      train.groupby(["code_commune", "type_local"])["surface_reelle_bati"].sum()
ref_dept = train["valeur_fonciere"].sum() / train["surface_reelle_bati"].sum()

cle = pd.MultiIndex.from_frame(test[["code_commune", "type_local"]])
prix_m2_ref = ref.reindex(cle).fillna(ref_dept).to_numpy()
pred_reference = prix_m2_ref * test["surface_reelle_bati"].to_numpy()

resultats = pd.DataFrame([evaluer("Référence commune × surface", test[cible], pred_reference)])
resultats
```




                                 MdAPE (%)  Part à moins de 10 % (%)  MAE (€)     R²
    Référence commune × surface       17.5                      29.7  59323.0  0.703



## Un premier modèle : régression linéaire régularisée

On modélise le **logarithme** du prix : les effets deviennent multiplicatifs (une commune chère
multiplie le prix, elle ne lui ajoute pas une somme fixe), et les grandes valeurs n’écrasent plus
l’ajustement. La commune est encodée en indicatrices. Les surfaces passent elles aussi au logarithme
(`log1p`, car la surface de terrain vaut souvent zéro), puis toutes les variables numériques sont
standardisées. Le nombre de pièces, les coordonnées et le mois restent sur leur échelle : le
logarithme d’une coordonnée n’a pas de sens, et `log1p` échouerait dans l’ouest de la France, où la
longitude descend sous −1. Tout tient dans un pipeline scikit-learn, pour que la même préparation
s’applique au test sans fuite d’information.


```python
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler, FunctionTransformer

numeriques = ["surface_reelle_bati", "nombre_pieces_principales", "surface_terrain", "longitude", "latitude", "mois"]
categorielles = ["code_commune", "type_local"]

surfaces = ["surface_reelle_bati", "surface_terrain"]
autres = [v for v in numeriques if v not in surfaces]

log_surfaces = make_pipeline(FunctionTransformer(np.log1p), StandardScaler())
preparation = ColumnTransformer([
    ("surfaces", log_surfaces, surfaces),
    ("autres", StandardScaler(), autres),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categorielles),
])

ridge = make_pipeline(preparation, Ridge(alpha=1.0))
ridge.fit(train[numeriques + categorielles], np.log(train[cible]))
pred_ridge = np.exp(ridge.predict(test[numeriques + categorielles]))

resultats.loc["Régression ridge (log prix)"] = evaluer("ridge", test[cible], pred_ridge)
resultats
```




                                 MdAPE (%)  Part à moins de 10 % (%)  MAE (€)     R²
    Référence commune × surface       17.5                      29.7  59323.0  0.703
    Régression ridge (log prix)       17.2                      30.0  57726.0  0.724



## Un modèle plus souple : gradient boosting

Le prix dépend d’interactions que la régression linéaire ne voit pas : la surface compte
différemment à Lyon 6e et à Givors, un grand terrain change tout pour une maison et rien pour un
appartement. Les arbres de décision capturent cela, et le gradient boosting par histogrammes de
scikit-learn est aujourd’hui la méthode de référence sur des données tabulaires.

La commune pose un problème pratique : près de trois cents modalités, trop pour un encodage
catégoriel direct. On la remplace par un **encodage par la cible** : chaque commune devient le
prix moyen (en logarithme) observé sur ses ventes d’entraînement, sous la forme d’une moyenne
lissée vers la moyenne générale pour que les communes à peu de ventes ne reposent pas sur
quelques prix. Pour ne pas tricher, le
`TargetEncoder` de scikit-learn calcule cet encodage en validation croisée interne : une vente
n’est jamais encodée avec sa propre valeur.


```python
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.model_selection import KFold
from sklearn.preprocessing import OrdinalEncoder, TargetEncoder

prep_arbres = ColumnTransformer([
    ("num", "passthrough", numeriques),
    ("commune", TargetEncoder(target_type="continuous", cv=KFold(5, shuffle=True, random_state=0)), ["code_commune"]),
    ("type", OrdinalEncoder(handle_unknown="use_encoded_value", unknown_value=-1), ["type_local"]),
])
hgb = make_pipeline(
    prep_arbres,
    HistGradientBoostingRegressor(
        categorical_features=[len(numeriques) + 1],
        max_iter=600, learning_rate=0.06, max_leaf_nodes=63, min_samples_leaf=20,
        random_state=0,
    ),
)
hgb.fit(train[numeriques + categorielles], np.log(train[cible]))
pred_hgb = np.exp(hgb.predict(test[numeriques + categorielles]))

resultats.loc["Gradient boosting (log prix)"] = evaluer("hgb", test[cible], pred_hgb)
resultats
```




                                  MdAPE (%)  Part à moins de 10 % (%)  MAE (€)     R²
    Référence commune × surface        17.5                      29.7  59323.0  0.703
    Régression ridge (log prix)        17.2                      30.0  57726.0  0.724
    Gradient boosting (log prix)       14.3                      36.2  51436.0  0.753



## Lire le résultat

Trois lectures du tableau :

- **Le modèle bat la référence**, c’est la condition minimale, et le gradient boosting bat
  nettement la régression. Si ce n’était pas le cas, il faudrait revenir aux données, pas changer
  d’algorithme.
- **La moitié des estimations sont à moins de 15 % du prix réel**, l’autre moitié non, et à
  peine plus d’un tiers tombent à moins de 10 %. Un particulier qui s’en servirait pour fixer un
  prix de vente doit le savoir.
- **Ce qui manque au modèle explique l’essentiel de l’erreur restante** : l’étage, l’état du
  bien, la présence d’un ascenseur ou d’un balcon, le diagnostic énergétique. DVF ne les contient
  pas. Un meilleur algorithme sur les mêmes colonnes n’y changera pas grand-chose.

Le graphique suivant compare le prix estimé au prix réel, en échelle logarithmique. Plutôt qu’un
point par vente, il compte les ventes dans des cases hexagonales : plus la case est foncée, plus
elle contient de ventes (couleurs en échelle logarithmique, pour voir aussi les zones peu denses). Les cases de moins de cinq ventes ne sont pas affichées, pour ne montrer
aucune vente isolée (les conditions d’utilisation de DVF interdisent toute réidentification). Les
cases alignées sur la diagonale sont bien estimées ; la bande s’élargit sur les petits prix, où
une cave vendue avec l’appartement ou une vente familiale pèsent lourd en proportion.


```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(6.4, 6.4))
lim = (3e4, 3e6)
# Densité plutôt que nuage : aucune vente individuelle n'apparaît, et les cases
# de moins de cinq ventes (mincnt) ne sont pas dessinées.
cases = ax.hexbin(test[cible], pred_hgb, gridsize=40, xscale="log", yscale="log",
                  extent=(np.log10(lim[0]), np.log10(lim[1]), np.log10(lim[0]), np.log10(lim[1])),
                  mincnt=5, bins="log", cmap="Blues", linewidths=0)
fig.colorbar(cases, ax=ax, shrink=0.8, label="Nombre de ventes par case (échelle log)")
ax.plot(lim, lim, color="#555555", linewidth=1, linestyle="--", label="estimation = prix réel")
ax.set(xscale="log", yscale="log", xlim=lim, ylim=lim,
       xlabel="Prix réel (€)", ylabel="Prix estimé (€)",
       title=f"Ventes 2025, département {DEPARTEMENT} : estimation du gradient boosting")
ax.legend(frameon=False, loc="upper left")
for spine in ("top", "right"):
    ax.spines[spine].set_visible(False)
ax.grid(True, which="major", alpha=0.25)
fig.tight_layout()
```


    
![Carte de densité : prix estimé en fonction du prix réel, ventes 2025 du Rhône, échelle logarithmique ; les cases les plus denses suivent la diagonale et la dispersion augmente sur les petits prix](/tutoriels/modeliser-prix-dvf/modeliser-prix-dvf_14_0.png)
    


## Quelles variables comptent

L’importance par permutation mesure de combien l’erreur augmente quand on mélange une variable
sur le jeu de test. Elle se calcule sur n’importe quel modèle et se lit sans théorie : plus la
valeur est haute, plus le modèle s’appuie sur la variable.


```python
from sklearn.inspection import permutation_importance

echantillon = test.sample(min(3000, len(test)), random_state=0)
imp = permutation_importance(
    hgb, echantillon[numeriques + categorielles], np.log(echantillon[cible]),
    n_repeats=5, random_state=0, scoring="neg_mean_absolute_error",
)
pd.Series(imp.importances_mean, index=numeriques + categorielles).sort_values(ascending=False).round(3)
```




    surface_reelle_bati          0.257
    longitude                    0.066
    latitude                     0.064
    code_commune                 0.051
    surface_terrain              0.045
    nombre_pieces_principales    0.020
    type_local                   0.015
    mois                        -0.000
    dtype: float64



La surface et la localisation (commune, coordonnées) dominent, comme attendu. Le mois de vente
ne pèse presque rien : sur une seule année de test, l’effet saisonnier est noyé dans le reste.

## Ce qu’il faut retenir

- **Toujours une référence simple avant un modèle**, et un jeu de test qui ressemble à l’usage
  réel : ici, l’avenir.
- **Choisir la métrique pour le lecteur**, pas pour le classement : une erreur relative médiane
  se comprend, un R² se discute.
- **Le plafond vient des données, pas de l’algorithme.** La prochaine amélioration viendra de
  variables nouvelles, par exemple le diagnostic de performance énergétique publié en open data
  par l’ADEME, joint par adresse via la Base Adresse Nationale.
- **Un modèle n’est pas une estimation immobilière.** Il ignore l’état du bien, le marché du
  moment et la négociation. Il donne un ordre de grandeur et une incertitude, c’est déjà
  beaucoup.

## Pour aller plus loin

- Ajouter des variables : le DPE de l’ADEME, la distance à la gare la plus proche (données
  transport.data.gouv.fr), la densité de population de l’INSEE.
- Estimer l’incertitude plutôt qu’un seul chiffre, avec la régression quantile du même
  `HistGradientBoostingRegressor` (`loss="quantile"`).
- Refaire l’exercice sur un autre département et comparer les erreurs : un marché rural est
  plus difficile à modéliser qu’une métropole.
