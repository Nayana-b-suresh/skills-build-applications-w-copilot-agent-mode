import { displayValue } from '../api.js'

function CollectionTable({ columns, data, emptyMessage }) {
  if (!data.length) return <div className="empty-state">{emptyMessage}</div>

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr></thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item._id || item.id || index}>
              {columns.map((column) => <td key={column.key}>{displayValue(item[column.key])}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CollectionTable
