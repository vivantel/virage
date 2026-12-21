window.BENCHMARK_DATA = {
  "lastUpdate": 1797848394590,
  "repoUrl": "https://github.com/vivantel/virage",
  "entries": {
    "Virage Quality Metrics": [
      {
        "commit": {
          "author": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "id": "8ee9613f532988262e3b19885f61207664922f8c",
          "message": "fix(clippy): add must_use reasons to async trait methods in sources and stores\n\nFixes pre-existing clippy::double_must_use warnings on async trait methods\nin SourceProvider and VectorStore traits. Added explicit reasons to the\nmust_use attributes to satisfy clippy::double_must_use lint.\n\nThese were pre-existing issues in the codebase blocking CI.\n\nRefs: .opencode/plans/virage-quality-improvement-plan.md\nRefs: .opencode/plans/task-specs.md",
          "timestamp": "2026-10-04T16:09:05Z",
          "url": "https://github.com/vivantel/virage/commit/8ee9613f532988262e3b19885f61207664922f8c"
        },
        "date": 1791195334444,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7220965743020324,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.6939167305820421,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6416558509599146,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.6907937102346368,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.8,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.5389698736637513,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.4,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9863945578231293,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9616786004579287,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9771461077296167,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9462110931862409,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.6910788638513105,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.97,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19345238095238096,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.35461087090347565,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.1078987263553239,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.941866721237474,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.941866721237474,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.9700000000000001,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.97,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "id": "d2daa60da7d1913caca1909d256a1cfec868fb06",
          "message": "fix: resolve clippy errors in symbol_index and walk\n\n- Use strip_prefix() instead of manual slicing for crate:: and ./ prefixes\n- Remove empty lines after doc comments\n\nRefs: docs/ai/guardrails/virage-db.md\nRefs: docs/decisions/ADR-038-import-resolution.md",
          "timestamp": "2026-10-05T21:43:14Z",
          "url": "https://github.com/vivantel/virage/commit/d2daa60da7d1913caca1909d256a1cfec868fb06"
        },
        "date": 1791801258217,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7230874861653135,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.6797999826505493,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6413658665239068,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.6931364124582177,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.75,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.5386111111111112,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.4025,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9826388888888888,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9618692561898078,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9799681074609037,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9437704049187119,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.7064834095193974,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.97,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19345238095238096,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.4342745188960199,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.10883052405536413,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.941900249147013,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.941900249147013,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.9700000000000001,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.97,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "id": "d2daa60da7d1913caca1909d256a1cfec868fb06",
          "message": "fix: resolve clippy errors in symbol_index and walk\n\n- Use strip_prefix() instead of manual slicing for crate:: and ./ prefixes\n- Remove empty lines after doc comments\n\nRefs: docs/ai/guardrails/virage-db.md\nRefs: docs/decisions/ADR-038-import-resolution.md",
          "timestamp": "2026-10-05T21:43:14Z",
          "url": "https://github.com/vivantel/virage/commit/d2daa60da7d1913caca1909d256a1cfec868fb06"
        },
        "date": 1792399331819,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7225441517326366,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.6802608882561271,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6343672483857703,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.6443572242498082,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.79,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.541340206185567,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.405,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9896907216494846,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.965218765014254,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9809536589435608,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9494838710849471,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.6986013453215718,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19345238095238096,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.3637513293769838,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.10741006852170502,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 0.99,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.943924782926141,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.943924782926141,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.98,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "id": "d2daa60da7d1913caca1909d256a1cfec868fb06",
          "message": "fix: resolve clippy errors in symbol_index and walk\n\n- Use strip_prefix() instead of manual slicing for crate:: and ./ prefixes\n- Remove empty lines after doc comments\n\nRefs: docs/ai/guardrails/virage-db.md\nRefs: docs/decisions/ADR-038-import-resolution.md",
          "timestamp": "2026-10-05T21:43:14Z",
          "url": "https://github.com/vivantel/virage/commit/d2daa60da7d1913caca1909d256a1cfec868fb06"
        },
        "date": 1793004311936,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7263896122101299,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.6950682552720406,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6378755593710255,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.7539755494201823,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.78,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.5406259204712813,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.4025,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9896907216494846,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.960144479273908,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9746306260722305,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9456583324755854,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.700168518355648,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19345238095238096,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.36647910313570176,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.10232777044725767,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.9468668590275158,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.9468668590275158,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.98,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "S.Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "id": "d2daa60da7d1913caca1909d256a1cfec868fb06",
          "message": "fix: resolve clippy errors in symbol_index and walk\n\n- Use strip_prefix() instead of manual slicing for crate:: and ./ prefixes\n- Remove empty lines after doc comments\n\nRefs: docs/ai/guardrails/virage-db.md\nRefs: docs/decisions/ADR-038-import-resolution.md",
          "timestamp": "2026-10-05T21:43:14Z",
          "url": "https://github.com/vivantel/virage/commit/d2daa60da7d1913caca1909d256a1cfec868fb06"
        },
        "date": 1793616644843,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7254407238555601,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.7066940530005954,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6418269111119865,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.7195507265562218,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.83,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.5388856161021109,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.405,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9810996563573884,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.956454593191774,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9763278821788615,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9365813042046864,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.6939617779780364,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.96,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19345238095238096,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.40540120710366095,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.10379593760238971,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.9476748371273248,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.9476748371273248,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.96,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.96,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "a7288b2bbee875258abd5df7f7aaf3147aaeabc0",
          "message": "chore(release): bump @vivantel/virage-plugin-lancedb to 0.1.1",
          "timestamp": "2026-11-08T23:53:36Z",
          "url": "https://github.com/vivantel/virage/commit/a7288b2bbee875258abd5df7f7aaf3147aaeabc0"
        },
        "date": 1794222871975,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7416073066386417,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.724327179673292,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6299917003849296,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.8303234561733255,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.86,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.5420544918998528,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.4075,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9896907216494846,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9634375163274307,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9812492123760269,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9456258202788344,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.7226629261537022,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.99,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19717261904761907,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.47743272359321487,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.10540735471645996,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.9415522255496185,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.9415522255496185,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.9899999999999999,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.99,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S. Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "36e1ad01371b9eb31faa83ea662fe828c8b32f8c",
          "message": "fix(watch): never treat git internals as source changes (#478)\n\nWhy: on a repository with many worktrees and background fetches, git rewrites FETCH_HEAD, lock files and refs every few seconds, and the watcher only excluded its own state directory, so each of those writes started a full pass (about 20 s each on a 1600-file repo) even though no source file had changed. Measured on a live repo: one pass every ~21 s for minutes, matching git fetch activity in a sibling worktree, with only .git paths changing.\n\nEvents whose path has a .git component are now ignored alongside the index state directory.\nQ-LEVEL: Q2 — CI: ci.yaml workflow_dispatch run 43766317347 and PR run 43767154756 (Rust lint, Coverage virage-engine, Pipeline Quality Gate, Dogfooding QA, codecov/patch green). Behaviour on the live repo is re-checked on a CI-built binary after the next sync.\nCOUNCIL: none",
          "timestamp": "2026-11-15T22:12:01Z",
          "url": "https://github.com/vivantel/virage/commit/36e1ad01371b9eb31faa83ea662fe828c8b32f8c"
        },
        "date": 1794826488217,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7358574338522275,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.7054754154198666,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6230389330179771,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.7461721758671576,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.85,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.541340206185567,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.405,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9896907216494846,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9621792838341956,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9807827827211839,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9435757849472072,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.7221699050512371,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19345238095238096,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.5137535601663886,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.0937968834285438,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.944217443118093,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.944217443118093,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.98,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S. Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6aaae263ebcd02104b141be2ff5a569dd19d0592",
          "message": "Merge pull request #489 from vivantel/ci/repin-workflows\n\nci: repin the reusable workflow",
          "timestamp": "2026-11-22T14:25:07Z",
          "url": "https://github.com/vivantel/virage/commit/6aaae263ebcd02104b141be2ff5a569dd19d0592"
        },
        "date": 1795435592694,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7271685813242837,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.6865462049000117,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6314296541667296,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.7601048176331634,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.76,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.5349594731509625,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.4025,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9698581560283689,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9540878185132288,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9702544836582635,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.937921153368194,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.7188990455335146,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.96,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19717261904761907,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.5481895322104169,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.11496328941961836,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 0.99,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.9531888728989358,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.9531888728989358,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.96,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.96,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S. Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dbb1e3fb4c254808d5a32e0b259296a5849431a8",
          "message": "fix(ci): install the md chunker the eval suite still names (#507)\n\nWhy: Release Eval Databases has failed on every run since 2026-08-18 with\n'Cannot load plugin @vivantel/virage-chunker-ce-md': retrieval-quality.suite.json\nmaps md filesets to that package, but the install step never installs it.\n0.1.11 is the version on npm. Not verified by a run (a run creates a release\nand commits to master); check with workflow_dispatch after merge.\n\nRefs: akasha docs/plans/cross-project-followups.md V1",
          "timestamp": "2026-11-26T00:03:00Z",
          "url": "https://github.com/vivantel/virage/commit/dbb1e3fb4c254808d5a32e0b259296a5849431a8"
        },
        "date": 1796044657664,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7253413729615612,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.6772813803431037,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6345161512492179,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.7029050574048542,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.75,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.54013500245459,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.4025,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9879725085910652,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9601254392056706,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9750715001036954,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9451793783076458,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.7114879036318039,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19345238095238096,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.44044869227548133,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.10154060075772653,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.9495081091485151,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.9495081091485151,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.98,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S. Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dbb1e3fb4c254808d5a32e0b259296a5849431a8",
          "message": "fix(ci): install the md chunker the eval suite still names (#507)\n\nWhy: Release Eval Databases has failed on every run since 2026-08-18 with\n'Cannot load plugin @vivantel/virage-chunker-ce-md': retrieval-quality.suite.json\nmaps md filesets to that package, but the install step never installs it.\n0.1.11 is the version on npm. Not verified by a run (a run creates a release\nand commits to master); check with workflow_dispatch after merge.\n\nRefs: akasha docs/plans/cross-project-followups.md V1",
          "timestamp": "2026-11-26T00:03:00Z",
          "url": "https://github.com/vivantel/virage/commit/dbb1e3fb4c254808d5a32e0b259296a5849431a8"
        },
        "date": 1796648434913,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7309171170800871,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.6988482512200785,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6352112402947946,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.7910927973613715,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.78,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.5406559766763849,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.4025,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9897959183673469,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9582010664651913,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9777103934636047,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.938691739466778,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.7131704052944188,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19717261904761907,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.4416872554716952,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.1134955197888138,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.9440606487490689,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.9440606487490689,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.98,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S. Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dbb1e3fb4c254808d5a32e0b259296a5849431a8",
          "message": "fix(ci): install the md chunker the eval suite still names (#507)\n\nWhy: Release Eval Databases has failed on every run since 2026-08-18 with\n'Cannot load plugin @vivantel/virage-chunker-ce-md': retrieval-quality.suite.json\nmaps md filesets to that package, but the install step never installs it.\n0.1.11 is the version on npm. Not verified by a run (a run creates a release\nand commits to master); check with workflow_dispatch after merge.\n\nRefs: akasha docs/plans/cross-project-followups.md V1",
          "timestamp": "2026-11-26T00:03:00Z",
          "url": "https://github.com/vivantel/virage/commit/dbb1e3fb4c254808d5a32e0b259296a5849431a8"
        },
        "date": 1797274483565,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.7331452270202241,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.69270727678593,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6329674461233431,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.8970811530081383,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.71,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.5415635738831615,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.4075,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9879725085910652,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9538600797988595,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9749610926950788,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.9327590669026402,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.7250899060318263,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19345238095238096,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.5278504534216344,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.10356310966571163,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 1,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.9499278182222565,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.9499278182222565,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.98,
            "unit": "score"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "S. Strebulaev",
            "username": "sergemso",
            "email": "strebulaev@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "78f620e607d66016d61f62f7a5ea45c51fce7fa7",
          "message": "fix(ci): create the dirs ort-sys copy-dylibs writes to before the win32 build (#511)",
          "timestamp": "2026-12-15T10:07:42Z",
          "url": "https://github.com/vivantel/virage/commit/78f620e607d66016d61f62f7a5ea45c51fce7fa7"
        },
        "date": 1797848393322,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Overall Quality",
            "value": 0.653987294821349,
            "unit": "score"
          },
          {
            "name": "Chunking",
            "value": 0.5023070841650381,
            "unit": "score"
          },
          {
            "name": "Cohesion",
            "value": 0.6334718846119438,
            "unit": "score"
          },
          {
            "name": "Integrity",
            "value": 0.12800851970181043,
            "unit": "score"
          },
          {
            "name": "Coherence",
            "value": 0.7594563085604029,
            "unit": "score"
          },
          {
            "name": "Coverage",
            "value": 0.86,
            "unit": "score"
          },
          {
            "name": "Metadata Extraction",
            "value": 0.46749338624338627,
            "unit": "score"
          },
          {
            "name": "Completeness",
            "value": 0.475,
            "unit": "score"
          },
          {
            "name": "BreadcrumbConsistency",
            "value": 0.9880952380952381,
            "unit": "score"
          },
          {
            "name": "FQNCompleteness",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "ImportResolution",
            "value": 0.640625,
            "unit": "score"
          },
          {
            "name": "SiblingIntegrity",
            "value": 0,
            "unit": "score"
          },
          {
            "name": "Dense Input Prep",
            "value": 0.9590601616739404,
            "unit": "score"
          },
          {
            "name": "TextPurity",
            "value": 0.9766532644128938,
            "unit": "score"
          },
          {
            "name": "EnrichmentQuality",
            "value": 0.941467058934987,
            "unit": "score"
          },
          {
            "name": "Dense Embedding",
            "value": 0.6938022531422947,
            "unit": "score"
          },
          {
            "name": "SelfRecall@K",
            "value": 0.96,
            "unit": "score"
          },
          {
            "name": "IntrinsicDimension",
            "value": 0.19717261904761907,
            "unit": "score"
          },
          {
            "name": "Uniformity",
            "value": 0.3959181585500571,
            "unit": "score"
          },
          {
            "name": "Isotropy",
            "value": 0.11324773565447999,
            "unit": "score"
          },
          {
            "name": "OutlierFraction",
            "value": 0.98,
            "unit": "score"
          },
          {
            "name": "Sparse Input Prep",
            "value": 0.9543217792555061,
            "unit": "score"
          },
          {
            "name": "TermCoverage",
            "value": 0.9543217792555061,
            "unit": "score"
          },
          {
            "name": "Lexical Retrieval",
            "value": 0.89,
            "unit": "score"
          },
          {
            "name": "LexicalRecall@K",
            "value": 0.89,
            "unit": "score"
          }
        ]
      }
    ]
  }
}