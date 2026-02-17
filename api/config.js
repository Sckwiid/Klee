module.exports = (req, res) => {
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    res.status(500).json({
      error: "missing_env",
      message: "SUPABASE_URL et SUPABASE_ANON_KEY doivent être définies dans Vercel.",
    });
    return;
  }

  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ SUPABASE_URL, SUPABASE_ANON_KEY });
};
