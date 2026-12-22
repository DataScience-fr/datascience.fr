---
title: "Croiser DVF et les DPE : ce que vaut l’étiquette énergie d’un logement"
description: "Géocoder les ventes immobilières avec la Base Adresse Nationale, les joindre aux diagnostics de performance énergétique de l’ADEME, mesurer la décote des passoires thermiques et vérifier si l’étiquette améliore un modèle de prix."
pubDate: 2026-11-07
tags: [jointure, geocodage, energie, scikit-learn]
niveau: avance
langage: python
datasets: [dvf, dpe-logements, ban]
notebook: notebooks/dvf-dpe-etiquette-energie.ipynb
draft: true
---
## Objectif

Le tutoriel [Prédire le prix d’un appartement](/tutoriels/modeliser-prix-dvf) se terminait sur un
constat : le plafond du modèle vient des variables absentes de DVF, et la première candidate est
l’étiquette énergie. Elle existe dans un autre jeu de données public, les
[diagnostics de performance énergétique](/datasets/dpe-logements) de l’ADEME. Les deux fichiers
n’ont aucune clé commune. Il faut en fabriquer une : l’adresse, normalisée par la
[Base Adresse Nationale](/datasets/ban).

C’est le travail le plus courant en data science, et le moins enseigné : **joindre deux sources
qui n’ont pas été conçues pour l’être**. En chemin : géocodage par lot, règles d’appariement,
mesure du taux de réussite, puis deux questions concrètes. Une passoire thermique se vend-elle
moins cher à surface et commune égales ? Et l’étiquette améliore-t-elle le modèle ?

Prérequis : pandas, requests, scikit-learn, matplotlib. L’exécution complète prend une dizaine
de minutes, le temps de géocoder trente mille adresses et de télécharger un demi-million de
diagnostics.

## Charger les ventes et fabriquer une adresse

On reprend la préparation des tutoriels précédents, puis on assemble une adresse par vente à
partir des colonnes de DVF : numéro, suffixe (bis, ter), nom de voie, code postal, commune.

Les adresses servent au calcul et ne sont jamais affichées : les conditions de réutilisation de
DVF interdisent toute publication permettant de réidentifier les personnes.


```python
import io
import time
import numpy as np
import pandas as pd
import requests

pd.set_option("display.notebook_repr_html", False)
pd.set_option("display.width", 110)

DEPARTEMENT = "69"
ANNEES = [2023, 2024, 2025]
URL_DVF = "https://files.data.gouv.fr/geo-dvf/latest/csv/{annee}/departements/{dep}.csv.gz"
UA = {"User-Agent": "datascience.fr-tutoriel (https://datascience.fr/tutoriels)"}


def charger_ventes(departement, annees):
    """Ventes d'un seul logement, prix et surface renseignés, prix au m² dans les bornes 1 % - 99 %."""
    dvf = pd.concat(
        [pd.read_csv(URL_DVF.format(annee=a, dep=departement), low_memory=False) for a in annees],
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
    ventes["date_mutation"] = pd.to_datetime(ventes["date_mutation"])
    ventes["annee"] = ventes["date_mutation"].dt.year
    ventes["mois"] = ventes["date_mutation"].dt.month
    return ventes.reset_index(drop=True)


ventes = charger_ventes(DEPARTEMENT, ANNEES)

numero = ventes["adresse_numero"].astype("Int64").astype(str).replace("<NA>", "")
suffixe = ventes["adresse_suffixe"].fillna("").astype(str)
voie = ventes["adresse_nom_voie"].fillna("").astype(str)
ventes["adresse"] = (numero + suffixe + " " + voie).str.strip()
ventes["cp"] = ventes["code_postal"].astype("Int64").astype(str).str.zfill(5)

adresses = ventes[["adresse", "cp", "nom_commune"]].drop_duplicates().reset_index(drop=True)
print(f"{len(ventes)} ventes, {len(adresses)} adresses distinctes")
```

    55997 ventes, 30378 adresses distinctes


## Géocoder par lot avec l’API de la Base Adresse Nationale

Le service de géocodage de la BAN, opéré par la Géoplateforme de l’IGN, accepte un fichier CSV
entier en une requête, sans clé. Il renvoie pour chaque ligne
l’adresse normalisée, ses coordonnées, un **score de confiance** et surtout l’**identifiant BAN**,
qui est aussi présent dans les DPE. On lui indique les colonnes à utiliser et la colonne du code
postal, qui lève la plupart des ambiguïtés. Un envoi aussi gros peut échouer sur un hoquet
réseau : on le réessaie quelques fois avant d’abandonner.

