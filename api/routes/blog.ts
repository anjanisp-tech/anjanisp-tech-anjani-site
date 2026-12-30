import express from "express";
import { getUtils, isValidEmail } from "../helpers.js";
import * as db from "../dbService.js";
import { notHidden } from "../_hiddenPosts.js";

const router = express.Router();

// Blog Posts
// Whitelisted sort orders. Keys are the values the client sends; values are the
// SQL ORDER BY clauses. Never interpolate raw query input into ORDER BY.
const SORT_CLAUSES: Record<string, string> = {
  newest: "created_at DESC",
  oldest: "created_at ASC",
  title: "title ASC",
};

router.get("/posts", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 100;
    const offset = parseInt(req.query.offset as string) || 0;
    const search = (req.query.search as string) || "";
    const category = (req.query.category as string) || "";
    const sort = (req.query.sort as string) || "newest";
    const orderBy = SORT_CLAUSES[sort] || SORT_CLAUSES.newest;

    let posts: any[];
    if (search && category) {
      posts = await db.queryDual(
        `SELECT * FROM posts WHERE category = $1 AND (title ILIKE $2 OR content ILIKE $3) ORDER BY ${orderBy} LIMIT $4 OFFSET $5`,
        `SELECT * FROM posts WHERE category = ? AND (title LIKE ? OR content LIKE ?) ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
        [category, `%${search}%`, `%${search}%`, limit, offset]
      );
    } else if (search) {
      posts = await db.queryDual(
        `SELECT * FROM posts WHERE (title ILIKE $1 OR content ILIKE $2) ORDER BY ${orderBy} LIMIT $3 OFFSET $4`,
        `SELECT * FROM posts WHERE (title LIKE ? OR content LIKE ?) ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
        [`%${search}%`, `%${search}%`, limit, offset]
      );
    } else if (category) {
      posts = await db.query(
        `SELECT * FROM posts WHERE category = ? ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
        [category, limit, offset]
      );
    } else {
      posts = await db.query(
        `SELECT * FROM posts ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
        [limit, offset]
      );
    }

    // Fallback to initial posts when the DB has nothing to serve. This covers
    // both the unfiltered prerender path and mock mode (no real DB), where the
    // category/search filters must still be honoured against the seed set.
    const noRealDb = (await db.getDbType()) === "mock";
    if (posts.length === 0 && (noRealDb || (!search && !category))) {
      const initialPosts = await db.getInitialPosts();
      let filtered = [...initialPosts];
      if (category) {
        filtered = filtered.filter((p: any) => p.category === category);
      }
      if (search) {
        const s = search.toLowerCase();
        filtered = filtered.filter((p: any) => p.title.toLowerCase().includes(s) || p.content.toLowerCase().includes(s));
      }
      if (sort === "title") {
        filtered.sort((a: any, b: any) => String(a.title).localeCompare(String(b.title)));
      } else if (sort === "oldest") {
        filtered.sort((a: any, b: any) => String(a.date).localeCompare(String(b.date)));
      } else {
        filtered.sort((a: any, b: any) => String(b.date).localeCompare(String(a.date)));
      }
      return res.json(filtered.filter(notHidden).slice(offset, offset + limit));
    }

    res.json(posts.filter(notHidden));
  } catch (err: any) {
    res.status(500).json({ status: "error", error: "Failed to fetch posts", details: err.message });
  }
});

router.get("/categories", async (req, res) => {
  try {
    const rows = await db.query("SELECT DISTINCT category FROM posts WHERE category IS NOT NULL AND category != '' ORDER BY category ASC");

    if (rows.length > 0) {
      return res.json(rows.map((r: any) => r.category));
    }

    // Fallback to initial posts
    const initialPosts = await db.getInitialPosts();
    const categories = Array.from(new Set(initialPosts.map((p: any) => p.category)))
      .filter(Boolean)
      .sort((a: any, b: any) => String(a).localeCompare(String(b)));
    res.json(categories);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch categories", details: err.message });
  }
});

router.get("/posts/:id", async (req, res) => {
  try {
    const postId = req.params.id;

    // Log view to analytics (fire-and-forget)
    db.execute("INSERT INTO analytics_blog (post_id) VALUES (?)", [postId])
      .catch(logErr => console.error("[ANALYTICS LOG ERROR] Blog View:", logErr));

    // Try DB first
    const post = await db.queryOne("SELECT * FROM posts WHERE id = ?", [postId]);
    if (post) return res.json(post);

    // Fallback to initial posts
    const initialPosts = await db.getInitialPosts();
    const fallback = initialPosts.find((p: any) => p.id === postId);
    if (!fallback) return res.status(404).json({ error: "Post not found" });
    res.json(fallback);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch post", details: err.message });
  }
});

