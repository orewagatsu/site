import pg from "pg";
import { generateSitemap } from "../src/utils/sitemap.js";

const { Pool } = pg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export default async function handler(_req, res) {
  try {
    const { rows } = await pool.query(
      `SELECT slug, published_at, created_at, updated_at
       FROM blog_posts
       WHERE published = true
       ORDER BY published_at DESC NULLS LAST, created_at DESC`
    );

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");
    return res.status(200).send(generateSitemap(rows));
  } catch (error) {
    console.error("Failed to generate sitemap:", error);
    return res.status(500).send("Failed to generate sitemap");
  }
}
