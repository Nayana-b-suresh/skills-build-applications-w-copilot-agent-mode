import CollectionTable from './CollectionTable.jsx'

function CollectionView({ title, kicker, description, state, columns, emptyMessage }) {
  return (
    <section className="collection-view">
      <div className="page-heading">
        <div><p className="eyebrow">{kicker}</p><h1>{title}</h1><p className="page-description">{description}</p></div>
        <div className="record-count"><strong>{state.data.length}</strong><span>records</span></div>
      </div>
      {state.loading && <div className="loading-state" role="status">Loading {title.toLowerCase()}...</div>}
      {state.error && <div className="error-state" role="alert">{state.error}. Check that the API is running and try again.</div>}
      {!state.loading && !state.error && <CollectionTable columns={columns} data={state.data} emptyMessage={emptyMessage} />}
    </section>
  )
}

export default CollectionView
