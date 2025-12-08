import React, { useState, useEffect } from 'react'

const NoteEditor = ({ note: initial = {}, onSave, onCancel }) => {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [category, setCategory] = useState('General')

    useEffect(() => {
        if (initial) {
            setTitle(initial.title || '')
            setContent(initial.content || '')
            setCategory(initial.category || 'General')
        }
    }, [initial])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim()) {
            alert('Title required')
            return
        }
        onSave({ ...initial, title: title.trim(), content: content.trim(), category })
    }

    return (
        <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">{initial && initial.id ? 'Edit Note' : 'Create Note'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Title</label>
                    <input value={title} onChange={e => setTitle(e.target.value)} className="w-full border px-3 py-2 rounded" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Content</label>
                    <textarea value={content} onChange={e => setContent(e.target.value)} rows={8} className="w-full border px-3 py-2 rounded" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Category</label>
                    <input value={category} onChange={e => setCategory(e.target.value)} className="w-full border px-3 py-2 rounded" />
                </div>
                <div className="flex gap-3">
                    <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
                    <button type="button" onClick={onCancel} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
                </div>
            </form>
        </div>
    )
}

export default NoteEditor
