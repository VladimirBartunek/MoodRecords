
const { randomUUID } = require("crypto");
const db = require("../database");

// Prepared SQL statements
const insertMoodRecord = db.prepare(`
    INSERT INTO MoodRecord (id, date, time, categoryId, note)
    VALUES (?, ?, ?, ?, ?)
`);

const getMoodRecord = db.prepare(`
    SELECT * FROM MoodRecord
    WHERE id = ?
`);

const getAllMoodRecords = db.prepare(`
    SELECT * FROM MoodRecord
    ORDER BY date DESC, time DESC
`);

const updateMoodRecord = db.prepare(`
    UPDATE MoodRecord
    SET date = ?, time = ?, categoryId = ?, note = ?
    WHERE id = ?
`);

const deleteMoodRecord = db.prepare(`
    DELETE FROM MoodRecord
    WHERE id = ?
`);

// Create mood record
function create(date, time, categoryId, note = "") {
    const moodRecord = {
        id: randomUUID(),
        date,
        time,
        categoryId,
        note
    };

    insertMoodRecord.run(
        moodRecord.id,
        moodRecord.date,
        moodRecord.time,
        moodRecord.categoryId,
        moodRecord.note
    );

    return moodRecord;
}

// Get mood record by ID
function get(moodRecordId) {
    return getMoodRecord.get(moodRecordId) || null;
}

// Get all mood records
function list() {
    return getAllMoodRecords.all();
}

// Update mood record
function update(moodRecordId, data) {
    const result = updateMoodRecord.run(
        data.date,
        data.time,
        data.categoryId,
        data.note,
        moodRecordId
    );

    if (result.changes === 0) {
        return null;
    }

    return get(moodRecordId);
}

// Delete mood record
function remove(moodRecordId) {
    const result = deleteMoodRecord.run(moodRecordId);

    return result.changes > 0;
}

module.exports = {
    create,
    get,
    list,
    update,
    remove
};
