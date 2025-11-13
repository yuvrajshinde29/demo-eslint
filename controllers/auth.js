exports.getUserInfo = async (req, res) => {
  req.user.msg = 'jwt verified'
  res.json(req.user);
};
