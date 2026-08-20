import { useCollection } from '../api.js'
import CollectionView from './CollectionView.jsx'

function Workouts() {
  const state = useCollection('workouts')
  return <CollectionView title="Workouts" kicker="Training library" description="Keep the next good session close at hand for every level." state={state} emptyMessage="No workouts have been added yet." columns={[{ key: 'name', label: 'Workout' }, { key: 'description', label: 'Description' }, { key: 'difficulty', label: 'Difficulty' }, { key: 'duration', label: 'Duration' }]} />
}

export default Workouts
