
const { randomUUID } = require("crypto");
const db = require("../database");

// Prepared SQL statements
const insertCategory = db.prepare(`
    INSERT INTO Category (id, name)
    VALUES (?, ?)
`);

const getCategory = db.prepare(`
    SELECT * FROM Category
    WHERE id = ?
`);

const getAllCategories = db.prepare(`
    SELECT * FROM Category
    ORDER BY name
`);

const updateCategory = db.prepare(`
    UPDATE Category
    SET name = ?
    WHERE id = ?
`);

const deleteCategory = db.prepare(`
    DELETE FROM Category
    WHERE id = ?
`);

// Create category
function create(name) {
    const category = {
        id: randomUUID(),
        name
    };

    insertCategory.run(category.id, category.name);

    return category;
}

// Get category by ID
function get(categoryId) {
    return getCategory.get(categoryId) || null;
}

// Get all categories
function list() {
    return getAllCategories.all();
}


function getCategoryMap() {
    const categories = list();

    return Object.fromEntries(
        categories.map(category => [category.id, category])
    );
}


// Update category
function update(categoryId, name) {
    const result = updateCategory.run(name, categoryId);

    if (result.changes === 0) {
        return null;
    }

    return get(categoryId);
}

// Delete category
function remove(categoryId) {
    const result = deleteCategory.run(categoryId);

    return result.changes > 0;
}

module.exports = {
    create,
    get,
    list,
    getCategoryMap,
    update,
    remove
};
