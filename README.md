# SQL Query Sandbox & 1NF-3NF Relational Normalization Workbench

![sql-query-sandbox-si preview](assets/preview.png)


Interactive Information Systems workbench combining a deterministic client-side SQL query evaluator, a step-by-step relational database normalization walkthrough (`0NF -> 1NF -> 2NF -> 3NF`), and an architectural 3NF Entity-Relationship Diagram.

**Live Demo:** [https://e6nola.github.io/sql-query-sandbox-si/](https://e6nola.github.io/sql-query-sandbox-si/)

## Information Systems Domain Context
Relational data modeling and structured querying sit at the core of enterprise Information Systems (SIA, ERP, SIMAK). Students and analysts often struggle to connect abstract normalization rules (`1NF`, `2NF`, `3NF`) with real SQL `JOIN` and aggregation queries. This workbench bridges both concepts in a self-contained browser environment using an academic dataset (`mahasiswa`, `mata_kuliah`, `krs_nilai`).

## Architecture & Key Features
- **Deterministic Client-Side SQL Engine (`app.js`)**: Custom tokenizer, recursive-descent `WHERE` parser (`AND`, `OR`, `LIKE`, `IS NULL`), multi-table `INNER JOIN` / `LEFT JOIN` executor, `GROUP BY` aggregator (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`), `ORDER BY ASC/DESC`, and `LIMIT`.
- **Daylight Broadsheet & Obsidian SQL Console (`61.8% : 38.2%`)**: Open hairline SQL result ledger, interactive dataset composition band, and schema explorer paired with a persistent dark SQL editor (`Ctrl+Enter` shortcut), analytical presets, execution telemetry, and CSV export.
- **Aggregation Visualization**: Toggleable SVG horizontal bar chart highlighting peak numeric values alongside the tabular result ledger.
- **Step-by-Step Normalization & Crow's-Foot ERD**: Interactive progression from `0NF` flat records through `1NF`, `2NF`, and `3NF`, paired with a crow's-foot SVG Entity-Relationship Diagram and full data dictionary.

## Local Usage
Open `index.html` via any static HTTP server:
```bash
python -m http.server 8080
```

## Author
**Muhammad Sultan Hafidz Herawan**
S1 Sistem Informasi, Fakultas Teknologi Cerdas (FTC), Universitas Dian Nuswantoro (UDINUS)
