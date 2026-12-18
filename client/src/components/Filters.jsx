const PRICE_RANGES = [
  ['', 'Any price'],
  ['0-999', 'Under ₹1,000'],
  ['1000-1999', '₹1,000 – ₹1,999'],
  ['2000-4999', '₹2,000 – ₹4,999'],
  ['5000-', '₹5,000 and above'],
]

const SORTS = [
  ['', 'Newest'],
  ['price-low', 'Price: low to high'],
  ['price-high', 'Price: high to low'],
]

function Select({ label, value, options, onChange }) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-sm text-muted first:col-span-2 sm:first:col-span-1 lg:flex-row lg:items-center lg:gap-2">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="select w-full truncate rounded-full border border-line bg-white py-2.5 pr-10 pl-4 font-medium text-ink transition-colors hover:border-brand"
      >
        {options.map(([optionValue, text]) => (
          <option key={optionValue} value={optionValue}>
            {text}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function Filters({ categories = [], params, onChange }) {
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:w-auto lg:gap-5">
      <Select
        label="Category"
        value={params.get('category') ?? ''}
        options={[
          ['', 'All categories'],
          ...categories.map(({ name }) => [name, name]),
        ]}
        onChange={(value) => onChange('category', value)}
      />
      <Select
        label="Price"
        value={params.get('price') ?? ''}
        options={PRICE_RANGES}
        onChange={(value) => onChange('price', value)}
      />
      <Select
        label="Sort"
        value={params.get('sort') ?? ''}
        options={SORTS}
        onChange={(value) => onChange('sort', value)}
      />
    </div>
  )
}
