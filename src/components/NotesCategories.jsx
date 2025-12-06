import React from "react";

const NotesCategories = ({
    categories,
    selectedCategory,
    onSelectCategory,
    isOpen,
    onToggle
}) => {
    return (
        <>
            {/* Overlay when categories panel is open */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40"
                    onClick={onToggle}
                />
            )}

            {/* Sliding categories panel */}
            <div
                className={`fixed left-0 top-0 h-full w-64 bg-gray-900 text-white shadow-lg transform transition-transform duration-300 z-50 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Categories</h2>
                        <button
                            onClick={onToggle}
                            className="text-2xl hover:text-gray-400 transition"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="space-y-2">
                        <button
                            onClick={() => {
                                onSelectCategory(null);
                                onToggle();
                            }}
                            className={`w-full text-left px-4 py-2 rounded-md transition ${selectedCategory === null
                                    ? "bg-blue-600 font-bold"
                                    : "hover:bg-gray-700"
                                }`}
                        >
                            All Notes
                        </button>

                        {categories.length > 0 ? (
                            categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => {
                                        onSelectCategory(category);
                                        onToggle();
                                    }}
                                    className={`w-full text-left px-4 py-2 rounded-md transition ${selectedCategory === category
                                            ? "bg-blue-600 font-bold"
                                            : "hover:bg-gray-700"
                                        }`}
                                >
                                    {category}
                                </button>
                            ))
                        ) : (
                            <p className="text-gray-400 px-4 py-2">No categories yet</p>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default NotesCategories;
