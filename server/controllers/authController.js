const authService = require("../services/authService");

exports.register = async (req, res) => {

    try {

        const result = await authService.registerUser(req.body);

        res.status(201).json({
            success: true,
            message: "Registration Successful",
            data: result
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};


exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const result = await authService.loginUser(email, password);

        res.status(200).json({
            success: true,
            message: "Login Successful",
            data: result
        });

    } catch (error) {

        res.status(401).json({
            success: false,
            message: error.message
        });

    }

};

exports.profile = async (req, res) => {

    res.status(200).json({
        success: true,
        data: req.user
    });

};