On ne garde que les résultats au niveau du numéro (`housenumber`) avec un score suffisant : une
adresse résolue seulement à la rue ou à la commune ne permettrait pas de retrouver le bon
diagnostic.


```python
URL_GEOCODAGE = "https://data.geopf.fr/geocodage/search/csv"
contenu_csv = adresses.to_csv(index=False).encode("utf-8")
parametres = [("columns", "adresse"), ("columns", "nom_commune"), ("postcode", "cp"),
              ("result_columns", "result_id"), ("result_columns", "result_score"),
              ("result_columns", "result_type"), ("result_columns", "result_status")]
for tentative in range(5):
    try:
        reponse = requests.post(
            URL_GEOCODAGE,
            files={"data": ("adresses.csv", io.BytesIO(contenu_csv), "text/csv")},
            data=parametres, headers=UA, timeout=900,
        )
        reponse.raise_for_status()
        break
    except requests.RequestException:
        if tentative == 4:
            raise
        time.sleep(2 ** tentative)
geocodage = pd.read_csv(io.StringIO(reponse.text), dtype={"cp": str})

print(geocodage["result_type"].value_counts(dropna=False))
print(f"Score médian : {geocodage['result_score'].median():.2f}")
```

    result_type
    housenumber     27804
    street           2201
    locality          201
    municipality      149
    NaN                23
    Name: count, dtype: int64
    Score médian : 0.90



```python
fiables = geocodage[
    (geocodage["result_status"] == "ok")
    & (geocodage["result_type"] == "housenumber")
    & geocodage["result_score"].ge(0.6)
][["adresse", "cp", "nom_commune", "result_id"]].rename(columns={"result_id": "id_ban"})

ventes = ventes.merge(fiables, on=["adresse", "cp", "nom_commune"], how="left")
print(f"Ventes avec un identifiant BAN fiable : {ventes['id_ban'].notna().mean():.1%}")
```

    Ventes avec un identifiant BAN fiable : 92.1%


## Télécharger les diagnostics du département

L’export national des DPE est trop lourd pour un ordinateur portable. L’API de l’ADEME permet de
filtrer sur le département et de ne demander que les colonnes utiles, par pages de dix mille
lignes avec un curseur de pagination. Un demi-million de diagnostics pour le Rhône : comptez
quelques minutes, et prévoyez de réessayer une page qui échoue, les API publiques ont des hoquets.

Le jeu `dpe03existant` ne contient que les diagnostics établis depuis juillet 2021, date
d’entrée en vigueur de la nouvelle méthode de calcul : une vente dont le seul DPE est plus
ancien ne trouvera pas de correspondance. La base est aussi mise à jour en continu : en
relançant le notebook, les effectifs et les résultats qui suivent varieront légèrement par
rapport à ceux affichés ici.


```python
URL_DPE = "https://data.ademe.fr/data-fair/api/v1/datasets/dpe03existant/lines"
colonnes_dpe = ["numero_dpe", "date_etablissement_dpe", "etiquette_dpe", "etiquette_ges",
                "surface_habitable_logement", "annee_construction", "type_batiment", "identifiant_ban"]

session = requests.Session()
session.headers.update(UA)
url = URL_DPE
params = {"size": 10000, "qs": f"code_departement_ban:{DEPARTEMENT}", "select": ",".join(colonnes_dpe)}
lignes = []
while url:
    for tentative in range(5):  # les API publiques ont des hoquets : on réessaie avant d'abandonner
        try:
            page = session.get(url, params=params if url == URL_DPE else None, timeout=120)
            page.raise_for_status()
            break
        except requests.RequestException as err:
            if tentative == 4:
                raise
            time.sleep(2 ** tentative)
    contenu = page.json()
    lignes.extend(contenu["results"])
    url = contenu.get("next")

dpe = pd.DataFrame(lignes)[colonnes_dpe]
dpe = dpe[dpe["type_batiment"].isin(["appartement", "maison"])].dropna(subset=["identifiant_ban", "surface_habitable_logement"])
dpe["date_dpe"] = pd.to_datetime(dpe["date_etablissement_dpe"])
print(f"{len(dpe)} diagnostics de logements dans le département")
dpe["etiquette_dpe"].value_counts().sort_index()
```

    513486 diagnostics de logements dans le département





    etiquette_dpe
    A      2838
    B     20383
    C    220810
    D    160736
    E     73362
    F     22911
    G     12446
    Name: count, dtype: int64



## Apparier chaque vente à un diagnostic

L’identifiant BAN désigne une **adresse**, pas un logement. Dans un immeuble, des dizaines de DPE
partagent le même identifiant. Il faut une règle pour choisir, et l’expliciter :

