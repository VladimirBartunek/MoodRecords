
const express = require("express");
const router = express.Router();

const moodRecordService = require("../services/moodRecordService");

// GET /mood-records - Get all mood records
router.get("/", (req, res) => {
    res.json(moodRecordService.list());
});

// GET /mood-records/:id - Get mood record by ID
router.get("/:id", (req, res) => {
    const moodRecord = moodRecordService.get(req.params.id);

    if (!moodRecord) {
        return res.status(404).json({
            error: "Mood record not found."
        });
    }

    res.json(moodRecord);
});

// POST /mood-records - Create mood record
router.post("/", (req, res) => {
    try {
        const { date, time, categoryId, note } = req.body;

        const moodRecord = moodRecordService.create(
            date,
            time,
            categoryId,
            note
        );

        res.status(201).json(moodRecord);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// PUT /mood-records/:id - Update mood record
router.put("/:id", (req, res) => {
    try {
        const moodRecord = moodRecordService.update(
            req.params.id,
            req.body
        );

        if (!moodRecord) {
            return res.status(404).json({
                error: "Mood record not found."
            });
        }

        res.json(moodRecord);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// DELETE /mood-records/:id - Delete mood record
router.delete("/:id", (req, res) => {
    const deleted = moodRecordService.remove(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: "Mood record not found."
        });
    }

    res.status(204).send();
});

module.exports = router;