// Comments
router.get("/blog/:id/comments", async (req, res) => {
  try {
    const rows = await db.query(
      "SELECT id, post_id, parent_id, name, website, comment, is_admin, created_at FROM comments WHERE post_id = ? ORDER BY created_at ASC",
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

router.post("/blog/:id/comments", async (req, res) => {
  const { id } = req.params;
  const { name, email, website, comment, parent_id } = req.body;
  // Privacy (2026-12-31): phone is no longer collected; email is never sent back to the public.
  const phone = null;
  if (!name || !email || !comment) return res.status(400).json({ error: "Name, email, and comment are required" });
  if (!isValidEmail(email)) return res.status(400).json({ error: "Invalid email format" });
  if (comment.length > 5000) return res.status(400).json({ error: "Comment too long (max 5000 characters)" });
  try {
    const { sendNotification, adminAuth } = await getUtils();

    // Only a signed-in admin can post as admin. Anyone else is refused.
    const is_admin = !!req.body.is_admin;
    if (is_admin) {
      let allowed = false;
      adminAuth(req, res, () => { allowed = true; });
      if (!allowed) return;
    }

    let commentObj;
    const dbType = await db.getDbType();

    if (dbType === 'postgres') {
      const rows = await db.queryDual(
        `INSERT INTO comments (post_id, name, email, website, phone, comment, parent_id, is_admin)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        `SELECT 1`, // unused
        [id, name, email, website || null, phone || null, comment, parent_id || null, is_admin ? 1 : 0]
      );
      commentObj = rows[0];
    } else if (dbType === 'mock') {
      commentObj = { id: Date.now(), post_id: id, name, email, website, phone, comment, parent_id, is_admin: is_admin ? 1 : 0, created_at: new Date().toISOString() };
    } else {
      commentObj = await db.insertReturning(
        'comments',
        "INSERT INTO comments (post_id, name, email, website, phone, comment, parent_id, is_admin) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [id, name, email, website || null, phone || null, comment, parent_id || null, is_admin ? 1 : 0]
      );
    }

    await sendNotification(`New Comment on ${id}`, `From: ${name}\nComment: ${comment}`).catch(() => {});
    const { email: _email, phone: _phone, ...publicComment } = commentObj || {};
    res.status(201).json(publicComment);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to save comment", details: err.message });
  }
});

// Subscribe
router.post("/subscribe", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });
  if (!isValidEmail(email)) return res.status(400).json({ error: "Invalid email format" });
  try {
    const { sendNotification } = await getUtils();

    await db.executeDual(
      `INSERT INTO subscriptions (email) VALUES ($1) ON CONFLICT (email) DO NOTHING`,
      `INSERT OR IGNORE INTO subscriptions (email) VALUES (?)`,
      [email]
    );

    // Weekly email list = Resend contacts (Anjani 2026-11-05; Kit dropped: Kit quarantines
    // server-sent sign-ups for a robot check while answering 200). Segment "General".
    // Any failure is logged loudly; the sign-up is already saved above either way.
    const resendKey = (process.env.RESEND_API_KEY || process.env.VITE_RESEND_API_KEY || "").trim();
    const segmentId = (process.env.RESEND_SEGMENT_ID || "2f2d3dfe-37cb-4f19-9221-e15e81e43280").trim();
    if (!resendKey) {
      console.error("[RESEND-LIST] key missing, sign-up not added to the email list");
    } else {
      try {
        const r = await fetch("https://api.resend.com/contacts", {
          method: "POST",
          headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({ email, unsubscribed: false, segments: [{ id: segmentId }] }),
        });
        const body = (await r.text()).slice(0, 300);
        if (r.ok) console.log("[RESEND-LIST] added to email list");
        else console.error("[RESEND-LIST] refused:", r.status, body);
      } catch (e: any) { console.error("[RESEND-LIST] error", e?.message); }
    }

    await sendNotification("New Newsletter Subscriber", `Email: ${email}`).catch(() => {});
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: "Failed to subscribe", details: err.message });
  }
});

// Calculator Analytics
router.post("/analytics/calculator", async (req, res) => {
  const { currency, revenue, teamSize, heroicHours, totalTax, email } = req.body;
  try {
    await db.execute(
      "INSERT INTO analytics_calculator (currency, revenue, team_size, heroic_hours, total_tax, email) VALUES (?, ?, ?, ?, ?, ?)",
      [currency, revenue, teamSize, heroicHours, totalTax, email || null]
    );
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: "Failed to log calculator results", details: err.message });
  }
});

export default router;
