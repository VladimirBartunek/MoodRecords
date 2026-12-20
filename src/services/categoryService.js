
const categoryDao = require("../dao/categoryDao");

// Create category
function create(name) {
    if (!name || typeof name !== "string") {
        throw new Error("Category name is required.");
    }

    name = name.trim();

    if (name.length === 0) {
        throw new Error("Category name cannot be empty.");
    }

    if (name.length > 50) {
        throw new Error("Category name cannot exceed 50 characters.");
    }

    const existingCategories = categoryDao.list();

    const duplicate = existingCategories.some(
        category => category.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
        throw new Error("Category already exists.");
    }

    return categoryDao.create(name);
}

// Get category
function get(categoryId) {
    return categoryDao.get(categoryId);
}

// Get all categories
function list() {
    return categoryDao.list();
}

// Update category
function update(categoryId, name) {
    if (!categoryId) {
        throw new Error("Category ID is required.");
    }

    if (!name || typeof name !== "string") {
        throw new Error("Category name is required.");
    }

    name = name.trim();

    if (name.length === 0 || name.length > 50) {
        throw new Error("Category name must contain 1-50 characters.");
    }

    const existingCategories = categoryDao.list();

    const duplicate = existingCategories.some(
        category =>
            category.id !== categoryId &&
            category.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
        throw new Error("Category already exists.");
    }

    return categoryDao.update(categoryId, name);
}

// Delete category
function remove(categoryId) {
    if (!categoryId) {
        throw new Error("Category ID is required.");
    }

    return categoryDao.remove(categoryId);
}

module.exports = {
    create,
    get,
    list,
    update,
    remove
};
