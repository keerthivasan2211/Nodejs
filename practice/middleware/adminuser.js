const adminuser = (req, res, next) => {
    const { role } = req.userinfo;

    if (role !== "admin") {
        return res.status(403).json({ message: "Only admin users can access this route!" });
    }

    next(); // only called if role === "admin"
};

module.exports = adminuser;
