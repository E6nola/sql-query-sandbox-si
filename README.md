# SQL Query Sandbox & 1NF–3NF Relational Normalization Workbench

Interactive Information Systems workbench combining a deterministic client-side SQL query evaluator and a step-by-step relational database normalization walkthrough (`0NF -> 1NF -> 2NF -> 3NF`).

**Live Demo:** [https://e6nola.github.io/sql-query-sandbox-si/](https://e6nola.github.io/sql-query-sandbox-si/)

## Information Systems Domain Context
Relational data modeling and structured querying sit at the core of enterprise Information Systems (SIA, ERP, SIMAK). Students and analysts often struggle to connect abstract normalization rules (`1NF`, `2NF`, `3NF`) with real SQL `JOIN` and aggregation queries. This workbench bridges both concepts in a self-contained browser environment using an academic dataset (`mahasiswa`, `mata_kuliah`, `krs_nilai`).

## Architecture & Key Features
- **Deterministic Client-Side SQL Engine (`app.js`)**: Custom tokenizer, recursive-descent `WHERE` parser, multi-table `INNER JOIN` / `LEFT JOIN` executor, `GROUP BY` aggregator (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`), `ORDER BY ASC/DESC`, and `LIMIT`.
- **Interactive Schema Explorer**: Browse table structures, primary/foreign keys, and click any table or column to preview records or insert qualified column identifiers into the SQL editor.
- **Preset Queries & Live Visualization**: Includes 5 analytical presets, CSV export, and automatic SVG horizontal bar chart generation for aggregated query results.
- **Step-by-Step Normalization Walkthrough**: Inspect how unnormalized flat records with repeating groups evolve through `1NF` (atomic cells), `2NF` (partial dependency elimination), and `3NF` (transitive dependency elimination), paired with an inline SVG Entity-Relationship Diagram.

## Local Usage
Open `index.html` via any static HTTP server:
```bash
python -m http.server 8080
```

## Author
**Muhammad Sultan Hafidz Herawan (E6nola)**
