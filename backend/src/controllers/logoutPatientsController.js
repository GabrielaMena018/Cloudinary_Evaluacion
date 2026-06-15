const logOutController = {};

logOutController.logOut = async (req, res) => {
    res.clearCookie("authCookie");

    return res.status(200).json({message: "Sign Out"});
};

export default logOutController;
