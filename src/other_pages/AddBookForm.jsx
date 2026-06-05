import { useState } from 'react';

function AddBookForm({ onAddBook }) {
    // State for keeping form data
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        status: "",
        image: { defaultImage }
    });
    const [defaultImage, setDefaultImage] = useState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS7KerXVCkzeTRWH77hTmfoHcdUjjGYiRAXg&s")

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddBook(formData);
    }


    return (
        <div>
            <form onSubmit={handleSubmit} className="book-form" noValidate>
                <h1>Add a New Book to the Library</h1>

                {/* Title Input */}
                <div className="form-group">
                    <label>Book Title:</label>
                    <input
                        type="text"
                        name="category"
                        placeholder="Enter book..."
                        onChange={(e) => setFormData.title(e.target.value)}
                        value={formData.title}
                        required
                    />
                </div>

                {/* Description Area */}
                <div className="form-group">
                    <label>Description:</label>
                    <textarea
                        placeholder="What's the book about?"
                        value={formData.description}
                        onChange={(e) => setFormData.description(e.target.value)}
                        required
                    />
                </div>

                {/* Category Dropdown Selection */}
                <div className="form-group">
                    <label>Genre / Category:</label>
                    <select name="-- Choose Category --" value={formData.category} onChange={(e) => setFormData.category(e.target.value)}>
                        <option value="Fantasy">Fantasy</option>
                        <option value="Sci-Fi">Sci-Fi</option>
                        <option value="Biography">Biography</option>
                        <option value="Fiction">Fiction</option>
                        <option value="Science">Romance</option>
                        <option value="Romance">Romance</option>
                        <option value="Thriller">Self-Help</option>

                    </select>

                </div>

                {/* Status Dropdown Selection */}
                <div className="form-group">
                    <label>Reading Status</label>
                    <select name="status" value={formData.status} onChange={(e) => setFormData.status(e.target.value)}>
                        <option value="">-- Choose Status --</option>
                        <option value="To Read">To Read</option>
                        <option value="Reading">Reading</option>
                        <option value="Completed">Completed</option>
                    </select>

                </div>

                {/* Optional Image URL Input */}
                <div className="form-group">
                    <label>Cover Image URL:(Optional)</label>
                    <input
                        type="url"
                        name='image'
                        value={formData.image}
                        onChange={(e) => setDefaultImage(e.target.value)}
                    />
                </div>

                <button type="submit">Add Book?</button>
            </form>
        </div>
    );
}

export default AddBookForm;