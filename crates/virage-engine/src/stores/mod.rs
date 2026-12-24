use std::collections::{HashMap, HashSet};

use async_trait::async_trait;
use serde_json::Value;

// ─── Shared document types ────────────────────────────────────────────────────

/// A document to upsert into a vector store.
pub struct VectorDocument {
    /// Unique ID — typically `denseTextHash` (16-char hex).
    pub id: String,
    pub dense_text: String,
    pub sparse_text: String,
    pub dense_text_hash: String,
    pub sparse_text_generator_id: String,
    pub metadata_generator_id: String,
    pub metadata: HashMap<String, Value>,
    pub tags: Vec<String>,
    /// Dense embedding vector (`f32`).
    pub dense_vector: Vec<f32>,
    pub source_file: String,
    pub commit_hash: String,
}

/// Options controlling similarity search behaviour.
pub struct SearchOptions {
    /// Enable hybrid (vector + BM25) search. Requires `query_text`. Default: false.
    pub hybrid: bool,
    /// Weight for hybrid blend: 0 = pure BM25, 1 = pure vector. Default: 0.6.
    pub hybrid_alpha: f32,
    /// Raw query text for BM25 side of hybrid search.
    pub query_text: Option<String>,
    /// Metadata key-value post-filter.
    pub filter: Option<HashMap<String, Value>>,
    /// Tag allowlist (ADR-046). `None` = no tag filtering; `Some([])` matches
    /// nothing (an empty allowlist must never widen into "everything").
    pub tag_filter: Option<Vec<String>>,
}

impl SearchOptions {
    /// True when the caller supplied an empty tag allowlist, so no document
    /// can match and the store must return zero results.
    pub fn tag_filter_matches_nothing(&self) -> bool {
        matches!(&self.tag_filter, Some(tags) if tags.is_empty())
    }
}

impl Default for SearchOptions {
    fn default() -> Self {
        Self {
            hybrid: false,
            hybrid_alpha: 0.6,
            query_text: None,
            filter: None,
            tag_filter: None,
        }
    }
}

/// A single search result returned by `VectorStore::search`.
pub struct SearchResult {
    pub id: String,
    pub dense_text: String,
    pub sparse_text: String,
    pub metadata: HashMap<String, Value>,
    /// Cosine similarity in [0, 1].
    pub similarity: f32,
    pub source_file: Option<String>,
    pub sparse_text_generator_id: Option<String>,
    pub metadata_generator_id: Option<String>,
}

// ─── Tag validation ────────────────────────────────────────────────────────────

/// Allow-list validation for tag values before they enter any store filter
/// expression: `^[a-z0-9][a-z0-9\-_:]{0,63}$`. Guards against injection into
/// backend-specific filter syntax (SQL, LanceDB `.only_if`, Qdrant filter DSL, ...).
pub fn is_valid_tag(tag: &str) -> bool {
    let mut chars = tag.chars();
    let Some(first) = chars.next() else {
        return false;
    };
    if !(first.is_ascii_lowercase() || first.is_ascii_digit()) {
        return false;
    }
    if tag.len() > 64 {
        return false;
    }
    chars.all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || matches!(c, '-' | '_' | ':'))
}

/// Reject the whole filter if any tag fails validation, rather than silently
/// dropping the invalid ones.
pub fn validate_tag_filter(tag_filter: &[String]) -> anyhow::Result<()> {
    for tag in tag_filter {
        if !is_valid_tag(tag) {
            anyhow::bail!("invalid tag: {tag:?}");
        }
    }
    Ok(())
}

#[cfg(test)]
mod tag_tests {
    use super::*;

    #[test]
    fn accepts_canonical_tags() {
        assert!(is_valid_tag("ns:acme-corp"));
        assert!(is_valid_tag("team:payments"));
        assert!(is_valid_tag("0abc_def"));
    }

    #[test]
    fn rejects_injection_shaped_tags() {
        assert!(!is_valid_tag(""));
        assert!(!is_valid_tag("Ns:acme"));
        assert!(!is_valid_tag("-leading-dash"));
        assert!(!is_valid_tag("a'); DROP TABLE chunks;--"));
        assert!(!is_valid_tag(&"a".repeat(65)));
        assert!(validate_tag_filter(&["ok".into(), "NOT OK".into()]).is_err());
    }

    #[test]
    fn empty_tag_filter_matches_nothing() {
        let mut opts = SearchOptions::default();
        assert!(!opts.tag_filter_matches_nothing());
        opts.tag_filter = Some(vec![]);
        assert!(opts.tag_filter_matches_nothing());
        opts.tag_filter = Some(vec!["a".into()]);
        assert!(!opts.tag_filter_matches_nothing());
    }
}

// ─── Index metadata ───────────────────────────────────────────────────────────

/// Metadata stored alongside a vector index describing how it was built.
pub struct IndexMeta {
    /// Embedder package or builtin key used to build the index.
    pub model: String,
    /// Vector dimensionality.
    pub dimensions: usize,
}

// ─── VectorStore trait ────────────────────────────────────────────────────────

