
const express = require("express");
const router = express.Router();

const categoryService = require("../services/categoryService");

// GET /categories - Get all categories
router.get("/", (req, res) => {
    res.json(categoryService.list());
});

// GET /categories/:id - Get category by ID
router.get("/:id", (req, res) => {
    const category = categoryService.get(req.params.id);

    if (!category) {
        return res.status(404).json({
            error: "Category not found."
        });
    }

    res.json(category);
});

// POST /categories - Create category
router.post("/", (req, res) => {
    try {
        const category = categoryService.create(req.body.name);

        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// PUT /categories/:id - Update category
router.put("/:id", (req, res) => {
    try {
        const category = categoryService.update(
            req.params.id,
            req.body.name
        );

        if (!category) {
            return res.status(404).json({
                error: "Category not found."
            });
        }

        res.json(category);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// DELETE /categories/:id - Delete category
router.delete("/:id", (req, res) => {
    try {
        const deleted = categoryService.remove(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                error: "Category not found."
            });
        }

        res.status(204).send();

    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_TRIGGER") {
            return res.status(409).json({
                error: "Cannot delete category because it contains mood records."
            });
        }

        res.status(500).json({
            error: "Unable to delete category."
        });
    }
});


module.exports = router;