1. même identifiant BAN ;
2. surface du diagnostic à moins de 15 % de la surface vendue ;
3. parmi les candidats restants, on préfère un diagnostic **antérieur** à la vente (c’est celui
   que l’acheteur a vu), puis le plus proche en surface.

La règle est imparfaite : deux appartements identiques du même immeuble sont indiscernables.
On mesure donc le taux d’appariement et on garde en tête que les étiquettes rares (A, G) sont
les plus exposées à une erreur.


```python
with_ban = ventes.dropna(subset=["id_ban"]).reset_index(drop=True).reset_index(names="cle")
candidats = with_ban[["cle", "id_ban", "surface_reelle_bati", "date_mutation"]].merge(
    dpe[["identifiant_ban", "surface_habitable_logement", "etiquette_dpe", "etiquette_ges", "annee_construction", "date_dpe"]],
    left_on="id_ban", right_on="identifiant_ban",
)
candidats["ecart_surface"] = (candidats["surface_habitable_logement"] - candidats["surface_reelle_bati"]).abs() / candidats["surface_reelle_bati"]
candidats = candidats[candidats["ecart_surface"].le(0.15)]
candidats["posterieur"] = candidats["date_dpe"] > candidats["date_mutation"]
meilleur = candidats.sort_values(["cle", "posterieur", "ecart_surface"]).drop_duplicates("cle")

appariees = with_ban.merge(
    meilleur[["cle", "etiquette_dpe", "etiquette_ges", "annee_construction", "ecart_surface"]], on="cle"
)
print(f"Ventes appariées à un DPE : {len(appariees)} sur {len(ventes)} ({len(appariees) / len(ventes):.1%})")
print(f"  sans identifiant BAN fiable : {ventes['id_ban'].isna().sum()}")
print(f"  avec identifiant mais sans DPE compatible : {len(with_ban) - len(appariees)}")
```

    Ventes appariées à un DPE : 43473 sur 55997 (77.6%)
      sans identifiant BAN fiable : 4402
      avec identifiant mais sans DPE compatible : 8122


Trois ventes sur quatre trouvent leur diagnostic. Les autres sont des adresses mal résolues, des
logements vendus sans DPE établi depuis juillet 2021, ou des surfaces qui ne concordent pas : le DPE
mesure la surface habitable, DVF la surface bâtie, et elles diffèrent parfois de plus de 15 %.

## Première question : la décote des passoires thermiques

Comparer directement les prix au mètre carré par étiquette serait trompeur : les logements
anciens, mal classés, sont aussi plus souvent dans des communes chères de centre-ville. On
neutralise l’effet de la commune en rapportant chaque prix à la médiane de sa commune, puis on
regarde la médiane de ce ratio par étiquette, pour les appartements.


```python
appts = appariees[appariees["type_local"] == "Appartement"].copy()
appts["ratio_commune"] = appts["prix_m2"] / appts.groupby("nom_commune")["prix_m2"].transform("median")
decote = appts.groupby("etiquette_dpe")["ratio_commune"].agg(ventes="size", ratio_median="median")
decote["ecart_vs_D_%"] = ((decote["ratio_median"] / decote.loc["D", "ratio_median"] - 1) * 100).round(1)
decote.round(3)
```




                   ventes  ratio_median  ecart_vs_D_%
    etiquette_dpe                                    
    A                  74         1.178          24.2
    B                 877         1.120          18.1
    C               15383         1.092          15.2
    D               12921         0.948           0.0
    E                5830         0.895          -5.5
    F                1696         0.896          -5.5
    G                 610         0.904          -4.7




```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(7.2, 4.2))
valeurs = (decote["ratio_median"] - 1) * 100
barres = ax.bar(decote.index, valeurs, color="#1b5e9c", width=0.62)
ax.axhline(0, color="#555555", linewidth=1)
ax.bar_label(barres, labels=[f"{v:+.0f} %" for v in valeurs], padding=3, fontsize=9)
ax.set(xlabel="Étiquette énergie (DPE)", ylabel="Écart au prix médian de la commune (%)",
       title=f"Appartements, {DEPARTEMENT}, ventes {ANNEES[0]}-{ANNEES[-1]} : prix au m² selon l’étiquette")
for spine in ("top", "right"):
    ax.spines[spine].set_visible(False)
ax.grid(True, axis="y", alpha=0.25)
fig.tight_layout()
```


    
![Diagramme en barres : écart au prix médian au mètre carré de la commune selon l’étiquette DPE, appartements du Rhône vendus de 2023 à 2025 ; les étiquettes A à C sont au-dessus de la médiane, D à G en dessous](/tutoriels/dvf-dpe-etiquette-energie/dvf-dpe-etiquette-energie_12_0.png)
    


