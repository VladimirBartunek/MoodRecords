
const categoryDao = require("../dao/categoryDao");
const moodRecordDao = require("../dao/moodRecordDao");

function getDashboard() {
    const categories = categoryDao.list();
    const categoryMap = categoryDao.getCategoryMap();
    const records = moodRecordDao.list();

    const totalRecords = records.length;

    const categoryStatistics = categories.map(category => {
        const count = records.filter(
            record => record.categoryId === category.id
        ).length;

        const percentage = totalRecords === 0
            ? 0
            : Math.round((count / totalRecords) * 100);

        return {
            categoryId: category.id,
            categoryName: category.name,
            count,
            percentage
        };
    });

    const recentRecords = records.slice(0, 5).map(record => ({
        ...record,
        categoryName: categoryMap[record.categoryId]?.name || null
    }));

    return {
        categoryStatistics,
        recentRecords
    };
}

module.exports = {
    getDashboard
};
