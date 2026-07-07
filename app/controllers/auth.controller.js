exports.login = async (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "admin") {
        return res.send({
            success: true,
            message: "Đăng nhập thành công",
        });
    }

    return res.status(401).send({
        success: false,
        message: "Sai tài khoản hoặc mật khẩu",
    });
};