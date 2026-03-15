"""
clustering.py — K-Means++ weekly behavior archetypes.

Uses scikit-learn's KMeans with k-means++ initialisation.
Input features per week: [consistency, momentum, end_score]
Output labels: "Struggling" | "Building" | "Consistent"
"""
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

K = 3
CLUSTER_NAMES = ["Struggling", "Building", "Consistent"]


def build_week_features(series: list[int]) -> np.ndarray:
    """
    Split a binary series into non-overlapping 7-day windows and
    extract [consistency, momentum, end_score] per week.
    """
    features = []
    for i in range(0, len(series), 7):
        week = series[i: i + 7]
        if len(week) < 4:
            continue
        consistency = np.mean(week)
        start_score = np.mean(week[:3])
        end_score   = np.mean(week[-3:])
        momentum    = float(end_score - start_score)
        features.append([consistency, momentum, end_score])
    return np.array(features, dtype=float)


def cluster_weeks(series: list[int]) -> list[dict]:
    """
    Returns a list of dicts:
      [{"week": 1, "label": "Consistent", "consistency": 0.85}, ...]
    """
    feats = build_week_features(series)
    if len(feats) < K:
        return []

    scaler = StandardScaler()
    feats_scaled = scaler.fit_transform(feats)

    km = KMeans(n_clusters=K, init="k-means++", n_init=10, random_state=42)
    raw_labels = km.fit_predict(feats_scaled)

    # Map cluster indices → meaningful names by average consistency rank
    cluster_means = [
        feats[raw_labels == ci, 0].mean() if np.any(raw_labels == ci) else 0.0
        for ci in range(K)
    ]
    rank_order = np.argsort(cluster_means)          # lowest → highest consistency
    remap = {int(ci): CLUSTER_NAMES[rank] for rank, ci in enumerate(rank_order)}

    return [
        {
            "week": idx + 1,
            "label": remap[int(raw_labels[idx])],
            "consistency": float(feats[idx, 0]),
        }
        for idx in range(len(feats))
    ]
