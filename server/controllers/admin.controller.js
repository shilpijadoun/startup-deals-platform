const User = require('../models/user');
// const Deal = require('../models/Deal');

const adminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalAdmins,
      totalNormalUsers,
      verifiedUsers,
      unverifiedUsers,
    //   totalDeals,
    //   exclusiveDeals,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ type: 'admin' }),
      User.countDocuments({ type: 'user' }),
      User.countDocuments({ isVerified: true }),
      User.countDocuments({ isVerified: false }),
    //   Deal.countDocuments(),
    //   Deal.countDocuments({ isExclusive: true }),
    ]);

    res.status(200).json({
      users: {
        total: totalUsers,
        admins: totalAdmins,
        normalUsers: totalNormalUsers,
        verified: verifiedUsers,
        unverified: unverifiedUsers,
        
      },
    //   deals: {
    //     total: totalDeals,
    //     exclusive: exclusiveDeals,
    //   },
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { adminStats };