/// CE extension point for vector storage (ADR-049).
///
/// Implementations: `LanceDbStore`, `QdrantStore`, `PostgresStore`, `ChromaDbStore`.
/// EE store adapters (S3-backed LanceDB, managed Qdrant) live in `virage-engine-ee` (Phase 8).
#[async_trait]
pub trait VectorStore: Send + Sync {
    /// Initialise schema, indexes, and connections.
    #[must_use = "initialization result must be checked for errors"]
    async fn initialize(&self) -> anyhow::Result<()>;
    /// Insert or update documents (upsert by `id`).
    #[must_use = "upsert result must be checked for errors"]
    async fn upsert(&self, docs: &[VectorDocument]) -> anyhow::Result<()>;
    /// Delete all documents whose `source_file` is in `files`.
    #[must_use = "deletion result must be checked for errors"]
    async fn delete_by_source(&self, files: &[&str]) -> anyhow::Result<()>;
    /// Return the subset of `hashes` that are already stored (dedup gate).
    #[must_use = "existing hashes must be used for deduplication"]
    async fn existing_hashes(&self, hashes: &[&str]) -> anyhow::Result<HashSet<String>>;
    /// Return `source_file → commit_hash` map for change detection.
    #[must_use = "current state must be used for change detection"]
    async fn current_state(&self) -> anyhow::Result<HashMap<String, String>>;
    /// ANN search for `query` vector, returning up to `top_k` results.
    #[must_use = "search results must be used for retrieval"]
    async fn search(
        &self,
        query: &[f32],
        top_k: usize,
        opts: SearchOptions,
    ) -> anyhow::Result<Vec<SearchResult>>;
    /// Return every stored document, for tooling that needs a full scan (`virage quality
    /// run`, IR-038). `Ok(None)` means this store doesn't support a full scan — callers
    /// must treat that as "quality assessment unsupported on this backend", not an error.
    #[must_use = "listed documents must be used for quality assessment or full scan"]
    async fn list_all(&self) -> anyhow::Result<Option<Vec<SearchResult>>> {
        Ok(None)
    }
    /// Read index metadata stored at last `virage index` run. Returns `None` if unavailable.
    #[must_use = "index metadata must be used for incremental indexing"]
    async fn read_meta(&self) -> anyhow::Result<Option<IndexMeta>> {
        Ok(None)
    }
    /// Write index metadata after a successful index run.
    #[must_use = "write result must be checked for errors"]
    async fn write_meta(&self, _meta: &IndexMeta) -> anyhow::Result<()> {
        Ok(())
    }
    /// Report on-disk size and version count. `Ok(None)` means this backend has no
    /// versioned on-disk storage to report on.
    #[must_use = "health must be used or shown"]
    async fn health(&self) -> anyhow::Result<Option<StoreHealth>> {
        Ok(None)
    }
    /// Compact, prune old versions and optimise indices. With `dry_run` nothing is
    /// modified and the report only says what would be pruned. `Ok(None)` means this
    /// backend has nothing to maintain.
    #[must_use = "maintenance report must be used or shown"]
    async fn maintain(&self, _dry_run: bool) -> anyhow::Result<Option<MaintenanceReport>> {
        Ok(None)
    }
}

/// Snapshot of a versioned store's footprint (`virage status`, `virage gc`).
#[derive(Debug, Clone, Default)]
pub struct StoreHealth {
    /// Table versions still on disk.
    pub versions: usize,
    /// Total size of the store directory in bytes; `None` for non-local URIs.
    pub size_bytes: Option<u64>,
    pub rows: usize,
    pub fragments: usize,
}

/// What a `maintain` call did (or, for a dry run, would do).
#[derive(Debug, Clone, Default)]
pub struct MaintenanceReport {
    pub dry_run: bool,
    pub versions_before: usize,
    /// Versions that remain afterwards; for a dry run, the versions that would remain.
    pub versions_after: usize,
    pub bytes_before: Option<u64>,
    pub bytes_after: Option<u64>,
}

/// Version-retention policy for stores that keep history (LanceDB).
///
/// Unbounded history is what grew a 316 MB corpus to 40 GB (every write left a full
/// FTS index behind), so retention is bounded by default.
#[cfg(any(feature = "store-lancedb", feature = "store-dylib"))]
#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields, default)]
pub struct RetentionPolicy {
    /// Versions younger than this many minutes are kept (so readers holding an older
    /// version open are not cut off). The latest version is always kept.
    pub keep_minutes: u64,
    /// Run maintenance automatically after this many committed writes. `0` disables it.
    pub optimize_every_writes: u32,
    /// Run maintenance on startup when more than this many versions exist. `0` disables it.
    pub optimize_on_start_above: usize,
}

#[cfg(any(feature = "store-lancedb", feature = "store-dylib"))]
impl Default for RetentionPolicy {
    fn default() -> Self {
        Self {
            keep_minutes: 60,
            optimize_every_writes: 50,
            optimize_on_start_above: 100,
        }
    }
}

#[cfg(feature = "store-chromadb")]
pub mod chromadb;
#[cfg(feature = "store-dylib")]
pub mod dylib;
#[cfg(feature = "store-lancedb")]
pub mod lancedb;
#[cfg(feature = "store-postgres")]
pub mod postgres;
#[cfg(feature = "store-qdrant")]
pub mod qdrant;
