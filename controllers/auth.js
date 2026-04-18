const userRepo = require("../repositories/users");
const { hashPassword, comparePassword } = require("../utils/passwordHelper");
const { generateToken } = require("../utils/jwtHelper");

exports.signup = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      dob,
      address,
      place,
      city,
      district,
      state,
      email,
      phone,
      password
    } = req.body;

    const existingUser = await userRepo.getUserByEmail(email);

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await hashPassword(password);

    const userData = [first_name,last_name,dob,address,place,city,district,state,email,phone,hashedPassword];

    const user = await userRepo.createUser(userData);

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      token,
      message: "Signup successful"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.login = async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await userRepo.getUserByEmail(email);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      token,
      message: "Login successful"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// aju@gmail.com