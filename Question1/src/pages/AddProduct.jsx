import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Upload, Minus, Plus } from 'lucide-react'
import { useDashboard } from '../context/DashboardContext'
import PageHeader from '../components/layout/PageHeader'

const CATEGORIES = [
  'smartphones', 'laptops', 'fragrances', 'skincare', 'groceries',
  'home-decoration', 'furniture', 'tops', 'womens-dresses', 'womens-shoes',
  'mens-shirts', 'mens-shoes', 'mens-watches', 'womens-watches', 'womens-bags',
  'womens-jewellery', 'sunglasses', 'automotive', 'motorcycle', 'lighting',
]

const BRANDS = [
  'Apple', 'Samsung', 'OPPO', 'Huawei', 'Microsoft', 'Infinix',
  'HP Pavilion', 'Impression of Acqua Di Gio', 'Royal_Mirage', 'Fog Scent Xpressio',
  'Al Munakh', 'Lord - Al-Rehab', "L'Oreal Paris", 'Hemani Tea', 'Dermive',
  'ROLEX', 'Ray-Ban', 'Calvin Klein', 'Chanel', 'Dior',
]

const COLORS = ['Black', 'White', 'Silver', 'Gold', 'Blue', 'Red', 'Green', 'Gray']

export default function AddProduct() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { addProduct, updateProduct, productsList } = useDashboard()
  const isEditing = Boolean(id)

  const [form, setForm] = useState({
    title: '',
    category: '',
    brand: '',
    color: '',
    weight: '',
    length: '',
    width: '',
    description: '',
    stock: 1,
    availability: '',
    price: '',
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (isEditing) {
      const product = productsList.find((p) => p.id === Number(id))
      if (product) {
        setForm({
          title: product.title || '',
          category: product.category || '',
          brand: product.brand || '',
          color: '',
          weight: product.weight?.toString() || '',
          length: product.dimensions?.length?.toString() || '',
          width: product.dimensions?.width?.toString() || '',
          description: product.description || '',
          stock: product.stock ?? 1,
          availability: product.stock > 0 ? 'In Stock' : 'Out of Stock',
          price: product.price?.toString() || '',
        })
      }
    }
  }, [id, isEditing, productsList])

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e, isDraft = false) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const payload = {
        title: form.title,
        category: form.category,
        brand: form.brand,
        description: form.description,
        price: parseFloat(form.price) || 0,
        stock: form.stock,
        weight: parseFloat(form.weight) || 0,
        dimensions: {
          length: parseFloat(form.length) || 0,
          width: parseFloat(form.width) || 0,
        },
        thumbnail: 'https://cdn.dummyjson.com/product-images/placeholder/thumbnail.webp',
      }

      if (isEditing) {
        await updateProduct(Number(id), payload)
      } else {
        await addProduct(payload)
      }
      navigate('/products')
    } catch (err) {
      console.error(err)
      alert('Failed to save product')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-content space-y-6">
      <PageHeader
        title={isEditing ? 'Edit Product' : 'Add Product'}
        subtitle={isEditing ? 'Update product details' : 'Create a new product listing'}
        breadcrumb={`Home › Products › ${isEditing ? 'Edit' : 'Add Product'}`}
      />

      <form onSubmit={(e) => handleSubmit(e)} className="space-y-6">
        {/* Product Description */}
        <div className="dashboard-card p-6">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">Products Description</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Product Name</label>
              <input
                type="text"
                placeholder="Enter product name"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 [&>*]:min-w-0">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  required
                  className="form-input"
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Brand</label>
                <select
                  value={form.brand}
                  onChange={(e) => updateField('brand', e.target.value)}
                  className="form-input"
                >
                  <option value="">Select Brand</option>
                  {BRANDS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Color</label>
                <select
                  value={form.color}
                  onChange={(e) => updateField('color', e.target.value)}
                  className="form-input"
                >
                  <option value="">Select color</option>
                  {COLORS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 [&>*]:min-w-0">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Weight (kg)</label>
                <input
                  type="number"
                  value={form.weight}
                  onChange={(e) => updateField('weight', e.target.value)}
                  className="form-input"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Length (cm)</label>
                <input
                  type="number"
                  value={form.length}
                  onChange={(e) => updateField('length', e.target.value)}
                  className="form-input"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Width (cm)</label>
                <input
                  type="number"
                  value={form.width}
                  onChange={(e) => updateField('width', e.target.value)}
                  className="form-input"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Description</label>
              <textarea
                placeholder="Receipt info (optional)"
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                rows={4}
                className="form-input"
              />
            </div>
          </div>
        </div>

        {/* Pricing & Availability */}
        <div className="dashboard-card p-6">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">Pricing & Availability</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">Price ($)</label>
              <input
                type="number"
                step="0.01"
                value={form.price}
                onChange={(e) => updateField('price', e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 [&>*]:min-w-0">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Stock Quantity</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateField('stock', Math.max(0, form.stock - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 transition-colors hover:bg-slate-50"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => updateField('stock', parseInt(e.target.value) || 0)}
                    className="form-input text-center"
                  />
                  <button
                    type="button"
                    onClick={() => updateField('stock', form.stock + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 transition-colors hover:bg-slate-50"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">Availability Status</label>
                <select
                  value={form.availability}
                  onChange={(e) => updateField('availability', e.target.value)}
                  className="form-input"
                >
                  <option value="">Select Availability</option>
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                  <option value="Low Stock">Low Stock</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Images */}
        <div className="dashboard-card p-6">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">Products Images</h2>
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-200/60 bg-indigo-50/30 py-12 text-center transition-colors hover:border-indigo-300 hover:bg-indigo-50/50">
            <Upload size={32} className="mb-3 text-indigo-400" />
            <p className="text-sm font-medium text-slate-600">
              Click to upload or drag and drop
            </p>
            <p className="mt-1 text-xs text-slate-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={(e) => handleSubmit(e, true)}
            disabled={submitting}
            className="btn-secondary"
          >
            Draft
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary"
          >
            {submitting ? 'Saving...' : isEditing ? 'Update' : 'Publish'}
          </button>
        </div>
      </form>
    </div>
  )
}
