const login = (req, res) => {
    const { email, password } = req.body;

    console.log("Login attempt:", email, password); // Debugging log

    // Placeholder for authentication logic
    if (email === "test@example.com" && password === "password") {
        res.status(200).json({ message: "Login successful" });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
};

module.exports = {
    login,
};