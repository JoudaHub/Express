const timeCheck = (req, res, next) => {
  const now = new Date();

  const day = now.getDay(); //  0 = sunday  6 = Saturday
  const hour = now.getHours();

  // Check weekday (1–5) and hour (9–17)
  if (day >= 3 && day <= 5 && hour >= 9 && hour <= 17) {
    next();
  } else {
    res.send("<h1>أوقات العمل  من الساعة 9 صياحا الى الساعة ال5 مساء </h1>");
  }
};

module.exports = timeCheck;