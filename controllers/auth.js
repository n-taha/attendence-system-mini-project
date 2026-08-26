const { registerService, loginService } = require('../services/auth')

const loginController = async (req, res, next) => {
  console.log('Login Controller hit')
  try {
    const { email, password } = req.body;
    const token = await loginService({ email, password })
    console.log(token)
     return res.status(200).json({
       message: "Login Successful",
       token: token,
     });
  } catch (e) {
    next(e);
  }
};

const registerController = async (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    console.log("Invalid Credential");
    return res.status(400).json({ message: "Error" });
  }
  try {
    const user = registerService({ name, email, password })
    return res.status(201).json({ message: "User Created Successfully", user: user });
  } catch (e) {
    next(e);
  }

  app.use((err, req, res, next) => {
    console.log(err);
    return res.status(500).json({
      message: "Server Error Occurred",
    });
  });
};

module.exports = {
    loginController,
    registerController
}