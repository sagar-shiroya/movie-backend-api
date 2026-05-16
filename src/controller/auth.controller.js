import e from "express";
import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generate-token.utils.js";

const register = async (req, res) => {
	const { name, email, password } = req.body;

	// Validate Request Data
	if (!email || !password || !name) {
		return res
			.status(400)
			.json({ error: "Name, Email and Password is required" });
	}

	// Validate if email exists
	const userExists = await prisma.user.findUnique({
		where: { email: email },
	});

	if (userExists) {
		return res
			.status(400)
			.json({ error: "User already exists with this email" });
	}

	// Hashed Password using Salt
	const salt = await bcrypt.genSalt(10);
	const hashedPassword = await bcrypt.hash(password, salt);

	// Create User in Database
	const user = await prisma.user.create({
		data: {
			name,
			email,
			password: hashedPassword,
		},
	});

	// Generate JWT Token
	const token = generateToken(user.id, res);

	res.status(201).json({
		status: "success",
		data: {
			id: user.id,
			name,
			email,
		},
		token,
	});
};

const login = async (req, res) => {
	const { email, password } = req.body;

	// Validate Request Data
	if (!email || !password) {
		return res
			.status(400)
			.json({ error: "Email and Password is required" });
	}

	const user = await prisma.user.findUnique({
		where: { email },
	});

	if (!user) {
		return res.status(401).json({ error: "Invalid Email or Password" });
	}

	const validPassword = await bcrypt.compare(password, user.password);
	if (!validPassword) {
		return res.status(401).json({ error: "Invalid Email or Password" });
	}

	// Generate Token
	const token = generateToken(user.id, res);

	res.status(200).json({
		status: "success",
		data: {
			id: user.id,
			email,
			name: user.name,
		},
		token,
	});
};

const logout = async (req, res) => {
	res.cookie("jwt", "", {
		httpOnly: true,
		expires: new Date(0),
	});

	res.status(200).json({
		status: "success",
		message: "Logged out successfully",
	});
};

export { register, login, logout };
