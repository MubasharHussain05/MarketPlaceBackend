import User from "../models/User.js";
import { hashPassword, comparePassword } from "../utils/passwordHasher.js";
import { generateToken } from "../utils/jwtGenerator.js";
import { verifyGoogleToken } from "../utils/googleVerifier.js";

// -------------------- Signup --------------------
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await hashPassword(password);

    const user = await User.create({ name, email, password: hashed });

    res.status(201).json({ message: "User created", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// -------------------- Login --------------------
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const match = await comparePassword(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid email or password" });

    const token = generateToken(user);

    res.json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// -------------------- Google Login --------------------
export const googleLogin = async (req, res) => {
  try {
    const { googleToken } = req.body;
    const googleUser = await verifyGoogleToken(googleToken);

    const { email, name, picture, sub: providerId } = googleUser;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        password: "google_oauth",
        provider: "google",
        providerId,
        avatar: picture,
      });
    } else if (!user.providerId) {
      user.provider = "google";
      user.providerId = providerId;
      await user.save();
    }

    const token = generateToken(user);

    res.json({
      message: "Google login successful",
      token,
      user: { name: user.name, email: user.email, avatar: user.avatar },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Google login failed", error: error.message });
  }
};
