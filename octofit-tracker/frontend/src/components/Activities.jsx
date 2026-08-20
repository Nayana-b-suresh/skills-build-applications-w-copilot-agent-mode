import { useCollection } from '../api.js'
import CollectionView from './CollectionView.jsx'

function Activities() {
  const state = useCollection('activities')
  return <CollectionView title="Activities" kicker="Movement log" description="A clear view of the work your team is putting in." state={state} emptyMessage="No activities have been logged yet." columns={[{ key: 'user', label: 'Athlete' }, { key: 'type', label: 'Activity' }, { key: 'duration', label: 'Duration' }, { key: 'calories', label: 'Calories' }, { key: 'date', label: 'Date' }]} />
}

export default Activities
