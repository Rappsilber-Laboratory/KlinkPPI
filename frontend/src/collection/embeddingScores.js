// Plain-language explanations for the mean-pooled embedding scores shown by default;
// keep in sync with KEY_METRICS in backend/app/services/collection_embeddings.py.
export const KEY_SCORE_EXPLANATIONS = {
    cosine_similarity: "This shows how closely the model's fingerprints of the two proteins match, based on what it learned from evolution (family, domains, conserved positions); a higher score (up to 1) means they look more evolutionarily or functionally related.",
    correlation_distance: 'This compares the same fingerprints after removing the background that all proteins share, so only what makes each protein distinctive is compared; a lower score (0 = same pattern, about 1 = unrelated) means they are more alike.',
}