À commune égale, un appartement classé E ou F se vend environ 18 % moins cher au mètre carré qu’un
appartement classé C (ratios médians de 0,90 contre 1,09). L’étiquette capture aussi l’âge et la
qualité du bâti, pas seulement l’énergie ; la comparaison ne dit pas ce que rapporterait une
rénovation. Mais elle dit ce que le marché paie, et c’est précisément ce qu’un modèle de prix doit
apprendre.

## Seconde question : l’étiquette améliore-t-elle le modèle ?

On reprend le gradient boosting du tutoriel précédent et on l’entraîne deux fois sur les mêmes
ventes appariées, limitées à celles dont l’année de construction est connue (environ la moitié) :
sans, puis avec l’étiquette (convertie en rang de A à G) et l’année de
construction. Même découpage temporel : 2023 et 2024 pour apprendre, 2025 pour tester.


```python
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import KFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OrdinalEncoder, TargetEncoder

appariees["rang_dpe"] = appariees["etiquette_dpe"].map({l: i for i, l in enumerate("ABCDEFG", start=1)})
appariees["surface_terrain"] = appariees["surface_terrain"].fillna(0)
donnees = appariees.dropna(subset=["longitude", "latitude", "nombre_pieces_principales", "annee_construction"])
train, test = donnees[donnees["annee"] < 2025], donnees[donnees["annee"] == 2025]
cible = "valeur_fonciere"


def evaluer(y_vrai, y_pred):
    erreur_rel = np.abs(y_pred - y_vrai) / y_vrai
    return {"MdAPE (%)": round(100 * np.median(erreur_rel), 1),
            "Part à moins de 10 % (%)": round(100 * np.mean(erreur_rel < 0.10), 1),
            "MAE (€)": round(mean_absolute_error(y_vrai, y_pred))}


def modele(numeriques):
    preparation = ColumnTransformer([
        ("num", "passthrough", numeriques),
        ("commune", TargetEncoder(target_type="continuous", cv=KFold(5, shuffle=True, random_state=0)), ["code_commune"]),
        ("type", OrdinalEncoder(handle_unknown="use_encoded_value", unknown_value=-1), ["type_local"]),
    ])
    return make_pipeline(preparation, HistGradientBoostingRegressor(
        categorical_features=[len(numeriques) + 1], max_iter=600, learning_rate=0.06,
        max_leaf_nodes=63, min_samples_leaf=20, random_state=0))


base = ["surface_reelle_bati", "nombre_pieces_principales", "surface_terrain", "longitude", "latitude", "mois"]
avec_dpe = base + ["rang_dpe", "annee_construction"]
resultats = {}
for nom, variables in [("Sans étiquette", base), ("Avec étiquette et année de construction", avec_dpe)]:
    colonnes = variables + ["code_commune", "type_local"]
    m = modele(variables).fit(train[colonnes], np.log(train[cible]))
    resultats[nom] = evaluer(test[cible], np.exp(m.predict(test[colonnes])))
print(f"Entraînement : {len(train)} ventes, test : {len(test)} ventes")
pd.DataFrame(resultats).T
```

    Entraînement : 14330 ventes, test : 7406 ventes





                                             MdAPE (%)  Part à moins de 10 % (%)  MAE (€)
    Sans étiquette                                13.3                      38.8  45272.0
    Avec étiquette et année de construction       11.2                      45.5  39367.0



Le gain est net et il vient des données, pas de l’algorithme : même modèle, mêmes réglages, deux
colonnes de plus. C’est la leçon du tutoriel précédent, vérifiée : quand un modèle plafonne,
chercher la variable qui manque vaut mieux que chercher un meilleur estimateur.

## Ce qu’il faut retenir

- **L’adresse est une clé de jointure, à condition de la normaliser.** La Base Adresse Nationale
  le fait gratuitement et par lot, et son identifiant est repris par d’autres jeux de données
  publics.
- **Une règle d’appariement est un choix à documenter**, avec son taux de réussite et ses angles
  morts. Ici : trois ventes sur quatre, et une incertitude sur les immeubles.
- **Comparer à commune égale** avant de conclure : les corrélations brutes mélangent l’effet
  cherché et la géographie.
- **Les nouvelles variables battent les nouveaux algorithmes.**

## Pour aller plus loin

- Estimer la décote « toutes choses égales par ailleurs » avec une régression sur le log du prix,
  commune, surface et année de construction en contrôle, pour isoler l’effet de l’étiquette.
- Refaire l’appariement en ajoutant l’étage ou le nombre de pièces, présents dans certains DPE
  récents, pour réduire l’ambiguïté dans les immeubles.
- Suivre l’évolution de la décote dans le temps, depuis l’interdiction progressive de louer les
  logements classés G.
