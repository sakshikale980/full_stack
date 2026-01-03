const db = require("../config/mysql");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    // ✅ Validation
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required"
      });
    }

    const hashed = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username, hashed],
      (err) => {
        if (err) {
          return res.status(500).json({ message: err.message });
        }
        return res.status(201).json({ message: "User registered" });
      }
    );
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// LOGIN
exports.login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    async (err, result) => {
      if (!result.length) {
        return res.status(401).json({ message: "User not found" });
      }

      const valid = await bcrypt.compare(password, result[0].password);
      if (!valid) {
        return res.status(401).json({ message: "Invalid password" });
      }

      // ✅ CREATE TOKEN
      const token = jwt.sign(
        { userId: result[0].id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.status(200).json({
  success: true,
  data: {
    accessToken: token,
    user: {
      id: result[0].id,
      username: result[0].username
    }
  }
});

    }
  );
};

