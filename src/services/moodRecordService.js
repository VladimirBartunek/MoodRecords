
const moodRecordDao = require("../dao/moodRecordDao");
const categoryDao = require("../dao/categoryDao");

// Validate mood record data
function validateRecordData(date, time, categoryId, note) {
    if (!date || !time || !categoryId) {
        throw new Error("Date, time and category are required.");
    }

    // Validate date format and actual calendar date
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error("Date must use YYYY-MM-DD format.");
    }

    const [year, month, day] = date.split("-").map(Number);
    const calendarDate = new Date(Date.UTC(year, month - 1, day));

    if (
        calendarDate.getUTCFullYear() !== year ||
        calendarDate.getUTCMonth() !== month - 1 ||
        calendarDate.getUTCDate() !== day
    ) {
        throw new Error("Invalid date.");
    }

    // Validate time format
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
        throw new Error("Time must use HH:mm format.");
    }

    // Validate category
    if (!categoryDao.get(categoryId)) {
        throw new Error("Selected category does not exist.");
    }

    // Validate note
    if (typeof note !== "string") {
        throw new Error("Note must be a string.");
    }

    note = note.trim();

    if (note.length > 250) {
        throw new Error("Note cannot exceed 250 characters.");
    }

    // Validate future date and time
    const recordDate = new Date(`${date}T${time}`);

    if (recordDate > new Date()) {
        throw new Error("Mood record cannot be in the future.");
    }

    return note;
}

// Create mood record
function create(date, time, categoryId, note = "") {
    note = validateRecordData(date, time, categoryId, note);

    return moodRecordDao.create(date, time, categoryId, note);
}

// Get mood record
function get(moodRecordId) {
    return moodRecordDao.get(moodRecordId);
}

// Get all mood records
function list() {
    return moodRecordDao.list();
}

// Update mood record
function update(moodRecordId, data) {
    const existingRecord = moodRecordDao.get(moodRecordId);

    if (!existingRecord) {
        return null;
    }

    const updatedData = {
        date: data.date ?? existingRecord.date,
        time: data.time ?? existingRecord.time,
        categoryId: data.categoryId ?? existingRecord.categoryId,
        note: data.note ?? existingRecord.note
    };

    updatedData.note = validateRecordData(
        updatedData.date,
        updatedData.time,
        updatedData.categoryId,
        updatedData.note
    );

    return moodRecordDao.update(moodRecordId, updatedData);
}

// Delete mood record
function remove(moodRecordId) {
    if (!moodRecordId) {
        throw new Error("Mood record ID is required.");
    }

    return moodRecordDao.remove(moodRecordId);
}

module.exports = {
    create,
    get,
    list,
    update,
    remove
};
