// controllers/chartController.js
const Order = require("../models/Order");

exports.getLast7DaysChart = async (req, res) => {
  try {
    const TIMEZONE = "Asia/Karachi"; // Set your timezone here

    // 1️⃣ Calculate start and end dates (last 7 days)
    const endDate = new Date();
    endDate.setHours(23, 59, 59, 999);

    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 6); // last 7 days
    startDate.setHours(0, 0, 0, 0);

    // 2️⃣ MongoDB aggregation
    const aggregation = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate, $lte: endDate },
        },
      },
      {
        $group: {
          _id: {
            $dayOfWeek: {
              date: "$createdAt",
              timezone: TIMEZONE, // Important: correct timezone
            },
          },
          count: { $sum: 1 },
        },
      },
    ]);

    // 3️⃣ Map MongoDB day numbers to names (1=Sun, 2=Mon,...)
    const dayMap = { 1: "Sun", 2: "Mon", 3: "Tue", 4: "Wed", 5: "Thu", 6: "Fri", 7: "Sat" };

    // 4️⃣ Prepare chart-friendly arrays with zero-fill
    const labels = [];
    const data = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(endDate.getDate() - i);

      // JS Sunday=0 → Mongo Sunday=1
      const dayNumber = date.getDay() === 0 ? 1 : date.getDay() + 1;
      const dayName = dayMap[dayNumber];

      labels.push(dayName);

      // Find the aggregation result for this day
      const found = aggregation.find((item) => item._id === dayNumber);
      data.push(found ? found.count : 0); // zero-fill missing days
    }

    // 5️⃣ Send JSON response ready for charts
    res.json({ labels, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Chart data error" });
  }
};
